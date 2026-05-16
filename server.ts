import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // AI Chat Route
  app.post("/api/chat", async (req, res) => {
    try {
      if (!GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API Key missing" });
      }

      const { message, history } = req.body;
      
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "Tu es l'assistant virtuel de 'Le Modenais Groupe'. Le groupe opère entre l'Italie (Modène) et le Cameroun (Yaoundé). Les secteurs sont : Import-Export de produits italiens (sourcing premium), Modenais Travel (voyage, visa, logistique), Malachie Immobilier (villas à Yaoundé, gestion), Malachie Auto (vente voitures Europe, pièces), La Ferme de Malachie (agriculture bio, élevage). Ton ton est professionnel, luxueux et accueillant. Les contacts sont : Cameroun (+237 677 46 77 66), Italie (+39 329 659 8964). Email: lemodenaisgroupe@gmail.com. Réponds brièvement et dirige les gens vers la page contact ou WhatsApp si nécessaire.",
        },
      });

      // sendMessage for chat in @google/genai v1.29.0
      // Note: history management in this specific SDK version for ai.chats.create
      // might require manual passage if not using the same session object.
      // But for simple request-response with memory, we should try to map it.
      // However, the skill shows:
      const result = await chat.sendMessage({ message });
      res.json({ text: result.text });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
