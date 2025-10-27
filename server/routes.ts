import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertEmergencyReportSchema,
  insertDonationSchema,
  insertContactMessageSchema,
  insertVolunteerSchema,
} from "@shared/schema";

async function sendEmergencyNotification(report: any) {
  console.log("=== EMAIL NOTIFICATION ===");
  console.log("TO: Admin Team (gta.thelegend@gmail.com, kartikuma9261@gmail.com)");
  console.log("SUBJECT: Emergency Report - " + report.urgency.toUpperCase());
  console.log("BODY:");
  console.log(`New Emergency Report from ${report.name}`);
  console.log(`Location: ${report.location}`);
  console.log(`Animal Type: ${report.animalType || 'Not specified'}`);
  console.log(`Urgency: ${report.urgency}`);
  console.log(`Description: ${report.description}`);
  console.log(`Contact: ${report.email}, ${report.phone}`);
  console.log("==========================\n");
}

async function sendDonationNotification(donation: any) {
  console.log("=== EMAIL NOTIFICATION ===");
  console.log("TO: Admin Team & Donor");
  console.log("SUBJECT: Donation Received - ₹" + donation.amount);
  console.log("BODY:");
  console.log(`Thank you ${donation.donorName} for your donation of ₹${donation.amount}!`);
  console.log(`Transaction: ${donation.transactionNumber}`);
  console.log(`Mobile: ${donation.mobileNumber}`);
  console.log("==========================\n");
}

async function sendContactNotification(message: any) {
  console.log("=== EMAIL NOTIFICATION ===");
  console.log("TO: Admin Team & Sender");
  console.log("SUBJECT: New Contact Message from " + message.name);
  console.log("BODY:");
  console.log(`From: ${message.name} (${message.email})`);
  console.log(`Phone: ${message.phone}`);
  console.log(`Message: ${message.message}`);
  console.log("==========================\n");
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/emergency-reports", async (req, res) => {
    try {
      const validatedData = insertEmergencyReportSchema.parse(req.body);
      const report = await storage.createEmergencyReport(validatedData);
      
      console.log(`Emergency report created: ${report.id} - Urgency: ${report.urgency} - Location: ${report.location}`);
      
      await sendEmergencyNotification(report);
      
      res.json(report);
    } catch (error: any) {
      console.error("Error creating emergency report:", error);
      res.status(400).json({ 
        error: "Invalid request data", 
        details: error.errors || error.message 
      });
    }
  });

  app.get("/api/emergency-reports", async (req, res) => {
    try {
      const reports = await storage.getEmergencyReports();
      res.json(reports);
    } catch (error) {
      console.error("Error fetching emergency reports:", error);
      res.status(500).json({ error: "Failed to fetch emergency reports" });
    }
  });

  app.get("/api/emergency-reports/:id", async (req, res) => {
    try {
      const report = await storage.getEmergencyReportById(req.params.id);
      if (!report) {
        return res.status(404).json({ error: "Emergency report not found" });
      }
      res.json(report);
    } catch (error) {
      console.error("Error fetching emergency report:", error);
      res.status(500).json({ error: "Failed to fetch emergency report" });
    }
  });

  app.get("/api/veterinary-clinics", async (req, res) => {
    try {
      const clinics = await storage.getVeterinaryClinics();
      res.json(clinics);
    } catch (error) {
      console.error("Error fetching veterinary clinics:", error);
      res.status(500).json({ error: "Failed to fetch veterinary clinics" });
    }
  });

  app.get("/api/veterinary-clinics/:id", async (req, res) => {
    try {
      const clinic = await storage.getVeterinaryClinicById(req.params.id);
      if (!clinic) {
        return res.status(404).json({ error: "Veterinary clinic not found" });
      }
      res.json(clinic);
    } catch (error) {
      console.error("Error fetching veterinary clinic:", error);
      res.status(500).json({ error: "Failed to fetch veterinary clinic" });
    }
  });

  app.post("/api/donations", async (req, res) => {
    try {
      const validatedData = insertDonationSchema.parse(req.body);
      const donation = await storage.createDonation(validatedData);
      
      console.log(`Donation recorded: ₹${donation.amount} from ${donation.donorName} - Transaction: ${donation.transactionNumber}`);
      
      await sendDonationNotification(donation);
      
      res.json(donation);
    } catch (error: any) {
      console.error("Error creating donation:", error);
      res.status(400).json({ 
        error: "Invalid request data", 
        details: error.errors || error.message 
      });
    }
  });

  app.get("/api/donations", async (req, res) => {
    try {
      const donations = await storage.getDonations();
      res.json(donations);
    } catch (error) {
      console.error("Error fetching donations:", error);
      res.status(500).json({ error: "Failed to fetch donations" });
    }
  });

  app.post("/api/contact-messages", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      
      console.log(`Contact message received from ${message.name} (${message.email})`);
      
      await sendContactNotification(message);
      
      res.json(message);
    } catch (error: any) {
      console.error("Error creating contact message:", error);
      res.status(400).json({ 
        error: "Invalid request data", 
        details: error.errors || error.message 
      });
    }
  });

  app.get("/api/contact-messages", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (error) {
      console.error("Error fetching contact messages:", error);
      res.status(500).json({ error: "Failed to fetch contact messages" });
    }
  });

  app.patch("/api/emergency-reports/:id", async (req, res) => {
    try {
      const report = await storage.updateEmergencyReport(req.params.id, req.body);
      if (!report) {
        return res.status(404).json({ error: "Emergency report not found" });
      }
      res.json(report);
    } catch (error) {
      console.error("Error updating emergency report:", error);
      res.status(500).json({ error: "Failed to update emergency report" });
    }
  });

  app.post("/api/volunteers", async (req, res) => {
    try {
      const validatedData = insertVolunteerSchema.parse(req.body);
      const volunteer = await storage.createVolunteer(validatedData);
      
      console.log(`Volunteer registration: ${volunteer.name} from ${volunteer.city}`);
      
      res.json(volunteer);
    } catch (error: any) {
      console.error("Error creating volunteer:", error);
      res.status(400).json({ 
        error: "Invalid request data", 
        details: error.errors || error.message 
      });
    }
  });

  app.get("/api/volunteers", async (req, res) => {
    try {
      const volunteers = await storage.getVolunteers();
      res.json(volunteers);
    } catch (error) {
      console.error("Error fetching volunteers:", error);
      res.status(500).json({ error: "Failed to fetch volunteers" });
    }
  });

  app.patch("/api/volunteers/:id", async (req, res) => {
    try {
      const volunteer = await storage.updateVolunteer(req.params.id, req.body);
      if (!volunteer) {
        return res.status(404).json({ error: "Volunteer not found" });
      }
      res.json(volunteer);
    } catch (error) {
      console.error("Error updating volunteer:", error);
      res.status(500).json({ error: "Failed to update volunteer" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
