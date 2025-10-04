const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 5000;

// Serve frontend static files from ../frontend
const frontendPath = path.join(__dirname, "..", "frontend");
app.use(express.static(frontendPath));

// Simple CORS header for API access if frontend is served elsewhere
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// API to fetch resume markdown (async)
app.get("/api/resume", async (req, res) => {
  const resumePath = path.join(__dirname, "resume.md");
  try {
    const resumeData = await fs.promises.readFile(resumePath, "utf8");
    return res.json({ content: resumeData });
  } catch (err) {
    console.error("Failed to read resume.md:", err);
    if (err.code === 'ENOENT') return res.status(404).json({ error: "Resume not found" });
    return res.status(500).json({ error: "Could not read resume file" });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
  console.log(`Serving frontend from ${frontendPath}`);
});
