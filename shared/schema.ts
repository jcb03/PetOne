import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, boolean, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table for authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Products table for direct sales
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(), // food, toys, accessories, apparel
  brand: text("brand").notNull(),
  imageUrl: text("image_url").notNull(),
  stock: integer("stock").notNull().default(0),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
  reviewCount: integer("review_count").default(0),
  sellerId: varchar("seller_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Pet listings for connection-only (no direct sales)
export const pets = pgTable("pets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  breed: text("breed").notNull(),
  species: text("species").notNull(), // dog, cat, bird, etc.
  age: text("age").notNull(),
  gender: text("gender").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  location: text("location").notNull(),
  sellerId: varchar("seller_id").references(() => users.id).notNull(),
  sellerType: text("seller_type").notNull(), // licensed_breeder, certified_breeder, specialist
  certifications: jsonb("certifications").$type<string[]>().default([]),
  healthGuarantee: boolean("health_guarantee").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Service providers (vets, groomers)
export const serviceProviders = pgTable("service_providers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  name: text("name").notNull(),
  title: text("title").notNull(), // Veterinarian, Pet Groomer
  location: text("location").notNull(),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
  reviewCount: integer("review_count").default(0),
  services: jsonb("services").$type<string[]>().default([]),
  priceRange: text("price_range").notNull(),
  availability: text("availability").notNull(),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Animal shelters for donations
export const shelters = pgTable("shelters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  location: text("location").notNull(),
  imageUrl: text("image_url").notNull(),
  goalAmount: decimal("goal_amount", { precision: 12, scale: 2 }).notNull(),
  raisedAmount: decimal("raised_amount", { precision: 12, scale: 2 }).default("0"),
  verified: boolean("verified").default(false),
  govtRegistrationId: text("govt_registration_id"),
  impactStats: jsonb("impact_stats").$type<{
    animalsRescued: number;
    treatmentsProvided: number;
    adoptions: number;
  }>().default({ animalsRescued: 0, treatmentsProvided: 0, adoptions: 0 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// Bookings for services
export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  serviceProviderId: varchar("service_provider_id").references(() => serviceProviders.id).notNull(),
  serviceType: text("service_type").notNull(),
  appointmentDate: timestamp("appointment_date").notNull(),
  status: text("status").notNull().default("pending"), // pending, confirmed, completed, cancelled
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Donations
export const donations = pgTable("donations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  shelterId: varchar("shelter_id").references(() => shelters.id).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  donorName: text("donor_name"),
  donorEmail: text("donor_email"),
  anonymous: boolean("anonymous").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Contact inquiries for pets
export const petInquiries = pgTable("pet_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  petId: varchar("pet_id").references(() => pets.id).notNull(),
  inquirerName: text("inquirer_name").notNull(),
  inquirerEmail: text("inquirer_email").notNull(),
  inquirerPhone: text("inquirer_phone").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("pending"), // pending, responded, closed
  createdAt: timestamp("created_at").defaultNow(),
});

// Schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, updatedAt: true });
export const upsertUserSchema = createInsertSchema(users).omit({ createdAt: true, updatedAt: true });
export const insertProductSchema = createInsertSchema(products).omit({ id: true, createdAt: true });
export const insertPetSchema = createInsertSchema(pets).omit({ id: true, createdAt: true });
export const insertServiceProviderSchema = createInsertSchema(serviceProviders).omit({ id: true, createdAt: true });
export const insertShelterSchema = createInsertSchema(shelters).omit({ id: true, createdAt: true });
export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true, createdAt: true });
export const insertDonationSchema = createInsertSchema(donations).omit({ id: true, createdAt: true });
export const insertPetInquirySchema = createInsertSchema(petInquiries).omit({ id: true, createdAt: true });

// Types
export type User = typeof users.$inferSelect;
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type Product = typeof products.$inferSelect;
export type Pet = typeof pets.$inferSelect;
export type ServiceProvider = typeof serviceProviders.$inferSelect;
export type Shelter = typeof shelters.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type Donation = typeof donations.$inferSelect;
export type PetInquiry = typeof petInquiries.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type InsertPet = z.infer<typeof insertPetSchema>;
export type InsertServiceProvider = z.infer<typeof insertServiceProviderSchema>;
export type InsertShelter = z.infer<typeof insertShelterSchema>;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type InsertPetInquiry = z.infer<typeof insertPetInquirySchema>;
