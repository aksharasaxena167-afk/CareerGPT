import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    targetRole: { type: String, required: true },
    timeframe: { type: String, default: "6 Months" },
    weeklyCommitment: { type: String, default: "10 hrs/week" },
    currentLevel: { type: String, default: "Intermediate" },
    roadmapData: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
);

export default mongoose.model("Roadmap", roadmapSchema);
