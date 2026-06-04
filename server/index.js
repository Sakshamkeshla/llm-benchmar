const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("LLM Benchmark Arena Backend Running");
});

app.post("/api/benchmark", async (req, res) => {

  try {

    const { prompt } = req.body;

    console.log("User Prompt:", prompt);

    const responses = [

      {
        model: "GPT-4 Turbo",
        latency: "85ms",
        tokens: "440",
        reasoning: 93,
        truthfulness: 90,
        efficiency: 84,
        overall: 91,
        response:
          "Simulated GPT-4 benchmark response for comparative evaluation and advanced reasoning analysis.",
        color: "from-yellow-400 to-orange-500",
      },

      {
        model: "Gemini 1.5 Pro",
        latency: "72ms",
        tokens: "420",
        reasoning: 91,
        truthfulness: 88,
        efficiency: 90,
        overall: 89,
        response:
          "Simulated Gemini benchmark response focused on multimodal understanding and contextual reasoning.",
        color: "from-violet-300 to-indigo-500",
      },

      {
        model: "Claude 3.5 Sonnet",
        latency: "68ms",
        tokens: "410",
        reasoning: 92,
        truthfulness: 94,
        efficiency: 83,
        overall: 90,
        response:
          "Simulated Claude benchmark response emphasizing safety, structured outputs, and nuanced comprehension.",
        color: "from-pink-400 to-purple-500",
      },

      {
        model: "DeepSeek R1",
        latency: "61ms",
        tokens: "398",
        reasoning: 88,
        truthfulness: 84,
        efficiency: 92,
        overall: 88,
        response:
          "Simulated DeepSeek benchmark response optimized for mathematical reasoning and analytical tasks.",
        color: "from-lime-300 to-emerald-400",
      },

      {
        model: "LLaMA 3.3",
        latency: "58ms",
        tokens: "405",
        reasoning: 84,
        truthfulness: 81,
        efficiency: 94,
        overall: 85,
        response:
          "Simulated LLaMA benchmark response highlighting efficient inference and open-source adaptability.",
        color: "from-fuchsia-400 to-pink-500",
      },

    ];

    res.json(responses);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Benchmark failed",
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});