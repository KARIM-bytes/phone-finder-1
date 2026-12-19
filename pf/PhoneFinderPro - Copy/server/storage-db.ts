import { users, type User, type InsertUser, type Phone, type InsertPhone, type ContactForm, type InsertContactForm, phones, contactForms } from "../shared/schema";
import { db } from "./db";
import { eq, and, gte, lte } from "drizzle-orm";
import { IStorage } from "./storage";

/**
 * Database storage implementation for the smartphone finder application
 * This will be used when we're ready to switch from in-memory to database storage
 */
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
    // Start with price filter
    let query = db.select()
      .from(phones)
      .where(
        and(
          gte(phones.price, minPrice),
          lte(phones.price, maxPrice)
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
        const aHasFeature = a.features.some((f: string) => 
          f.toLowerCase().includes(preferenceFeature)
        );
        const bHasFeature = b.features.some((f: string) => 
          f.toLowerCase().includes(preferenceFeature)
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