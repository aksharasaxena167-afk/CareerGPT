import ResumeAnalysis from "../models/ResumeAnalysis.js";
import { generateJson } from "../services/geminiService.js";

export async function analyzeResume(req, res, next) {
  try {
    if (req.body.fileType !== "application/pdf") return res.status(400).json({ message: "Only PDF resumes are supported" });
    const fallback = {
      score: 72,
      strengths: ["Clear technical skills section", "Projects are visible", "Education details are easy to find"],
      weaknesses: ["Impact metrics could be stronger", "Role keywords may be missing", "Project descriptions need clearer outcomes"],
      suggestions: ["Add quantified achievements", "Tailor summary to target role", "Use action verbs and ATS-friendly headings"]
    };
    const data = await generateJson(
      "Analyze this resume PDF for skills, projects, education, certifications, experience, strengths, weaknesses, and improvement suggestions. Return {score, strengths, weaknesses, suggestions}.",
      fallback,
      req.body,
      resumeAnalysisSchema
    );
    const saved = await ResumeAnalysis.create({ userId: req.user._id, ...data, raw: data });
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
}

const stringArray = { type: "ARRAY", items: { type: "STRING" } };

const resumeAnalysisSchema = {
  type: "OBJECT",
  properties: {
    score: { type: "NUMBER" },
    strengths: stringArray,
    weaknesses: stringArray,
    suggestions: stringArray
  },
  required: ["score", "strengths", "weaknesses", "suggestions"]
};
