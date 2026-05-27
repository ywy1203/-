import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { exec } from "child_process";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Endpoint to build the app as a single file and provide it for download
  app.get("/api/download-single-html", (req, res) => {
    exec("npm run build", (error, stdout, stderr) => {
      if (error) {
        console.error(`Build error: ${error}`);
        console.error(stderr);
        return res.status(500).json({ error: "Build failed" });
      }
      
      const distPath = path.join(process.cwd(), 'dist', 'index.html');
      if (fs.existsSync(distPath)) {
        res.download(distPath, 'app.html');
      } else {
        res.status(404).json({ error: "Built HTML file not found" });
      }
    });
  });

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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
