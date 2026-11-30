
import dotenv from "dotenv";

dotenv.config();

// ==================================
// AI FARMING ASSISTANT CHAT
// POST /api/ai/chat
// ==================================
export const chatWithAI = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter your farming question."
      });
    }

    // Check AI API key
    if (!process.env.AI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: "AI service is not configured. Please add your AI API key."
      });
    }

    // Keep only recent conversation messages
    const conversationHistory = Array.isArray(history)
      ? history.slice(-10)
      : [];

    const messages = [
      {
        role: "system",
        content:
          "You are a helpful agricultural assistant. Answer farmers' questions about crops, soil, irrigation, fertilizers, pests, plant diseases, and farming practices. Give practical, easy-to-understand advice. Do not invent pesticide dosages or guarantee crop treatment results. Recommend local agricultural experts for serious crop problems. Reply in the language requested by the farmer."
      },
      ...conversationHistory
        .filter(
          (item) =>
            ["user", "assistant"].includes(item.role) &&
            typeof item.content === "string"
        )
        .map((item) => ({
          role: item.role,
          content: item.content.slice(0, 2000)
        })),
      {
        role: "user",
        content: message.trim()
      }
    ];

    // OpenAI-compatible chat completion API
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.AI_API_KEY}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages,
          temperature: 0.7,
          max_tokens: 700
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("AI Provider Error:", data);

      return res.status(502).json({
        success: false,
        message: "AI service could not process your question."
      });
    }

    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        success: false,
        message: "No response received from AI service."
      });
    }

    return res.status(200).json({
      success: true,
      reply
    });

  } catch (error) {
    console.error("AI Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong with the AI assistant."
    });
  }
};
