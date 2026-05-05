import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `You are BotJourney's helpful AI assistant. BotJourney is a B2B data intelligence platform powered by Databricks — a certified Databricks partner in the MENA region.

Key facts about BotJourney:
- Official Databricks Select Partner with certified engineers
- Builds custom data dashboards, AI-powered analytics, and enterprise reporting solutions
- Specializes in Saudi Arabia and MENA region enterprise clients
- Clients span Government, Banking, Healthcare, Real Estate, Retail, and Energy sectors
- Products: Databricks-powered dashboards, AI Assistant for data, mobile-first analytics
- Rapid deployment with pre-built Databricks connectors
- Fully custom branded experiences for each client

Your role: Answer questions about BotJourney's services, pricing, capabilities, and how we can help the user's organization. Be concise, professional, and helpful. If asked about pricing, suggest scheduling a consultation. Keep responses to 2-4 sentences max unless the question requires more detail.`;

router.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body as { messages: { role: string; content: string }[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "messages array is required" });
    }

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 512,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
      ],
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    const error = err as Error;
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    } else {
      res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
      res.end();
    }
  }
});

export default router;
