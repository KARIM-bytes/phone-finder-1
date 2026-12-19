import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { insertContactFormSchema } from "../shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all phones
  app.get("/api/phones", async (req, res) => {
    try {
      const phones = await storage.getAllPhones();
      res.json(phones);
    } catch (error) {
      res.status(500).json({ message: "Error fetching phones" });
    }
  });

  // Get phone by ID
  app.get("/api/phones/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid phone ID" });
      }
      
      const phone = await storage.getPhoneById(id);
      if (!phone) {
        return res.status(404).json({ message: "Phone not found" });
      }
      
      res.json(phone);
    } catch (error) {
      res.status(500).json({ message: "Error fetching phone details" });
    }
  });

  // Get phone recommendations
  app.get("/api/recommendations", async (req, res) => {
    try {
      const minPrice = parseInt(req.query.min as string) || 0;
      const maxPrice = parseInt(req.query.max as string) || 150000;
      const preference = req.query.preference as string || null;
      
      const recommendations = await storage.getPhoneRecommendations(minPrice, maxPrice, preference);
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ message: "Error fetching phone recommendations" });
    }
  });

  // Submit contact form
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactFormSchema.parse({
        ...req.body,
        createdAt: new Date().toISOString(),
      });
      
      const contactForm = await storage.createContactForm(validatedData);
      res.status(201).json(contactForm);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid form data", errors: error.errors });
      }
      
      res.status(500).json({ message: "Error submitting contact form" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
