import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const emergencyReports = pgTable("emergency_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  animalType: text("animal_type"),
  urgency: text("urgency").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const veterinaryClinics = pgTable("veterinary_clinics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  services: text("services").array().notNull(),
  city: text("city").notNull(),
  imageUrl: text("image_url"),
});

export const donations = pgTable("donations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  donorName: text("donor_name").notNull(),
  amount: integer("amount").notNull(),
  transactionNumber: text("transaction_number").notNull(),
  mobileNumber: text("mobile_number").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertEmergencyReportSchema = createInsertSchema(emergencyReports).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  urgency: z.enum(["low", "medium", "high", "critical"]),
});

export const insertVeterinaryClinicSchema = createInsertSchema(veterinaryClinics).omit({
  id: true,
});

export const insertDonationSchema = createInsertSchema(donations).omit({
  id: true,
  createdAt: true,
}).extend({
  amount: z.number().min(1, "Amount must be at least ₹1"),
  transactionNumber: z.string().min(1, "Transaction number is required"),
  mobileNumber: z.string().min(10, "Mobile number must be at least 10 digits"),
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type EmergencyReport = typeof emergencyReports.$inferSelect;
export type InsertEmergencyReport = z.infer<typeof insertEmergencyReportSchema>;

export type VeterinaryClinic = typeof veterinaryClinics.$inferSelect;
export type InsertVeterinaryClinic = z.infer<typeof insertVeterinaryClinicSchema>;

export type Donation = typeof donations.$inferSelect;
export type InsertDonation = z.infer<typeof insertDonationSchema>;

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
