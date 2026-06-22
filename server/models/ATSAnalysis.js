import mongoose from "mongoose";

const atsAnalysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    atsScore: { type: Number, required: true },
    skillMatch: { type: Number, default: 0 },
    sectionScores: mongoose.Schema.Types.Mixed,
    matchedKeywords: [String],
    missingKeywords: [String],
    recommendations: [String]
  },
  { timestamps: true }
);

export default mongoose.model("ATSAnalysis", atsAnalysisSchema);
