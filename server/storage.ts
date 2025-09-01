import { 
  users, products, pets, serviceProviders, shelters, bookings, donations, petInquiries,
  type User, type Product, type Pet, type ServiceProvider, type Shelter, 
  type Booking, type Donation, type PetInquiry,
  type InsertUser, type InsertProduct, type InsertPet, type InsertServiceProvider, 
  type InsertShelter, type InsertBooking, type InsertDonation, type InsertPetInquiry,
  type UpsertUser
} from "@shared/schema";
import { db } from "./db";
import { eq, and, ilike, or } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Products
  getProducts(filters?: { category?: string; search?: string }): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined>;

  // Pets
  getPets(filters?: { species?: string; location?: string; search?: string }): Promise<Pet[]>;
  getPet(id: string): Promise<Pet | undefined>;
  createPet(pet: InsertPet): Promise<Pet>;

  // Service Providers
  getServiceProviders(filters?: { location?: string; serviceType?: string }): Promise<ServiceProvider[]>;
  getServiceProvider(id: string): Promise<ServiceProvider | undefined>;
  createServiceProvider(provider: InsertServiceProvider): Promise<ServiceProvider>;

  // Shelters
  getShelters(): Promise<Shelter[]>;
  getShelter(id: string): Promise<Shelter | undefined>;
  createShelter(shelter: InsertShelter): Promise<Shelter>;
  updateShelterFunds(id: string, amount: number): Promise<Shelter | undefined>;

  // Bookings
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookingsByUser(userId: string): Promise<Booking[]>;
  getBookingsByProvider(providerId: string): Promise<Booking[]>;

  // Donations
  createDonation(donation: InsertDonation): Promise<Donation>;
  getDonationsByShelter(shelterId: string): Promise<Donation[]>;

  // Pet Inquiries
  createPetInquiry(inquiry: InsertPetInquiry): Promise<PetInquiry>;
  getInquiriesByPet(petId: string): Promise<PetInquiry[]>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Products
  async getProducts(filters?: { category?: string; search?: string }): Promise<Product[]> {
    let query = db.select().from(products);
    
    const conditions = [];
    if (filters?.category) {
      conditions.push(eq(products.category, filters.category));
    }
    
    if (filters?.search) {
      const searchTerm = `%${filters.search.toLowerCase()}%`;
      conditions.push(
        or(
          ilike(products.name, searchTerm),
          ilike(products.description, searchTerm),
          ilike(products.brand, searchTerm)
        )
      );
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    return await query;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
    const [product] = await db.update(products).set(updates).where(eq(products.id, id)).returning();
    return product;
  }

  // Pets
  async getPets(filters?: { species?: string; location?: string; search?: string }): Promise<Pet[]> {
    let query = db.select().from(pets);
    
    const conditions = [];
    if (filters?.species) {
      conditions.push(eq(pets.species, filters.species));
    }
    
    if (filters?.location) {
      conditions.push(ilike(pets.location, `%${filters.location.toLowerCase()}%`));
    }
    
    if (filters?.search) {
      const searchTerm = `%${filters.search.toLowerCase()}%`;
      conditions.push(
        or(
          ilike(pets.name, searchTerm),
          ilike(pets.breed, searchTerm),
          ilike(pets.description, searchTerm)
        )
      );
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    return await query;
  }

  async getPet(id: string): Promise<Pet | undefined> {
    const [pet] = await db.select().from(pets).where(eq(pets.id, id));
    return pet;
  }

  async createPet(insertPet: InsertPet): Promise<Pet> {
    const [pet] = await db.insert(pets).values(insertPet).returning();
    return pet;
  }

  // Service Providers
  async getServiceProviders(filters?: { location?: string; serviceType?: string }): Promise<ServiceProvider[]> {
    let query = db.select().from(serviceProviders);
    
    const conditions = [];
    if (filters?.location) {
      conditions.push(ilike(serviceProviders.location, `%${filters.location.toLowerCase()}%`));
    }
    
    if (filters?.serviceType) {
      conditions.push(ilike(serviceProviders.title, `%${filters.serviceType.toLowerCase()}%`));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    return await query;
  }

  async getServiceProvider(id: string): Promise<ServiceProvider | undefined> {
    const [provider] = await db.select().from(serviceProviders).where(eq(serviceProviders.id, id));
    return provider;
  }

  async createServiceProvider(insertProvider: InsertServiceProvider): Promise<ServiceProvider> {
    const [provider] = await db.insert(serviceProviders).values(insertProvider).returning();
    return provider;
  }

  // Shelters
  async getShelters(): Promise<Shelter[]> {
    return await db.select().from(shelters);
  }

  async getShelter(id: string): Promise<Shelter | undefined> {
    const [shelter] = await db.select().from(shelters).where(eq(shelters.id, id));
    return shelter;
  }

  async createShelter(insertShelter: InsertShelter): Promise<Shelter> {
    const [shelter] = await db.insert(shelters).values(insertShelter).returning();
    return shelter;
  }

  async updateShelterFunds(id: string, amount: number): Promise<Shelter | undefined> {
    const shelter = await this.getShelter(id);
    if (!shelter) return undefined;
    
    const currentRaised = parseFloat(shelter.raisedAmount || "0");
    const [updated] = await db
      .update(shelters)
      .set({ raisedAmount: (currentRaised + amount).toString() })
      .where(eq(shelters.id, id))
      .returning();
    return updated;
  }

  // Bookings
  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const [booking] = await db.insert(bookings).values(insertBooking).returning();
    return booking;
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.userId, userId));
  }

  async getBookingsByProvider(providerId: string): Promise<Booking[]> {
    return await db.select().from(bookings).where(eq(bookings.serviceProviderId, providerId));
  }

  // Donations
  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const [donation] = await db.insert(donations).values(insertDonation).returning();
    return donation;
  }

  async getDonationsByShelter(shelterId: string): Promise<Donation[]> {
    return await db.select().from(donations).where(eq(donations.shelterId, shelterId));
  }

  // Pet Inquiries
  async createPetInquiry(insertInquiry: InsertPetInquiry): Promise<PetInquiry> {
    const [inquiry] = await db.insert(petInquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async getInquiriesByPet(petId: string): Promise<PetInquiry[]> {
    return await db.select().from(petInquiries).where(eq(petInquiries.petId, petId));
  }
}

export class MemStorage implements IStorage {
  private users = new Map<string, User>();
  private products = new Map<string, Product>();
  private pets = new Map<string, Pet>();
  private serviceProviders = new Map<string, ServiceProvider>();
  private shelters = new Map<string, Shelter>();
  private bookings = new Map<string, Booking>();
  private donations = new Map<string, Donation>();
  private petInquiries = new Map<string, PetInquiry>();

  constructor() {
    this.seedData();
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    let user = Array.from(this.users.values()).find(u => u.id === userData.id);
    
    if (user) {
      // Update existing user
      const updated: User = {
        ...user,
        ...userData,
        updatedAt: new Date()
      };
      this.users.set(userData.id!, updated);
      return updated;
    } else {
      // Create new user
      const newUser: User = {
        ...userData,
        id: userData.id || randomUUID(),
        email: userData.email || null,
        firstName: userData.firstName || null,
        lastName: userData.lastName || null,
        profileImageUrl: userData.profileImageUrl || null,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      this.users.set(newUser.id, newUser);
      return newUser;
    }
  }

  // Products
  async getProducts(filters?: { category?: string; search?: string }): Promise<Product[]> {
    let products = Array.from(this.products.values());
    
    if (filters?.category) {
      products = products.filter(p => p.category === filters.category);
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.description.toLowerCase().includes(search) ||
        p.brand.toLowerCase().includes(search)
      );
    }
    
    return products;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      stock: insertProduct.stock || 0,
      rating: insertProduct.rating || "0",
      reviewCount: insertProduct.reviewCount || 0,
      createdAt: new Date() 
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  // Pets
  async getPets(filters?: { species?: string; location?: string; search?: string }): Promise<Pet[]> {
    let pets = Array.from(this.pets.values());
    
    if (filters?.species) {
      pets = pets.filter(p => p.species === filters.species);
    }
    
    if (filters?.location) {
      pets = pets.filter(p => p.location.toLowerCase().includes(filters.location!.toLowerCase()));
    }
    
    if (filters?.search) {
      const search = filters.search.toLowerCase();
      pets = pets.filter(p => 
        p.name.toLowerCase().includes(search) || 
        p.breed.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }
    
    return pets;
  }

  async getPet(id: string): Promise<Pet | undefined> {
    return this.pets.get(id);
  }

  async createPet(insertPet: InsertPet): Promise<Pet> {
    const id = randomUUID();
    const pet: Pet = { 
      ...insertPet, 
      id, 
      certifications: (insertPet.certifications as string[]) || [],
      healthGuarantee: insertPet.healthGuarantee || false,
      createdAt: new Date() 
    };
    this.pets.set(id, pet);
    return pet;
  }

  // Service Providers
  async getServiceProviders(filters?: { location?: string; serviceType?: string }): Promise<ServiceProvider[]> {
    let providers = Array.from(this.serviceProviders.values());
    
    if (filters?.location) {
      providers = providers.filter(p => p.location.toLowerCase().includes(filters.location!.toLowerCase()));
    }
    
    if (filters?.serviceType) {
      providers = providers.filter(p => p.title.toLowerCase().includes(filters.serviceType!.toLowerCase()));
    }
    
    return providers;
  }

  async getServiceProvider(id: string): Promise<ServiceProvider | undefined> {
    return this.serviceProviders.get(id);
  }

  async createServiceProvider(insertProvider: InsertServiceProvider): Promise<ServiceProvider> {
    const id = randomUUID();
    const provider: ServiceProvider = { 
      ...insertProvider, 
      id, 
      rating: insertProvider.rating || "0",
      reviewCount: insertProvider.reviewCount || 0,
      services: (insertProvider.services as string[]) || [],
      verified: insertProvider.verified || false,
      createdAt: new Date() 
    };
    this.serviceProviders.set(id, provider);
    return provider;
  }

  // Shelters
  async getShelters(): Promise<Shelter[]> {
    return Array.from(this.shelters.values());
  }

  async getShelter(id: string): Promise<Shelter | undefined> {
    return this.shelters.get(id);
  }

  async createShelter(insertShelter: InsertShelter): Promise<Shelter> {
    const id = randomUUID();
    const shelter: Shelter = { 
      ...insertShelter, 
      id, 
      raisedAmount: insertShelter.raisedAmount || "0",
      verified: insertShelter.verified || false,
      govtRegistrationId: insertShelter.govtRegistrationId || null,
      impactStats: insertShelter.impactStats || { animalsRescued: 0, treatmentsProvided: 0, adoptions: 0 },
      createdAt: new Date() 
    };
    this.shelters.set(id, shelter);
    return shelter;
  }

  async updateShelterFunds(id: string, amount: number): Promise<Shelter | undefined> {
    const shelter = this.shelters.get(id);
    if (!shelter) return undefined;
    
    const currentRaised = parseFloat(shelter.raisedAmount || "0");
    const updated = { 
      ...shelter, 
      raisedAmount: (currentRaised + amount).toString() 
    };
    this.shelters.set(id, updated);
    return updated;
  }

  // Bookings
  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { 
      ...insertBooking, 
      id, 
      status: insertBooking.status || "pending",
      notes: insertBooking.notes || null,
      createdAt: new Date() 
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(b => b.userId === userId);
  }

  async getBookingsByProvider(providerId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(b => b.serviceProviderId === providerId);
  }

  // Donations
  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const id = randomUUID();
    const donation: Donation = { 
      ...insertDonation, 
      id, 
      userId: insertDonation.userId || null,
      donorName: insertDonation.donorName || null,
      donorEmail: insertDonation.donorEmail || null,
      anonymous: insertDonation.anonymous || false,
      createdAt: new Date() 
    };
    this.donations.set(id, donation);
    return donation;
  }

  async getDonationsByShelter(shelterId: string): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(d => d.shelterId === shelterId);
  }

  // Pet Inquiries
  async createPetInquiry(insertInquiry: InsertPetInquiry): Promise<PetInquiry> {
    const id = randomUUID();
    const inquiry: PetInquiry = { 
      ...insertInquiry, 
      id, 
      status: insertInquiry.status || "pending",
      createdAt: new Date() 
    };
    this.petInquiries.set(id, inquiry);
    return inquiry;
  }

  async getInquiriesByPet(petId: string): Promise<PetInquiry[]> {
    return Array.from(this.petInquiries.values()).filter(i => i.petId === petId);
  }

  private seedData() {
    // Seed products
    const products = [
      {
        id: "1", name: "Premium Dog Food", description: "High-quality nutrition for adult dogs", 
        price: "1299", category: "food", brand: "Royal Canin", 
        imageUrl: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        stock: 50, rating: "4.8", reviewCount: 234, sellerId: "seller1", createdAt: new Date()
      },
      {
        id: "2", name: "Interactive Cat Toy", description: "Engaging toy for active cats", 
        price: "899", category: "toys", brand: "PetSafe", 
        imageUrl: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        stock: 25, rating: "4.5", reviewCount: 89, sellerId: "seller2", createdAt: new Date()
      },
      {
        id: "3", name: "Comfort Pet Bed", description: "Orthopedic support for better sleep", 
        price: "2499", category: "accessories", brand: "PetComfort", 
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        stock: 15, rating: "4.9", reviewCount: 156, sellerId: "seller1", createdAt: new Date()
      },
      {
        id: "4", name: "Complete Grooming Kit", description: "Professional grooming tools", 
        price: "1799", category: "accessories", brand: "GroomPro", 
        imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        stock: 30, rating: "4.3", reviewCount: 67, sellerId: "seller3", createdAt: new Date()
      }
    ];

    products.forEach(product => this.products.set(product.id, product as Product));

    // Seed pets
    const pets = [
      {
        id: "1", name: "Golden Retriever", breed: "Golden Retriever", species: "dog",
        age: "3 months", gender: "Male", price: "45000", 
        description: "Friendly and energetic puppy, great with children",
        imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        location: "Mumbai, Maharashtra", sellerId: "seller1", sellerType: "licensed_breeder",
        certifications: ["KCI Registered"], healthGuarantee: true, createdAt: new Date()
      },
      {
        id: "2", name: "Persian Cat", breed: "Persian", species: "cat",
        age: "6 months", gender: "Female", price: "25000",
        description: "Beautiful long-haired cat with gentle temperament",
        imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        location: "Delhi, Delhi", sellerId: "seller2", sellerType: "certified_breeder",
        certifications: ["Health Certificate"], healthGuarantee: true, createdAt: new Date()
      },
      {
        id: "3", name: "Chihuahua", breed: "Chihuahua", species: "dog",
        age: "8 months", gender: "Female", price: "15000",
        description: "Small but spirited companion dog, well socialized and playful",
        imageUrl: "https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        location: "Bangalore, Karnataka", sellerId: "seller3", sellerType: "certified_breeder",
        certifications: ["Health Certificate", "Vaccination Record"], healthGuarantee: true, createdAt: new Date()
      }
    ];

    pets.forEach(pet => this.pets.set(pet.id, pet as Pet));

    // Seed service providers
    const providers = [
      {
        id: "1", userId: "user1", name: "Dr. Rahul Sharma", title: "Veterinarian",
        location: "Bandra, Mumbai", rating: "4.8", reviewCount: 124,
        services: ["Consultation", "Vaccination", "Surgery"], priceRange: "₹500-1200",
        availability: "Available Today", verified: true, createdAt: new Date()
      },
      {
        id: "2", userId: "user2", name: "Priya Mehta", title: "Pet Groomer",
        location: "Koramangala, Bangalore", rating: "4.9", reviewCount: 89,
        services: ["Basic Grooming", "Full Service", "Nail Trimming"], priceRange: "₹800-2500",
        availability: "Next Available: Tomorrow", verified: true, createdAt: new Date()
      },
      {
        id: "3", userId: "user3", name: "Dr. Amit Kumar", title: "Veterinarian",
        location: "CP, New Delhi", rating: "4.7", reviewCount: 156,
        services: ["Emergency Care", "Consultation", "Health Checkup"], priceRange: "₹600-1500",
        availability: "Available Now", verified: true, createdAt: new Date()
      }
    ];

    providers.forEach(provider => this.serviceProviders.set(provider.id, provider as ServiceProvider));

    // Seed shelters
    const shelters = [
      {
        id: "1", name: "Mumbai Animal Rescue", 
        description: "Caring for 120+ rescued animals. Urgent need for medical supplies.",
        location: "Mumbai, Maharashtra",
        imageUrl: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        goalAmount: "100000", raisedAmount: "73500", verified: true,
        govtRegistrationId: "MH/2021/AR/001",
        impactStats: { animalsRescued: 147, treatmentsProvided: 89, adoptions: 34 },
        createdAt: new Date()
      },
      {
        id: "2", name: "Delhi Stray Care Foundation",
        description: "Supporting street animals with feeding and sterilization programs.",
        location: "New Delhi, Delhi",
        imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        goalAmount: "100000", raisedAmount: "45200", verified: true,
        govtRegistrationId: "DL/2020/SC/002",
        impactStats: { animalsRescued: 89, treatmentsProvided: 156, adoptions: 23 },
        createdAt: new Date()
      }
    ];

    shelters.forEach(shelter => this.shelters.set(shelter.id, shelter as Shelter));
  }
}

export const storage = new MemStorage();
