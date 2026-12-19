import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User Model (kept from original)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Phone Model
export const phones = pgTable("phones", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  price: integer("price").notNull(),
  rating: integer("rating").notNull().default(0),
  storage: text("storage").notNull(),
  ram: text("ram").notNull(),
  processor: text("processor").notNull(),
  rearCamera: text("rear_camera").notNull(),
  frontCamera: text("front_camera").notNull(),
  cameraSensor: text("camera_sensor").notNull(),
  displayType: text("display_type").notNull(),
  batteryCapacity: text("battery_capacity").notNull(),
  displaySize: text("display_size").notNull(),
  image: text("image").notNull(),
  features: jsonb("features").notNull().$type<string[]>(),
});

export const insertPhoneSchema = createInsertSchema(phones).omit({
  id: true
});

export type InsertPhone = z.infer<typeof insertPhoneSchema>;
export type Phone = typeof phones.$inferSelect;

// Contact Form Model
export const contactForms = pgTable("contact_forms", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  country: text("country").notNull(),
  message: text("message"),
  createdAt: text("created_at").notNull(),
});

export const insertContactFormSchema = createInsertSchema(contactForms).omit({
  id: true
});

export type InsertContactForm = z.infer<typeof insertContactFormSchema>;
export type ContactForm = typeof contactForms.$inferSelect;
