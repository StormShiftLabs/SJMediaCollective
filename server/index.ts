import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const PORT = parseInt(process.env.PORT || '5000', 10);
  const ALT_PORTS = [5001, 5002, 3000, 8080];
  
  async function startServer(port: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const serverInstance = server.listen(port, "127.0.0.1", () => {
        log(`✓ Server started successfully on http://127.0.0.1:${port}`);
        log(`✓ Application is ready! Open your browser and visit the URL above.`);
        resolve();
      });
      
      serverInstance.on('error', (err: any) => {
        if (err.code === 'EADDRINUSE') {
          log(`✗ Port ${port} is already in use`);
          reject(err);
        } else {
          log(`✗ Server error: ${err.message}`);
          reject(err);
        }
      });
    });
  }

  // Try to start server with fallback ports
  async function startWithFallback() {
    let currentPort = PORT;
    const allPorts = [PORT, ...ALT_PORTS.filter(p => p !== PORT)];
    
    for (const port of allPorts) {
      try {
        await startServer(port);
        break; // Success, exit loop
      } catch (err: any) {
        if (err.code === 'EADDRINUSE') {
          log(`✗ Port ${port} in use, trying next available port...`);
          if (port === allPorts[allPorts.length - 1]) {
            log(`✗ All ports ${allPorts.join(', ')} are in use.`);
            log(`💡 Try running: npm run kill-port to free up ports`);
            log(`💡 Or set a custom port: PORT=8000 npm run dev`);
            process.exit(1);
          }
        } else {
          throw err;
        }
      }
    }
  }

  startWithFallback().catch((err) => {
    log(`✗ Failed to start server: ${err.message}`);
    process.exit(1);
  });
})();
