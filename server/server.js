import "./config/loadEnv.js";
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import atsRoutes from "./routes/atsRoutes.js";
import roadmapRoutes from "./routes/roadmapRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import { getGeminiStatus } from "./services/geminiService.js";

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5000;
let mongoStatus = "not configured";
const allowedOrigins = new Set([
  process.env.CLIENT_URL || "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5173"
]);

app.use(express.json({ limit: "12mb" }));
app.use((req, res, next) => {
  const origin = req.headers.origin;
  res.setHeader("Access-Control-Allow-Origin", allowedOrigins.has(origin) ? origin : Array.from(allowedOrigins)[0]);
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/api/health", (req, res) => res.json({ status: "ok", name: "CareerGPT API", database: mongoStatus, gemini: getGeminiStatus() }));
app.use("/api/auth", authRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/ats", atsRoutes);
app.use("/api/roadmaps", roadmapRoutes);
app.use("/api/interviews", interviewRoutes);
app.use("/api/projects", projectRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

async function start() {
  if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI is not set. Set it before using persistence.");
    mongoStatus = "not configured";
  } else {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
      mongoStatus = "connected";
      console.log("MongoDB connected");
    } catch (error) {
      mongoStatus = "unavailable";
      console.error("MongoDB connection failed; API is running but persistence routes will be unavailable:", error.message);
    }
  }
  app.listen(PORT, () => console.log(`CareerGPT API running on port ${PORT}`));
}

start().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
