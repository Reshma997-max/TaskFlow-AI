
require("dotenv").config();

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));

// Serve TaskFlow AI frontend
app.use(express.static(__dirname, {
    dotfiles: "deny",
    index: "index.html"
}));

// Test backend
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "TaskFlow AI backend is running"
    });
});

// Gemini AI Chat API
app.post("/api/chat", async (req, res) => {
    try {
        const message = req.body?.message;

        if (typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                error: "Message is too long."
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: "API key is not configured."
            });
        }

        const { GoogleGenAI } = await import("@google/genai");

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: message.trim()
        });

        res.json({
            reply: response.text || "Sorry, I could not generate a response."
        });

    } catch (error) {
        console.error("Gemini API Error:", error);

        res.status(500).json({
            error: "AI service is temporarily unavailable. Please try again."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`TaskFlow AI server running at http://localhost:${PORT}`);
});
