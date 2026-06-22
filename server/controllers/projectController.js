import ProjectRecommendation from "../models/ProjectRecommendation.js";
import { generateJson } from "../services/geminiService.js";

export async function generateProjects(req, res, next) {
  try {
    const { skills } = req.body;
    const fallback = ["beginner", "intermediate", "advanced"].reduce((acc, level) => {
      acc[level] = [1, 2].map((num) => ({
        title: `${level} portfolio project idea ${num}`,
        problemStatement: `A ${level} project idea using ${skills} that solves a practical user or business problem.`,
        keyFeatures: ["Clear user workflow", "Dashboard or reporting view", "Search and filtering"],
        recommendedTechStack: skills.split(/[, \n]+/).filter(Boolean).slice(0, 6),
        difficultyLevel: level,
        skillsLearned: ["Build reusable components", "Improve problem decomposition", "Explain tradeoffs in interviews"],
        resumeImpact: "Shows practical product thinking, implementation planning, and role-relevant technical judgment."
      }));
      return acc;
    }, {});
    const data = await generateJson(
      `You are the Project Ideas Generator for CareerGPT. Generate beginner, intermediate, and advanced project ideas and recommendations for these skills, target role, and skill level details: ${skills}.

For each project idea include:
- title
- problemStatement
- keyFeatures
- recommendedTechStack
- difficultyLevel
- skillsLearned
- resumeImpact

Do not generate source code. Do not generate repositories. Do not include deployment instructions. Do not claim the project is already built. These must be project ideas and recommendations only.

Return {beginner:[], intermediate:[], advanced:[]}.`,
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
    problemStatement: { type: "STRING" },
    keyFeatures: { type: "ARRAY", items: { type: "STRING" } },
    recommendedTechStack: { type: "ARRAY", items: { type: "STRING" } },
    difficultyLevel: { type: "STRING" },
    skillsLearned: { type: "ARRAY", items: { type: "STRING" } },
    resumeImpact: { type: "STRING" }
  },
  required: ["title", "problemStatement", "keyFeatures", "recommendedTechStack", "difficultyLevel", "skillsLearned", "resumeImpact"]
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
