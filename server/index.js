require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { analyzeBrief } = require("./gemini");

const app = express();

app.use(cors());
app.use(express.json({ limit: "50kb" }));

app.get("/", (req, res) => {
  res.json({ message: "BriefReady API is running" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/analyze", async (req, res) => {
  try {
    const { message } = req.body || {};

    if (
      typeof message !== "string" ||
      message.trim().length < 5
    ) {
      return res.status(400).json({
        error: "Please enter at least 5 characters.",
      });
    }

    if (message.length > 8000) {
      return res.status(400).json({
        error: "Request is too long. Maximum 8000 characters.",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Gemini API key is not configured.",
      });
    }

    const result = await analyzeBrief(message);

    res.json(result);
  } catch (error) {
    console.error(error);

    const status = Number(error.status);

    if (status === 429) {
      return res.status(429).json({
        error: "AI request limit reached. Please try again later.",
      });
    }

    res.status(500).json({
      error: "Analysis failed. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`BriefReady API running on port $DIL1`);
});