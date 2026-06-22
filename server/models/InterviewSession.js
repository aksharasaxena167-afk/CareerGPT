import mongoose from "mongoose";

const interviewSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    role: { type: String, required: true },
    questions: [mongoose.Schema.Types.Mixed],
    feedback: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
);

export default mongoose.model("InterviewSession", interviewSessionSchema);
