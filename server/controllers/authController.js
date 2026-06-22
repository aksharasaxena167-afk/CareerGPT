import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Chat from "../models/Chat.js";
import ResumeAnalysis from "../models/ResumeAnalysis.js";
import ATSAnalysis from "../models/ATSAnalysis.js";
import Roadmap from "../models/Roadmap.js";
import InterviewSession from "../models/InterviewSession.js";
import ProjectRecommendation from "../models/ProjectRecommendation.js";

function sign(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET || "dev-careergpt-secret", { expiresIn: "7d" });
}

function publicUser(user) {
  return { _id: user._id, name: user.name, email: user.email, createdAt: user.createdAt };
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "All fields are required" });
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: "Email already registered" });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hash });
    res.status(201).json({ token: sign(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Invalid email or password" });
    res.json({ token: sign(user), user: publicUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function me(req, res, next) {
  try {
    const [chats, resume, ats, roadmaps, interviews, projects] = await Promise.all([
      Chat.countDocuments({ userId: req.user._id }),
      ResumeAnalysis.findOne({ userId: req.user._id }).sort({ createdAt: -1 }),
      ATSAnalysis.findOne({ userId: req.user._id }).sort({ createdAt: -1 }),
      Roadmap.countDocuments({ userId: req.user._id }),
      InterviewSession.countDocuments({ userId: req.user._id }),
      ProjectRecommendation.countDocuments({ userId: req.user._id })
    ]);
    res.json({
      user: publicUser(req.user),
      metrics: {
        chats,
        resumeScore: resume?.score,
        atsScore: ats?.atsScore,
        roadmaps,
        interviews,
        projects
      },
      activity: [
        resume && `Resume analyzed with score ${resume.score}/100`,
        ats && `ATS report generated with score ${ats.atsScore}/100`,
        roadmaps ? `${roadmaps} roadmap generated` : null,
        interviews ? `${interviews} interview session practiced` : null,
        projects ? `${projects} project idea recommendation set generated` : null
      ].filter(Boolean)
    });
  } catch (error) {
    next(error);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const update = { name: req.body.name, email: req.body.email };
    if (req.body.password) update.password = await bcrypt.hash(req.body.password, 12);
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
