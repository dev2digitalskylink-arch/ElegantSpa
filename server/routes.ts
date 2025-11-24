import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // No backend routes - frontend only UI
  const httpServer = createServer(app);
  return httpServer;
}
