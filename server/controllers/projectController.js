import ProjectRecommendation from "../models/ProjectRecommendation.js";
import { generateJson } from "../services/geminiService.js";

export async function generateProjects(req, res, next) {
  try {
    const { skills } = req.body;
    const fallback = ["beginner", "intermediate", "advanced"].reduce((acc, level) => {
      acc[level] = [1, 2].map((num) => ({
        title: `${level} portfolio project ${num}`,
        description: `A ${level} project using ${skills} that demonstrates practical product thinking.`,
        features: ["Authentication-ready UI", "Dashboard views", "Search and filtering"],
        difficulty: level,
        techStack: skills.split(/[, \n]+/).filter(Boolean).slice(0, 6),
        learningOutcomes: ["Build reusable components", "Improve problem decomposition", "Explain tradeoffs in interviews"]
      }));
      return acc;
    }, {});
    const data = await generateJson(
      `Generate beginner, intermediate, and advanced project recommendations for these skills: ${skills}. Each project needs title, description, features, difficulty, techStack, learningOutcomes. Return {beginner:[], intermediate:[], advanced:[]}.`,
      fallback,
      undefined,
      projectsSchema
    );
    const saved = await ProjectRecommendation.create({ userId: req.user._id, skills, projects: data });
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
}

const projectSchema = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    description: { type: "STRING" },
    features: { type: "ARRAY", items: { type: "STRING" } },
    difficulty: { type: "STRING" },
    techStack: { type: "ARRAY", items: { type: "STRING" } },
    learningOutcomes: { type: "ARRAY", items: { type: "STRING" } }
  },
  required: ["title", "description", "features", "difficulty", "techStack", "learningOutcomes"]
};

const projectsSchema = {
  type: "OBJECT",
  properties: {
    beginner: { type: "ARRAY", items: projectSchema },
    intermediate: { type: "ARRAY", items: projectSchema },
    advanced: { type: "ARRAY", items: projectSchema }
  },
  required: ["beginner", "intermediate", "advanced"]
};
