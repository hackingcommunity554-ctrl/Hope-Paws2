import type {
  EmergencyReport,
  InsertEmergencyReport,
  VeterinaryClinic,
  InsertVeterinaryClinic,
  Donation,
  InsertDonation,
  ContactMessage,
  InsertContactMessage,
  Volunteer,
  InsertVolunteer,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createEmergencyReport(report: InsertEmergencyReport): Promise<EmergencyReport>;
  getEmergencyReports(): Promise<EmergencyReport[]>;
  getEmergencyReportById(id: string): Promise<EmergencyReport | undefined>;
  updateEmergencyReport(id: string, updates: Partial<EmergencyReport>): Promise<EmergencyReport | undefined>;

  createVeterinaryClinic(clinic: InsertVeterinaryClinic): Promise<VeterinaryClinic>;
  getVeterinaryClinics(): Promise<VeterinaryClinic[]>;
  getVeterinaryClinicById(id: string): Promise<VeterinaryClinic | undefined>;

  createDonation(donation: InsertDonation): Promise<Donation>;
  getDonations(): Promise<Donation[]>;
  getDonationById(id: string): Promise<Donation | undefined>;

  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  getContactMessageById(id: string): Promise<ContactMessage | undefined>;

  createVolunteer(volunteer: InsertVolunteer): Promise<Volunteer>;
  getVolunteers(): Promise<Volunteer[]>;
  getVolunteerById(id: string): Promise<Volunteer | undefined>;
  updateVolunteer(id: string, updates: Partial<Volunteer>): Promise<Volunteer | undefined>;
}

export class MemStorage implements IStorage {
  private emergencyReports: Map<string, EmergencyReport>;
  private veterinaryClinics: Map<string, VeterinaryClinic>;
  private donations: Map<string, Donation>;
  private contactMessages: Map<string, ContactMessage>;
  private volunteers: Map<string, Volunteer>;

  constructor() {
    this.emergencyReports = new Map();
    this.veterinaryClinics = new Map();
    this.donations = new Map();
    this.contactMessages = new Map();
    this.volunteers = new Map();
    
    this.seedVeterinaryClinics();
  }

  private seedVeterinaryClinics() {
    const clinics: InsertVeterinaryClinic[] = [
      {
        name: "Jaipur Pet Hospital",
        nameHindi: "जयपुर पेट हॉस्पिटल",
        address: "Plot No. 35, Chandar Nagar, Kalwar Road, Jhotwara",
        addressHindi: "प्लॉट नंबर 35, चंदर नगर, कालवाड़ रोड, झोटवाड़ा",
        phone: "+91 8239244888",
        services: ["Emergency Care", "Surgery", "Vaccination", "General Checkup"],
        city: "Jaipur",
        latitude: "26.9487",
        longitude: "75.7342",
        imageUrl: null,
      },
      {
        name: "Jaipur Pet Hospital (Branch)",
        nameHindi: "जयपुर पेट हॉस्पिटल (शाखा)",
        address: "D-87, Mira Marg, Sen Colony, Bani Park",
        addressHindi: "डी-87, मीरा मार्ग, सेन कॉलोनी, बनी पार्क",
        phone: "+91 8239244888",
        services: ["General Care", "Vaccination", "Consultation"],
        city: "Jaipur",
        latitude: "26.9167",
        longitude: "75.7833",
        imageUrl: null,
      },
      {
        name: "Vet 24 Multi Speciality Animal Hospital",
        nameHindi: "वेट 24 मल्टी स्पेशलिटी एनिमल हॉस्पिटल",
        address: "Shipra Path, Mansarovar (Opposite Jaipur Legacy Hotel)",
        addressHindi: "शिप्रा पथ, मानसरोवर (जयपुर लिगेसी होटल के सामने)",
        phone: "+91-7041855784",
        services: ["24/7 Emergency", "Multi Speciality", "ICU", "Surgery"],
        city: "Jaipur",
        latitude: "26.8548",
        longitude: "75.7849",
        imageUrl: null,
      },
      {
        name: "Sukhda Pet Hospital",
        nameHindi: "सुखदा पेट हॉस्पिटल",
        address: "B-10/144, Chitrakoot Scheme, Near Jayshree Periwal School Road, Vaishali Nagar",
        addressHindi: "बी-10/144, चित्रकूट स्कीम, जयश्री पेरीवाल स्कूल रोड के पास, वैशाली नगर",
        phone: "+91-9549006837, +91-8003329626",
        services: ["General Care", "Surgery", "Vaccination", "Pet Boarding"],
        city: "Jaipur",
        latitude: "26.9093",
        longitude: "75.7237",
        imageUrl: null,
      },
      {
        name: "Phoenix Pet Hospital",
        nameHindi: "फीनिक्स पेट हॉस्पिटल",
        address: "Plot-5/33, Opposite Manipal Hospital Emergency Gate, Sector-5, Vidhyadhar Nagar",
        addressHindi: "प्लॉट-5/33, मणिपाल अस्पताल इमरजेंसी गेट के सामने, सेक्टर-5, विद्याधर नगर",
        phone: "+91-8440825398, +91-9521531697",
        services: ["Emergency Care", "Surgery", "ICU", "Diagnostics"],
        city: "Jaipur",
        latitude: "26.9717",
        longitude: "75.8257",
        imageUrl: null,
      },
      {
        name: "DCC Animal Hospital",
        nameHindi: "डीसीसी एनिमल हॉस्पिटल",
        address: "Basement, IDB, FS-6, Gayatri Nagar, Maharani Farm, Durgapura",
        addressHindi: "बेसमेंट, IDB, FS-6, गायत्री नगर, महारानी फार्म, दुर्गापुरा",
        phone: "+91 9311560101",
        services: ["General Care", "Surgery", "Laboratory", "X-Ray"],
        city: "Jaipur",
        latitude: "26.8721",
        longitude: "75.8154",
        imageUrl: null,
      },
      {
        name: "Arogya Pet Clinic",
        nameHindi: "आरोग्य पेट क्लिनिक",
        address: "Main Nivaru Road, Jhotwara",
        addressHindi: "मुख्य निवारू रोड, झोटवाड़ा",
        phone: "09980228380",
        services: ["General Care", "Vaccination", "Consultation"],
        city: "Jaipur",
        latitude: "26.9500",
        longitude: "75.7400",
        imageUrl: null,
      },
      {
        name: "My Pet Dog Clinic",
        nameHindi: "माई पेट डॉग क्लिनिक",
        address: "Sirsi Road, Khatipura",
        addressHindi: "सिरसी रोड, खातीपुरा",
        phone: "+91-9414320557",
        services: ["Dog Care", "Vaccination", "Grooming"],
        city: "Jaipur",
        latitude: "26.9250",
        longitude: "75.8200",
        imageUrl: null,
      },
      {
        name: "Dr. Chawla's Pet Hospital",
        nameHindi: "डॉ. चावला पेट हॉस्पिटल",
        address: "204, Nemi Nagar Extension, Amrapali Marg, Behind Tamanna Tower, Vaishali Nagar",
        addressHindi: "204, नेमी नगर एक्सटेंशन, आम्रपाली मार्ग, तमन्ना टावर के पीछे, वैशाली नगर",
        phone: "+91-9772212345",
        services: ["General Care", "Surgery", "Emergency", "Vaccination"],
        city: "Jaipur",
        latitude: "26.9100",
        longitude: "75.7250",
        imageUrl: null,
      },
      {
        name: "Vetcare Clinic",
        nameHindi: "वेटकेयर क्लिनिक",
        address: "Number 198-A, Vinoba Vihar, Model Town, Malviya Nagar",
        addressHindi: "नंबर 198-ए, विनोबा विहार, मॉडल टाउन, मालवीय नगर",
        phone: "Not Available",
        services: ["General Care", "Consultation", "Vaccination"],
        city: "Jaipur",
        latitude: "26.8600",
        longitude: "75.8100",
        imageUrl: null,
      },
      {
        name: "Dog Clinic (Dr. Anil Arya)",
        nameHindi: "डॉग क्लिनिक (डॉ. अनिल आर्य)",
        address: "81/228, Sector-8, Pratap Nagar",
        addressHindi: "81/228, सेक्टर-8, प्रताप नगर",
        phone: "Not Available",
        services: ["Dog Care", "General Checkup", "Vaccination"],
        city: "Jaipur",
        latitude: "26.8850",
        longitude: "75.7800",
        imageUrl: null,
      },
    ];

    clinics.forEach((clinic) => {
      const id = randomUUID();
      this.veterinaryClinics.set(id, { 
        ...clinic,
        id,
        nameHindi: clinic.nameHindi ?? null,
        addressHindi: clinic.addressHindi ?? null,
        latitude: clinic.latitude ?? null,
        longitude: clinic.longitude ?? null,
        imageUrl: clinic.imageUrl ?? null,
      });
    });
  }

  async createEmergencyReport(insertReport: InsertEmergencyReport): Promise<EmergencyReport> {
    const id = randomUUID();
    const now = new Date();
    const report: EmergencyReport = {
      ...insertReport,
      id,
      animalType: insertReport.animalType ?? null,
      adminNotes: null,
      createdAt: now,
      updatedAt: now,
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

  async updateEmergencyReport(id: string, updates: Partial<EmergencyReport>): Promise<EmergencyReport | undefined> {
    const report = this.emergencyReports.get(id);
    if (!report) return undefined;
    
    const updatedReport = {
      ...report,
      ...updates,
      updatedAt: new Date(),
    };
    this.emergencyReports.set(id, updatedReport);
    return updatedReport;
  }

  async createVeterinaryClinic(insertClinic: InsertVeterinaryClinic): Promise<VeterinaryClinic> {
    const id = randomUUID();
    const clinic: VeterinaryClinic = {
      ...insertClinic,
      id,
      nameHindi: insertClinic.nameHindi ?? null,
      addressHindi: insertClinic.addressHindi ?? null,
      latitude: insertClinic.latitude ?? null,
      longitude: insertClinic.longitude ?? null,
      imageUrl: insertClinic.imageUrl ?? null,
    };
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

  async createVolunteer(insertVolunteer: InsertVolunteer): Promise<Volunteer> {
    const id = randomUUID();
    const volunteer: Volunteer = {
      ...insertVolunteer,
      id,
      createdAt: new Date(),
    };
    this.volunteers.set(id, volunteer);
    return volunteer;
  }

  async getVolunteers(): Promise<Volunteer[]> {
    return Array.from(this.volunteers.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getVolunteerById(id: string): Promise<Volunteer | undefined> {
    return this.volunteers.get(id);
  }

  async updateVolunteer(id: string, updates: Partial<Volunteer>): Promise<Volunteer | undefined> {
    const volunteer = this.volunteers.get(id);
    if (!volunteer) return undefined;
    
    const updatedVolunteer = {
      ...volunteer,
      ...updates,
    };
    this.volunteers.set(id, updatedVolunteer);
    return updatedVolunteer;
  }
}

export const storage = new MemStorage();
