import { users, type User, type InsertUser, type Phone, type InsertPhone, type ContactForm, type InsertContactForm, phones, contactForms } from "../shared/schema";
import { db } from "./db";
import { eq, and, between, asc, desc } from "drizzle-orm";
import { newPhoneData } from "./updated-phone-data";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods (kept from original)
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Phone methods
  getAllPhones(): Promise<Phone[]>;
  getPhoneById(id: number): Promise<Phone | undefined>;
  getPhoneRecommendations(minPrice: number, maxPrice: number, preference: string | null): Promise<Phone[]>;
  
  // Contact form methods
  createContactForm(form: InsertContactForm): Promise<ContactForm>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private phones: Map<number, Phone>;
  private contactForms: Map<number, ContactForm>;
  
  currentUserId: number;
  currentPhoneId: number;
  currentContactFormId: number;

  constructor() {
    this.users = new Map();
    this.phones = new Map();
    this.contactForms = new Map();
    
    this.currentUserId = 1;
    this.currentPhoneId = 1;
    this.currentContactFormId = 1;
    
    // Seed with sample phone data
    this.seedPhoneData();
  }

  // User methods (kept from original)
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Phone methods
  async getAllPhones(): Promise<Phone[]> {
    return Array.from(this.phones.values());
  }
  
  async getPhoneById(id: number): Promise<Phone | undefined> {
    return this.phones.get(id);
  }
  
  async getPhoneRecommendations(
    minPrice: number,
    maxPrice: number,
    preference: string | null
  ): Promise<Phone[]> {
    console.log(`Filtering phones with price between ${minPrice} and ${maxPrice}, preference: ${preference || 'none'}`);
    
    // First filter by price range
    let filteredPhones = Array.from(this.phones.values()).filter(
      (phone) => phone.price >= minPrice && phone.price <= maxPrice
    );
    
    console.log(`Found ${filteredPhones.length} phones in the price range`);
    
    // If preference is specified, filter to only show phones with that feature
    if (preference) {
      const preferenceFeature = preference.toLowerCase();
      
      // Filter to only include phones with the specified feature
      const phonesWithFeature = filteredPhones.filter(phone => 
        phone.features.some(f => f.toLowerCase().includes(preferenceFeature))
      );
      
      console.log(`Found ${phonesWithFeature.length} phones with the preference: ${preference}`);
      
      // If we have phones with the feature, use only those
      if (phonesWithFeature.length > 0) {
        filteredPhones = phonesWithFeature;
      }
      
      // Sort by rating (highest first)
      filteredPhones.sort((a, b) => b.rating - a.rating);
    } else {
      // If no preference, just sort by rating
      filteredPhones.sort((a, b) => b.rating - a.rating);
    }
    
    // Return all matching phones instead of just 4
    console.log(`Returning ${filteredPhones.length} phones as recommendations`);
    return filteredPhones;
  }
  
  // Contact form methods
  async createContactForm(insertForm: InsertContactForm): Promise<ContactForm> {
    const id = this.currentContactFormId++;
    const contactForm: ContactForm = { 
      ...insertForm, 
      id,
      message: insertForm.message || null // Ensure message is never undefined
    };
    this.contactForms.set(id, contactForm);
    return contactForm;
  }
  
  // Seed method for sample phone data
  private seedPhoneData() {
    // Combine original sample phones with the new phone data
    const allPhones: Omit<Phone, 'id'>[] = [
      // Original high-end phones
      {
        name: "Samsung S23 Ultra",
        price: 109999,
        rating: 4.55,
        storage: "256GB",
        ram: "12GB",
        processor: "Snapdragon 8 Gen 2",
        rearCamera: "200MP + 12MP + 10MP + 10MP",
        frontCamera: "12MP",
        cameraSensor: "ISOCELL HP2",
        displayType: "Dynamic AMOLED 2X",
        batteryCapacity: "5000mAh",
        displaySize: "6.8 inches",
        image: "https://cdn.pixabay.com/photo/2017/07/04/08/14/samsung-2470380_960_720.jpg",
        features: ["SnapMaster", "PowerPlay", "AllRounder"]
      },
      {
        name: "iPhone 15 Pro Max",
        price: 139900,
        rating: 4.7,
        storage: "256GB",
        ram: "8GB",
        processor: "A17 Pro Chip",
        rearCamera: "48MP + 12MP + 12MP",
        frontCamera: "12MP",
        cameraSensor: "Dual-Pixel PDAF",
        displayType: "Super Retina XDR OLED",
        batteryCapacity: "4422mAh",
        displaySize: "6.7 inches",
        image: "https://cdn.pixabay.com/photo/2022/09/19/20/41/smartphone-7466566_960_720.jpg",
        features: ["SnapMaster", "AllRounder"]
      },
      {
        name: "Google Pixel 8 Pro",
        price: 92999,
        rating: 4.5,
        storage: "128GB",
        ram: "12GB",
        processor: "Google Tensor G3",
        rearCamera: "50MP + 48MP + 48MP",
        frontCamera: "10.5MP",
        cameraSensor: "Octa PD",
        displayType: "LTPO OLED",
        batteryCapacity: "5050mAh",
        displaySize: "6.7 inches",
        image: "https://cdn.pixabay.com/photo/2023/03/15/11/30/pixel-7968858_960_720.jpg",
        features: ["SnapMaster", "AllRounder"]
      },
      {
        name: "OnePlus 11",
        price: 56999,
        rating: 4.3,
        storage: "128GB",
        ram: "8GB",
        processor: "Snapdragon 8 Gen 2",
        rearCamera: "50MP + 48MP + 32MP",
        frontCamera: "16MP",
        cameraSensor: "Sony IMX890",
        displayType: "LTPO3 Fluid AMOLED",
        batteryCapacity: "5000mAh",
        displaySize: "6.7 inches",
        image: "https://cdn.pixabay.com/photo/2018/01/08/02/34/technology-3068617_960_720.jpg",
        features: ["PowerPlay", "Enduro", "AllRounder"]
      },
      {
        name: "Xiaomi 14 Ultra",
        price: 74999,
        rating: 4.4,
        storage: "256GB",
        ram: "12GB",
        processor: "Snapdragon 8 Gen 3",
        rearCamera: "50MP + 50MP + 50MP + 50MP",
        frontCamera: "32MP",
        cameraSensor: "Sony IMX989",
        displayType: "LTPO AMOLED",
        batteryCapacity: "5300mAh",
        displaySize: "6.73 inches",
        image: "https://cdn.pixabay.com/photo/2017/08/11/14/19/honor-2631271_960_720.jpg",
        features: ["SnapMaster", "Enduro", "AllRounder"]
      },
      {
        name: "ASUS ROG Phone 7 Ultimate",
        price: 104999,
        rating: 4.6,
        storage: "512GB",
        ram: "16GB",
        processor: "Snapdragon 8 Gen 2",
        rearCamera: "50MP + 13MP + 8MP",
        frontCamera: "32MP",
        cameraSensor: "Sony IMX766",
        displayType: "AMOLED",
        batteryCapacity: "6000mAh",
        displaySize: "6.78 inches",
        image: "https://cdn.pixabay.com/photo/2020/03/09/08/44/mobile-phone-4915113_960_720.jpg",
        features: ["PowerPlay", "Enduro"]
      },
      {
        name: "Nothing Phone 2",
        price: 44999,
        rating: 4.2,
        storage: "128GB",
        ram: "8GB",
        processor: "Snapdragon 8+ Gen 1",
        rearCamera: "50MP + 50MP",
        frontCamera: "32MP",
        cameraSensor: "Sony IMX890",
        displayType: "LTPO OLED",
        batteryCapacity: "4700mAh",
        displaySize: "6.7 inches",
        image: "https://cdn.pixabay.com/photo/2022/07/09/03/56/smartphone-7310353_960_720.jpg",
        features: ["AllRounder"]
      },
      {
        name: "POCO F5 Pro",
        price: 29999,
        rating: 4.3,
        storage: "256GB",
        ram: "12GB",
        processor: "Snapdragon 8+ Gen 1",
        rearCamera: "64MP + 8MP + 2MP",
        frontCamera: "16MP",
        cameraSensor: "OmniVision OV64B",
        displayType: "AMOLED",
        batteryCapacity: "5160mAh",
        displaySize: "6.67 inches",
        image: "https://cdn.pixabay.com/photo/2018/11/04/16/38/phone-3794848_960_720.jpg",
        features: ["PowerPlay", "Enduro", "AllRounder"]
      },
      
      // Add all the new phones from the updated data
      ...newPhoneData
    ];
    
    // Add all phones to storage
    allPhones.forEach(phone => {
      const id = this.currentPhoneId++;
      this.phones.set(id, { ...phone, id });
    });
  }
}

// DatabaseStorage implementation

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  
  // Phone methods
  async getAllPhones(): Promise<Phone[]> {
    return await db.select().from(phones);
  }
  
  async getPhoneById(id: number): Promise<Phone | undefined> {
    const [phone] = await db.select().from(phones).where(eq(phones.id, id));
    return phone || undefined;
  }
  
  async getPhoneRecommendations(
    minPrice: number,
    maxPrice: number,
    preference: string | null
  ): Promise<Phone[]> {
    // Start with price filter using SQL template literals for correct type handling
    const { sql } = await import('drizzle-orm');
    let query = db.select()
      .from(phones)
      .where(
        and(
          sql`${phones.price} >= ${minPrice}`,
          sql`${phones.price} <= ${maxPrice}`
        )
      );
      
    // Get all phones matching criteria
    let filteredPhones = await query;
    
    // Sort by preference and rating
    if (preference) {
      const preferenceFeature = preference.toLowerCase();
      
      // First sort by rating in descending order
      filteredPhones.sort((a, b) => b.rating - a.rating);
      
      // Then prioritize phones with the preferred feature
      filteredPhones.sort((a, b) => {
        const aHasFeature = a.features.some(f => 
          typeof f === 'string' && f.toLowerCase().includes(preferenceFeature)
        );
        const bHasFeature = b.features.some(f => 
          typeof f === 'string' && f.toLowerCase().includes(preferenceFeature)
        );
        
        if (aHasFeature && !bHasFeature) return -1;
        if (!aHasFeature && bHasFeature) return 1;
        return 0;
      });
    } else {
      // If no preference, just sort by rating
      filteredPhones.sort((a, b) => b.rating - a.rating);
    }
    
    // Return top 4 recommendations
    return filteredPhones.slice(0, 4);
  }
  
  // Contact form methods
  async createContactForm(insertForm: InsertContactForm): Promise<ContactForm> {
    const form = {
      ...insertForm,
      message: insertForm.message || null
    };
    
    const [contactForm] = await db
      .insert(contactForms)
      .values(form)
      .returning();
      
    return contactForm;
  }
}

// Use MemStorage for now since we can't connect to the database
export const storage = new MemStorage();
// export const storage = new DatabaseStorage();
