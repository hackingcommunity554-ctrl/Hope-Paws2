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
  status: text("status").notNull().default("pending"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const veterinaryClinics = pgTable("veterinary_clinics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  nameHindi: text("name_hindi"),
  address: text("address").notNull(),
  addressHindi: text("address_hindi"),
  phone: text("phone").notNull(),
  services: text("services").array().notNull(),
  city: text("city").notNull(),
  latitude: text("latitude"),
  longitude: text("longitude"),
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

export const volunteers = pgTable("volunteers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  city: text("city").notNull(),
  skills: text("skills").array().notNull(),
  availability: text("availability").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertEmergencyReportSchema = createInsertSchema(emergencyReports).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  urgency: z.enum(["low", "medium", "high", "critical"]),
  status: z.enum(["pending", "in-progress", "resolved", "closed"]).default("pending"),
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

export const insertVolunteerSchema = createInsertSchema(volunteers).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  skills: z.array(z.string()).min(1, "At least one skill is required"),
  status: z.enum(["pending", "approved", "rejected"]).default("pending"),
});

export type EmergencyReport = typeof emergencyReports.$inferSelect;
export type InsertEmergencyReport = z.infer<typeof insertEmergencyReportSchema>;

export type VeterinaryClinic = typeof veterinaryClinics.$inferSelect;
export type InsertVeterinaryClinic = z.infer<typeof insertVeterinaryClinicSchema>;

export type Donation = typeof donations.$inferSelect;
export type InsertDonation = z.infer<typeof insertDonationSchema>;

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;

export type Volunteer = typeof volunteers.$inferSelect;
export type InsertVolunteer = z.infer<typeof insertVolunteerSchema>;
