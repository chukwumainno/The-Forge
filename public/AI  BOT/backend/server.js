import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = "YOUR_REAL_API_KEY_HERE";

app.post("/forge-ai", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are an expert in materials science.",
          },
          { role: "user", content: userMessage },
        ],
      }),
    });

    const data = await response.json();

    // Check if the response is valid
    if (!data.choices || !data.choices[0]) {
      return res
        .status(500)
        .json({ error: "Invalid response from OpenAI API", data });
    }

    const reply = data.choices[0].message.content;

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Forge AI backend error." });
  }
});

app.listen(3000, () => {
  console.log("Forge AI backend running on http://localhost:3000");
});
