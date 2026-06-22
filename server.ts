import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for generating questions
  app.post("/api/generate-questions", async (req: express.Request, res: express.Response) => {
    try {
      const { packId, packName, packDifficulty, packDescription } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY not configured. Falling back to default questions.");
        return res.status(400).json({ error: "Gemini API Key is not configured." });
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `
Generate 15 unique, whimsical, and highly thematic trivia questions for a cozy snail race game.
The questions must align directly with the following pack concept:
- Theme Name: ${packName || 'General Snail Trivia'}
- Difficulty: ${packDifficulty || 'Medium'}
- Pack Focus/Description: ${packDescription || 'Fun facts about gardens, snails, and nature'}

Each question MUST include accurate, fun nature trivia (or thematic math equations if it is Garden Math) with:
1. Three options.
2. The correct answer (must match exactly one of the options).
3. A cute 1-sentence whimsical explanation / fun fact.
4. A small event description like "You notice a sparkling blue shell..." or "A playful bumblebee lands on your path...".
5. A suitable graphic illustration name.

Make sure the questions are diverse, fun, and highly creative. Avoid repeats.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          systemInstruction: "You are a whimsical, child-friendly botany, entomology, quizmaster. You generate extremely accurate, delightful, and educational trivia questions matching the requested theme and difficulty. Always output valid JSON that matches the requested schema.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "Unique generated question identifier, e.g., 'gemini-q-xyz'" },
                category: { type: Type.STRING, description: "Category name" },
                question: { type: Type.STRING, description: "Delightful trivia question or puzzle" },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Three clever choices"
                },
                correctAnswer: { type: Type.STRING, description: "The exact matching correct answer from options" },
                explanation: { type: Type.STRING, description: "Brief whimsical fun fact explaining the answer" },
                eventTitle: { type: Type.STRING, description: "A cute header for the encounter, e.g., 'Cozy Spore Check'" },
                eventDescription: { type: Type.STRING, description: "A 1-sentence prompt of a tiny garden event happening along the lane" },
                eventIllustration: {
                  type: Type.STRING,
                  description: "Must be exactly one of: 'mushroom', 'clover', 'butterfly', 'snail', 'flower', 'frog', 'pebble'"
                }
              },
              required: ["id", "category", "question", "options", "correctAnswer", "explanation", "eventTitle", "eventDescription", "eventIllustration"]
            }
          }
        }
      });

      const text = response.text || "[]";
      const questions = JSON.parse(text);
      res.json({ success: true, questions });
    } catch (error: any) {
      console.error("Error generating trivia questions:", error);
      res.status(500).json({ error: error.message || "Failed to generate trivia questions." });
    }
  });

  // Vite middleware for development or serving prod build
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

  const PORT_NUM = Number(process.env.PORT) || PORT;
  app.listen(PORT_NUM, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT_NUM}`);
  });
}

startServer().catch((error) => {
  console.error("Fatal error starting Express full-stack server:", error);
});
