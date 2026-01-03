import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { askGemini } from "./gemini.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  console.log("➡️ Incoming request");
  console.log("📤 User message:", req.body.message);

  try {
    const reply = await askGemini(req.body.message);
    res.json({ reply });
  } catch (err) {
    console.error("🔥 Server error:", err);
    res.status(500).json({ error: "Gemini failed" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on http://localhost:${process.env.PORT}`);
});
