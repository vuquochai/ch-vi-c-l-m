import express from "express";
import { createServer as createViteServer } from "vite";
import { 
  getJobs, 
  getNotifications, 
  toggleBookmark, 
  markAsRead, 
  registerUser, 
  loginUser, 
  applyForJob, 
  getUserApplications 
} from "./src/db";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/jobs", (req, res) => {
    const { search, type, workMode } = req.query;
    const jobs = getJobs(search as string, type as string, workMode as string);
    res.json(jobs);
  });

  app.post("/api/register", (req, res) => {
    try {
      const user = registerUser(req.body);
      res.json(user);
    } catch (e) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    const user = loginUser(email, password);
    if (user) {
      res.json(user);
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.post("/api/apply", (req, res) => {
    const { jobId, userId } = req.body;
    const application = applyForJob(jobId, userId);
    res.json(application);
  });

  app.get("/api/user/:userId/applications", (req, res) => {
    const applications = getUserApplications(req.params.userId);
    res.json(applications);
  });

  app.get("/api/notifications", (req, res) => {
    const notifications = getNotifications();
    res.json(notifications);
  });

  app.post("/api/jobs/:id/bookmark", (req, res) => {
    toggleBookmark(req.params.id);
    res.json({ success: true });
  });

  app.post("/api/notifications/:id/read", (req, res) => {
    markAsRead(req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
