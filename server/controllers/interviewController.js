import InterviewSession from "../models/InterviewSession.js";
import { generateJson } from "../services/geminiService.js";

export async function generateInterview(req, res, next) {
  try {
    const { role } = req.body;
    const fallback = {
      questions: ["Technical", "HR", "Behavioral"].map((type) => ({
        type,
        question: type === "Technical" ? `What core skills should a ${role} demonstrate?` : type === "HR" ? "Why should we hire you?" : "Tell me about a time you solved a hard problem.",
        sampleAnswer: "I would connect my skills to the role, give a concrete example, and explain the measurable result.",
        explanation: "Strong answers are specific, role-aligned, and evidence-based.",
        tip: "Use concise structure and avoid vague claims."
      }))
    };
    const data = await generateJson(
      `Generate technical, HR, and behavioral interview questions for ${role}. For each include sampleAnswer, explanation, tip, and type. Return {questions:[...]}.`,
      fallback,
      undefined,
      interviewSchema
    );
    const saved = await InterviewSession.create({ userId: req.user._id, role, questions: data.questions, feedback: {} });
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
}

const interviewSchema = {
  type: "OBJECT",
  properties: {
    questions: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: { type: "STRING" },
          question: { type: "STRING" },
          sampleAnswer: { type: "STRING" },
          explanation: { type: "STRING" },
          tip: { type: "STRING" }
        },
        required: ["type", "question", "sampleAnswer", "explanation", "tip"]
      }
    }
  },
  required: ["questions"]
};
