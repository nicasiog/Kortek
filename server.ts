import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import Database from "better-sqlite3";

const db = new Database("content.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS content (
    key TEXT PRIMARY KEY,
    value TEXT
  )
`);

// Seed initial content if empty
const seedData = {
  "hero_title": "Engineering the Future of Intelligence",
  "hero_subtitle": "Kortek blends elite software craftsmanship with sophisticated AI design to build the technological backbone of industry leaders.",
  "hero_cta_primary": "Work With Us",
  "hero_cta_secondary": "View Solutions",
  "services_title": "Strategic Infrastructure.",
  "services_subtitle": "We architect resilient systems that scale with your vision, integrating bleeding-edge AI to automate complexity.",
  "method_title": "The Kortek Method",
  "method_subtitle": "A sophisticated framework for delivering high-performance technical solutions through rigorous architectural synthesis.",
  "cta_title": "Ready to Build?",
  "cta_description": "Currently accepting selective partnerships for Q3-Q4 2024. Let's discuss your technical roadmap.",
  "contact_email": "hello@kortek.design",
  "contact_phone": "+1 (555) 012-3456",
  "contact_address": "452 Innovation Drive, Suite 200, San Francisco, CA 94107",
  "social_proof_brands": "VOLT.AI, NEURO_SYS, PRISM.CO, AETHER, QUANTUM",
  "agentic_title": "Agentic Autonomy",
  "agentic_subtitle": "The next evolution of business efficiency.",
  "agentic_description": "We architect autonomous agentic workflows that reason, plan, and execute complex tasks. By integrating these systems into your business, we eliminate bottlenecks and create self-optimizing operations that scale without linear headcount growth.",
  "case_studies": JSON.stringify([
    {
      "id": "1",
      "title": "Autonomous Supply Chain Optimization",
      "type": "Case Study",
      "description": "Agentic workflows that predict disruptions, optimize inventory levels, and execute procurement autonomously.",
      "content": "A comprehensive deep-dive into how we transformed a global logistics provider's operations using autonomous agentic workflows. By integrating predictive demand modeling and automated vendor negotiation, we reduced operational overhead by 42% while increasing fulfillment speed.",
      "icon": "Layers",
      "features": ["Predictive Demand Modeling", "Automated Vendor Negotiation", "Real-time Logistics Routing"]
    },
    {
      "id": "2",
      "title": "Neural Security Infrastructure v4.0",
      "type": "Technical Spec",
      "description": "AI-driven threat detection that evolves with your network, identifying anomalies before they become breaches.",
      "content": "The technical specification for our latest neural security framework. This document outlines the multi-layered transformer architecture used for real-time traffic analysis and the automated response protocols that mitigate zero-day threats in milliseconds.",
      "icon": "Cpu",
      "features": ["Zero-Day Pattern Recognition", "Automated Incident Response", "Neural Traffic Analysis"]
    }
  ])
};

const count = db.prepare("SELECT count(*) as count FROM content").get() as { count: number };
if (count.count === 0) {
  const insert = db.prepare("INSERT INTO content (key, value) VALUES (?, ?)");
  for (const [key, value] of Object.entries(seedData)) {
    insert.run(key, value);
  }
} else {
  // Ensure case_studies exists even if other content is there
  const hasCaseStudies = db.prepare("SELECT count(*) as count FROM content WHERE key = ?").get("case_studies") as { count: number };
  if (hasCaseStudies.count === 0) {
    db.prepare("INSERT INTO content (key, value) VALUES (?, ?)").run("case_studies", seedData.case_studies);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/content", (req, res) => {
    try {
      console.log("GET /api/content requested");
      const rows = db.prepare("SELECT * FROM content").all() as { key: string, value: string }[];
      const content = rows.reduce((acc, row) => ({ ...acc, [row.key]: row.value }), {});
      res.json(content);
    } catch (err) {
      console.error("Error fetching content from DB:", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  app.post("/api/content", (req, res) => {
    try {
      const { key, value } = req.body;
      console.log(`POST /api/content: ${key}`);
      if (!key) return res.status(400).json({ error: "Key is required" });
      
      db.prepare("INSERT OR REPLACE INTO content (key, value) VALUES (?, ?)").run(key, value);
      res.json({ success: true });
    } catch (err) {
      console.error("Error saving content to DB:", err);
      res.status(500).json({ error: "Internal Server Error" });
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
