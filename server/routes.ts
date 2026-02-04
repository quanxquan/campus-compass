import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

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

  return httpServer;
}
