import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema({
  userId: String,
  jobDescription: String,
  feedback: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Analysis = mongoose.model("Analysis", analysisSchema);

export default Analysis;