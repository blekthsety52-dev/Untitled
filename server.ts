import express from "express";
import { createServer as createViteServer } from "vite";
import { WebSocketServer } from 'ws';
import http from 'http';
import path from 'path';
import { MarketDataService } from "./server/services/MarketDataService";
import { AIEngine } from "./server/services/AIEngine";
import { TradingEngine } from "./server/services/TradingEngine";

async function startServer() {
  console.log("Starting server initialization...");
  try {
    const app = express();
    const PORT = 3000;
    const server = http.createServer(app);

    // Initialize Services
    console.log("Initializing services...");
    const marketData = new MarketDataService();
    const aiEngine = new AIEngine();
    const tradingEngine = new TradingEngine(marketData, aiEngine);

    // Start Services
    console.log("Starting services...");
    try {
      marketData.start();
      tradingEngine.start();
    } catch (err) {
      console.error("Error starting services:", err);
    }

    // API Routes
    app.get("/api/health", (req, res) => {
      res.json({ status: "ok", timestamp: new Date().toISOString() });
    });

    app.get("/api/status", (req, res) => {
      res.json({
        market: marketData.getStatus(),
        ai: aiEngine.getStatus(),
        trading: tradingEngine.getStatus()
      });
    });

    app.get("/api/history", (req, res) => {
      res.json(marketData.getHistory());
    });

    // WebSocket for Real-time Frontend Updates
    console.log("Setting up WebSocket server...");
    const wss = new WebSocketServer({ server, path: '/ws' });
    
    wss.on('connection', (ws) => {
      console.log('Client connected');
      
      // Send initial state
      ws.send(JSON.stringify({ type: 'INITIAL_STATE', data: tradingEngine.getStatus() }));

      const interval = setInterval(() => {
        if (ws.readyState === ws.OPEN) {
          ws.send(JSON.stringify({
            type: 'UPDATE',
            data: {
              price: marketData.getCurrentPrice(),
              aiPrediction: aiEngine.getLatestPrediction(),
              positions: tradingEngine.getPositions(),
              logs: tradingEngine.getLogs()
            }
          }));
        }
      }, 1000);

      ws.on('close', () => clearInterval(interval));
    });

    // Vite middleware for development
    if (process.env.NODE_ENV !== "production") {
      console.log("Configuring Vite middleware...");
      const disableHmr = process.env.DISABLE_HMR === 'true';
      const vite = await createViteServer({
        server: { 
          middlewareMode: true, 
          hmr: disableHmr ? false : { server }
        },
        appType: "spa",
        root: process.cwd(),
      });
      app.use(vite.middlewares);
    } else {
      // Serve static files in production
      console.log("Configuring static file serving...");
      app.use(express.static('dist'));
    }

    server.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://0.0.0.0:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
