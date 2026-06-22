import mongoose from "mongoose";

const projectRecommendationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    skills: { type: String, required: true },
    projects: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
);

export default mongoose.model("ProjectRecommendation", projectRecommendationSchema);
