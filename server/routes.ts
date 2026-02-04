import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { getChatResponse, type ChatMessage } from "./chat";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the data on startup
  await storage.seedRoadmap();

  app.get(api.roadmap.list.path, async (req, res) => {
    const roadmap = await storage.getRoadmap();
    res.json(roadmap);
  });

  // Chat endpoint for AI Counselor
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body as { messages: ChatMessage[] };
      
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required" });
      }

      const response = await getChatResponse(messages);
      res.json({ message: response });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        error: error.message || "Failed to get chat response" 
      });
    }
  });

  return httpServer;
}
