import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    targetRole: { type: String, required: true },
    roadmapData: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
);

export default mongoose.model("Roadmap", roadmapSchema);
