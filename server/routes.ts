import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema, insertAuditRequestSchema, insertPartnerApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.json({ success: true, id: submission.id });
    } catch (error) {
      res.status(400).json({ error: "Invalid form data" });
    }
  });

  // Audit request submission
  app.post("/api/audit-request", async (req, res) => {
    try {
      const validatedData = insertAuditRequestSchema.parse(req.body);
      const request = await storage.createAuditRequest(validatedData);
      res.json({ success: true, id: request.id });
    } catch (error) {
      res.status(400).json({ error: "Invalid form data" });
    }
  });

  // Partner application submission
  app.post("/api/partner-application", async (req, res) => {
    try {
      const validatedData = insertPartnerApplicationSchema.parse(req.body);
      const application = await storage.createPartnerApplication(validatedData);
      res.json({ success: true, id: application.id });
    } catch (error) {
      res.status(400).json({ error: "Invalid form data" });
    }
  });

  // Get contact submissions (admin endpoint)
  app.get("/api/contact-submissions", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch submissions" });
    }
  });

  // Get audit requests (admin endpoint)
  app.get("/api/audit-requests", async (req, res) => {
    try {
      const requests = await storage.getAuditRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch audit requests" });
    }
  });

  // Get partner applications (admin endpoint)
  app.get("/api/partner-applications", async (req, res) => {
    try {
      const applications = await storage.getPartnerApplications();
      res.json(applications);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch partner applications" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
