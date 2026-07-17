// Quiet Room server
// Serves the app and proxies chat requests to Anthropic's API,
// keeping your API key safely on the server instead of in the browser.

require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ANTHROPIC_API_KEY;

if (!API_KEY) {
  console.error("\n⚠️  Missing ANTHROPIC_API_KEY.");
  console.error("Create a file named .env in this folder containing:");
  console.error("  ANTHROPIC_API_KEY=sk-ant-your-key-here\n");
  process.exit(1);
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
  const { messages, system } = req.body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "messages array is required" });
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 400,
        system: system || undefined,
        messages
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", response.status, errText);
      return res.status(response.status).json({ error: "Upstream API error" });
    }

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error("Server error calling Anthropic API:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Fallback: serve the app for any other route
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "quiet-room.html"));
});

app.listen(PORT, () => {
  console.log(`\n🌿 Quiet Room running at http://localhost:${PORT}\n`);
});
