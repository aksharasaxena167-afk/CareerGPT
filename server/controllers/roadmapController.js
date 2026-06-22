import Roadmap from "../models/Roadmap.js";
import { generateJson } from "../services/geminiService.js";

export async function generateRoadmap(req, res, next) {
  try {
    const { targetRole } = req.body;
    const fallback = {
      beginner: { timeline: "0-2 months", skills: ["Foundations", "Git", "Problem solving"], technologies: ["HTML", "CSS", "JavaScript"], projects: ["Portfolio", "Landing page"] },
      intermediate: { timeline: "2-5 months", skills: ["APIs", "Auth", "Databases"], technologies: ["React", "Node.js", "Express", "MongoDB"], projects: ["Job tracker", "Resume builder"] },
      advanced: { timeline: "5-9 months", skills: ["System design", "Testing", "Deployment"], technologies: ["Cloud hosting", "CI basics"], projects: ["SaaS dashboard", "AI assistant"] }
    };
    const roadmapData = await generateJson(
      `Create a beginner/intermediate/advanced learning roadmap for ${targetRole}. Include skills, technologies, learning order, estimated timelines, and suggested projects. Return {beginner, intermediate, advanced}.`,
      fallback,
      undefined,
      roadmapSchema
    );
    const saved = await Roadmap.create({ userId: req.user._id, targetRole, roadmapData });
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
}

const roadmapStageSchema = {
  type: "OBJECT",
  properties: {
    timeline: { type: "STRING" },
    skills: { type: "ARRAY", items: { type: "STRING" } },
    technologies: { type: "ARRAY", items: { type: "STRING" } },
    projects: { type: "ARRAY", items: { type: "STRING" } }
  },
  required: ["timeline", "skills", "technologies", "projects"]
};

const roadmapSchema = {
  type: "OBJECT",
  properties: {
    beginner: roadmapStageSchema,
    intermediate: roadmapStageSchema,
    advanced: roadmapStageSchema
  },
  required: ["beginner", "intermediate", "advanced"]
};
