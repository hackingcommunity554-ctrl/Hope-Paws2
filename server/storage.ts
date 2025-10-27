import type {
  EmergencyReport,
  InsertEmergencyReport,
  VeterinaryClinic,
  InsertVeterinaryClinic,
  Donation,
  InsertDonation,
  ContactMessage,
  InsertContactMessage,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createEmergencyReport(report: InsertEmergencyReport): Promise<EmergencyReport>;
  getEmergencyReports(): Promise<EmergencyReport[]>;
  getEmergencyReportById(id: string): Promise<EmergencyReport | undefined>;

  createVeterinaryClinic(clinic: InsertVeterinaryClinic): Promise<VeterinaryClinic>;
  getVeterinaryClinics(): Promise<VeterinaryClinic[]>;
  getVeterinaryClinicById(id: string): Promise<VeterinaryClinic | undefined>;

  createDonation(donation: InsertDonation): Promise<Donation>;
  getDonations(): Promise<Donation[]>;
  getDonationById(id: string): Promise<Donation | undefined>;

  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  getContactMessageById(id: string): Promise<ContactMessage | undefined>;
}

export class MemStorage implements IStorage {
  private emergencyReports: Map<string, EmergencyReport>;
  private veterinaryClinics: Map<string, VeterinaryClinic>;
  private donations: Map<string, Donation>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.emergencyReports = new Map();
    this.veterinaryClinics = new Map();
    this.donations = new Map();
    this.contactMessages = new Map();
    
    this.seedVeterinaryClinics();
  }

  private seedVeterinaryClinics() {
    const clinics: InsertVeterinaryClinic[] = [
      {
        name: "City Pet Care Clinic",
        address: "123 Main Street, Delhi",
        phone: "+91-9876543210",
        services: ["Emergency Care", "Surgery", "Vaccination", "Dental Care"],
        city: "Delhi",
        imageUrl: null,
      },
      {
        name: "Animal Wellness Center",
        address: "456 Park Avenue, Mumbai",
        phone: "+91-9876543211",
        services: ["General Checkup", "X-Ray", "Laboratory", "Pet Grooming"],
        city: "Mumbai",
        imageUrl: null,
      },
      {
        name: "Paws & Claws Veterinary Hospital",
        address: "789 Garden Road, Bangalore",
        phone: "+91-9876543212",
        services: ["24/7 Emergency", "Surgery", "ICU", "Ambulance"],
        city: "Bangalore",
        imageUrl: null,
      },
      {
        name: "Happy Tails Animal Clinic",
        address: "321 Lake View, Chennai",
        phone: "+91-9876543213",
        services: ["Vaccination", "Deworming", "Neutering", "Consultation"],
        city: "Chennai",
        imageUrl: null,
      },
      {
        name: "Pet Care Plus",
        address: "654 Hill Station Road, Pune",
        phone: "+91-9876543214",
        services: ["General Care", "Surgery", "Pet Boarding", "Training"],
        city: "Pune",
        imageUrl: null,
      },
      {
        name: "Compassionate Animal Hospital",
        address: "987 River Side, Kolkata",
        phone: "+91-9876543215",
        services: ["Emergency", "Diagnostics", "Pharmacy", "Pet Adoption"],
        city: "Kolkata",
        imageUrl: null,
      },
    ];

    clinics.forEach((clinic) => {
      const id = randomUUID();
      this.veterinaryClinics.set(id, { ...clinic, id });
    });
  }

  async createEmergencyReport(insertReport: InsertEmergencyReport): Promise<EmergencyReport> {
    const id = randomUUID();
    const report: EmergencyReport = {
      ...insertReport,
      id,
      createdAt: new Date(),
    };
    this.emergencyReports.set(id, report);
    return report;
  }

  async getEmergencyReports(): Promise<EmergencyReport[]> {
    return Array.from(this.emergencyReports.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getEmergencyReportById(id: string): Promise<EmergencyReport | undefined> {
    return this.emergencyReports.get(id);
  }

  async createVeterinaryClinic(insertClinic: InsertVeterinaryClinic): Promise<VeterinaryClinic> {
    const id = randomUUID();
    const clinic: VeterinaryClinic = { ...insertClinic, id };
    this.veterinaryClinics.set(id, clinic);
    return clinic;
  }

  async getVeterinaryClinics(): Promise<VeterinaryClinic[]> {
    return Array.from(this.veterinaryClinics.values()).sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  async getVeterinaryClinicById(id: string): Promise<VeterinaryClinic | undefined> {
    return this.veterinaryClinics.get(id);
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const id = randomUUID();
    const donation: Donation = {
      ...insertDonation,
      id,
      createdAt: new Date(),
    };
    this.donations.set(id, donation);
    return donation;
  }

  async getDonations(): Promise<Donation[]> {
    return Array.from(this.donations.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getDonationById(id: string): Promise<Donation | undefined> {
    return this.donations.get(id);
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getContactMessageById(id: string): Promise<ContactMessage | undefined> {
    return this.contactMessages.get(id);
  }
}

export const storage = new MemStorage();
