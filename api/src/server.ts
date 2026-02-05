import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(cors({
  origin: process.env.WEB_ORIGIN || true,
  credentials: true
}));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

// Returns a signed URL for a private ElevenLabs agent session
app.get("/api/elevenlabs/signed-url", async (_req, res) => {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  const agentId = process.env.ELEVENLABS_AGENT_ID;

  if (!apiKey || !agentId) {
    return res.status(500).json({
      error: "Missing ELEVENLABS_API_KEY or ELEVENLABS_AGENT_ID"
    });
  }

  try {
    const url = new URL("https://api.elevenlabs.io/v1/convai/conversation/get-signed-url");
    url.searchParams.set("agent_id", agentId);

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        "xi-api-key": apiKey
      }
    });

    if (!response.ok) {
      const text = await response.text();
      return res.status(response.status).send(text);
    }

    const data = await response.json();
    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: "Failed to get signed URL", details: String(err) });
  }
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${port}`);
});
