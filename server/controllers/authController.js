import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Chat from "../models/Chat.js";
import ResumeAnalysis from "../models/ResumeAnalysis.js";
import ATSAnalysis from "../models/ATSAnalysis.js";
import Roadmap from "../models/Roadmap.js";
import InterviewSession from "../models/InterviewSession.js";
import ProjectRecommendation from "../models/ProjectRecommendation.js";
import PendingRegistration from "../models/PendingRegistration.js";
import crypto from "node:crypto";
import { sendVerificationEmail } from "../services/emailService.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const namePattern = /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
const normalizeEmail = (value = "") => value.trim().toLowerCase();
const hashOtp = (otp) => crypto.createHash("sha256").update(`${otp}:${process.env.OTP_SECRET || process.env.JWT_SECRET || "careergpt-otp"}`).digest("hex");
const newOtp = () => String(crypto.randomInt(0, 1000000)).padStart(6, "0");

function validateRegistration({ name, email, password }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = normalizeEmail(email);
  if (!cleanName || cleanName.length < 2 || cleanName.length > 50 || !namePattern.test(cleanName)) return "Enter a valid name using letters, spaces, hyphens, or apostrophes.";
  if (!emailPattern.test(cleanEmail)) return "Enter a valid email address.";
  if (!passwordPattern.test(String(password || ""))) return "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
  return null;
}

function sign(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET || "dev-careergpt-secret", { expiresIn: "7d" });
}

function publicUser(user) {
  return { _id: user._id, name: user.name, email: user.email, theme: user.theme || "light", emailVerified: user.emailVerified, createdAt: user.createdAt };
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const validationError = validateRegistration({ name, email, password });
    if (validationError) return res.status(400).json({ message: validationError });
    const normalizedEmail = normalizeEmail(email);
    const exists = await User.findOne({ email: normalizedEmail });
    if (exists) return res.status(409).json({ message: "Email already registered" });
    const otp = newOtp();
    const now = new Date();
    const pending = await PendingRegistration.findOneAndUpdate(
      { email: normalizedEmail },
      { name: name.trim(), email: normalizedEmail, passwordHash: await bcrypt.hash(password, 12), otpHash: hashOtp(otp), attempts: 0, lastSentAt: now, expiresAt: new Date(now.getTime() + 10 * 60 * 1000) },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    try {
      await sendVerificationEmail(pending.email, pending.name, otp);
    } catch (emailError) {
      await PendingRegistration.deleteOne({ _id: pending._id });
      return res.status(503).json({ message: emailError.message || "Unable to send verification email. Please try again." });
    }
    res.status(202).json({ message: "Verification code sent. Check your email to continue.", email: normalizedEmail });
  } catch (error) {
    next(error);
  }
}

export async function verifyOtp(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    const otp = String(req.body.otp || "").trim();
    if (!emailPattern.test(email) || !/^\d{6}$/.test(otp)) return res.status(400).json({ message: "Enter the 6-digit verification code." });
    const pending = await PendingRegistration.findOne({ email });
    if (!pending) return res.status(400).json({ message: "This verification request has expired. Please register again." });
    if (pending.expiresAt <= new Date()) { await PendingRegistration.deleteOne({ _id: pending._id }); return res.status(400).json({ message: "This verification code has expired. Please request a new one." }); }
    if (pending.attempts >= 5) return res.status(429).json({ message: "Too many incorrect attempts. Please request a new code." });
    if (hashOtp(otp) !== pending.otpHash) { await PendingRegistration.updateOne({ _id: pending._id }, { $inc: { attempts: 1 } }); return res.status(400).json({ message: `Incorrect verification code. ${Math.max(0, 4 - pending.attempts)} attempts remaining.` }); }
    const user = await User.create({ name: pending.name, email: pending.email, password: pending.passwordHash, emailVerified: true, theme: "light" });
    await PendingRegistration.deleteOne({ _id: pending._id });
    res.json({ message: "Email verified successfully! Your account has been created." });
  } catch (error) {
    if (error?.code === 11000) return res.status(409).json({ message: "Email already registered" });
    next(error);
  }
}

export async function resendOtp(req, res, next) {
  try {
    const email = normalizeEmail(req.body.email);
    const pending = await PendingRegistration.findOne({ email });
    if (!pending) return res.status(404).json({ message: "No pending registration found. Please register again." });
    if (pending.lastSentAt && Date.now() - pending.lastSentAt.getTime() < 60 * 1000) return res.status(429).json({ message: "Please wait 60 seconds before requesting another code." });
    const otp = newOtp();
    pending.otpHash = hashOtp(otp); pending.attempts = 0; pending.lastSentAt = new Date(); pending.expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await pending.save();
    try { await sendVerificationEmail(pending.email, pending.name, otp); } catch (emailError) { return res.status(503).json({ message: emailError.message || "Unable to send verification email." }); }
    res.json({ message: "A new verification code was sent." });
  } catch (error) { next(error); }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: normalizeEmail(email) });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Invalid email or password" });
    if (!user.emailVerified) return res.status(403).json({ message: "Please verify your email before logging in." });
    res.json({ token: sign(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res, next) {
  try {
    const [chats, resume, ats, roadmaps, interviews, projects, latestChat, latestRoadmap, latestInterview, latestProject] = await Promise.all([
      Chat.countDocuments({ userId: req.user._id }),
      ResumeAnalysis.findOne({ userId: req.user._id }).sort({ createdAt: -1 }),
      ATSAnalysis.findOne({ userId: req.user._id }).sort({ createdAt: -1 }),
      Roadmap.countDocuments({ userId: req.user._id }),
      InterviewSession.countDocuments({ userId: req.user._id }),
      ProjectRecommendation.countDocuments({ userId: req.user._id }),
      Chat.findOne({ userId: req.user._id }).sort({ updatedAt: -1 }).select("title createdAt updatedAt"),
      Roadmap.findOne({ userId: req.user._id }).sort({ createdAt: -1 }).select("targetRole createdAt"),
      InterviewSession.findOne({ userId: req.user._id }).sort({ createdAt: -1 }).select("role createdAt feedback"),
      ProjectRecommendation.findOne({ userId: req.user._id }).sort({ createdAt: -1 }).select("createdAt")
    ]);
    const activity = [
      resume && { type: "resume", title: "Resume analysis completed", description: `Resume scored ${resume.score}/100`, timestamp: resume.createdAt },
      ats && { type: "ats", title: "ATS evaluation completed", description: `Latest evaluation scored ${ats.atsScore}/100`, timestamp: ats.createdAt },
      latestInterview && { type: "interview", title: "Mock interview completed", description: `Practice session for ${latestInterview.role}`, timestamp: latestInterview.createdAt },
      latestRoadmap && { type: "roadmap", title: "Learning roadmap generated", description: `${latestRoadmap.targetRole} learning path`, timestamp: latestRoadmap.createdAt },
      latestProject && { type: "project", title: "Project ideas generated", description: "New recommendations added to your workspace", timestamp: latestProject.createdAt },
      latestChat && { type: "chat", title: "CareerGPT conversation created", description: latestChat.title || "New career conversation", timestamp: latestChat.updatedAt || latestChat.createdAt }
    ].filter(Boolean).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    res.json({
      user: publicUser(req.user),
      metrics: {
        chats, resumeScore: resume?.score, atsScore: ats?.atsScore,
        roadmaps,
        interviews,
        projects,
        resumeUpdatedAt: resume?.createdAt,
        atsUpdatedAt: ats?.createdAt,
        interviewRole: latestInterview?.role,
        roadmapRole: latestRoadmap?.targetRole,
        resumeAvailable: Boolean(resume),
        atsAvailable: Boolean(ats)
      },
      activity
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const update = {};
    if (req.body.name !== undefined) {
      update.name = String(req.body.name || "").trim();
      if (!update.name || update.name.length < 2 || update.name.length > 50 || !namePattern.test(update.name)) return res.status(400).json({ message: "Enter a valid name." });
    }
    if (req.body.email !== undefined) {
      update.email = normalizeEmail(req.body.email);
      if (!emailPattern.test(update.email)) return res.status(400).json({ message: "Enter a valid email address." });
    }
    if (req.body.password) update.password = await bcrypt.hash(req.body.password, 12);
    if (req.body.theme) { if (!["light", "dark"].includes(req.body.theme)) return res.status(400).json({ message: "Invalid theme preference." }); update.theme = req.body.theme; }
    const user = await User.findByIdAndUpdate(req.user._id, update, { new: true, runValidators: true });
    res.json({ token: sign(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function deleteProfile(req, res, next) {
  try {
    await Promise.all([
      User.findByIdAndDelete(req.user._id),
      Chat.deleteMany({ userId: req.user._id }),
      ResumeAnalysis.deleteMany({ userId: req.user._id }),
      ATSAnalysis.deleteMany({ userId: req.user._id }),
      Roadmap.deleteMany({ userId: req.user._id }),
      InterviewSession.deleteMany({ userId: req.user._id }),
      ProjectRecommendation.deleteMany({ userId: req.user._id })
    ]);
    res.json({ message: "Account deleted" });
  } catch (error) {
    next(error);
  }
}
