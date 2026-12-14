import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";

export const app = express();
app.use(cors());

async function createServer() {
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      syncStatus: "active",
      sources: ["ANSM Thesaurus 2024", "HUG CYP Table 2025"],
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      activeUsers: Math.floor(Math.random() * 100),
      sessionDuration: "12m",
      serverVersion: "1.2.0"
    });
  });

  app.use("/api", (req, res) => {
    res.status(404).json({ error: "Route API introuvable." });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Serveur démarré sur port ${PORT} (mode: ${process.env.NODE_ENV || 'development'})`);
  });
}

createServer();
