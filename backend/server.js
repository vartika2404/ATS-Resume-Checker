import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import multer from "multer";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import Analysis from "./models/Analysis.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/authDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

app.use("/api/auth", authRoutes);

const upload = multer({
  dest: "uploads/",
});

app.get("/", (req, res) => {
  res.send("ATS Backend Running");
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    console.log("REQ FILE:", req.file);

    const { jobDescription, userId } = req.body;

    let resumeText = "";

    if (req.file) {
      resumeText = `
Resume File Name:
${req.file.originalname}

Resume Size:
${req.file.size} bytes
      `;
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `
You are an ATS Resume Analyzer.

Analyze the resume according to the job description.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Give:

1. ATS Match Score out of 100
2. Matching Skills
3. Missing Skills
4. Resume Strengths
5. Weak Areas
6. Grammar or spelling issues
7. Missing ATS keywords
8. Final Suggestions

Format everything properly.
          `,
        },
      ],
    });

    const feedback =
      completion?.choices?.[0]?.message?.content ||
      "No AI response received";

    await Analysis.create({
      userId: userId || "guest",
      jobDescription,
      feedback,
    });

    return res.json({
      success: true,
      feedback,
    });
  } catch (error) {
    console.log("========== FULL ERROR ==========");
    console.log(error);
    console.log("MESSAGE:", error.message);
    console.log("================================");

    return res.json({
      success: false,
      feedback: error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});