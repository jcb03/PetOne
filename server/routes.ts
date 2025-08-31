import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertProductSchema, insertPetSchema, insertBookingSchema, insertDonationSchema, insertPetInquirySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
  // Products
  app.get("/api/products", async (req, res) => {
    try {
      const { category, search } = req.query;
      const products = await storage.getProducts({
        category: category as string,
        search: search as string
      });
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // Pets
  app.get("/api/pets", async (req, res) => {
    try {
      const { species, location, search } = req.query;
      const pets = await storage.getPets({
        species: species as string,
        location: location as string,
        search: search as string
      });
      res.json(pets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pets" });
    }
  });

  app.get("/api/pets/:id", async (req, res) => {
    try {
      const pet = await storage.getPet(req.params.id);
      if (!pet) {
        return res.status(404).json({ message: "Pet not found" });
      }
      res.json(pet);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch pet" });
    }
  });

  // Pet inquiries
  app.post("/api/pets/:id/inquiries", async (req, res) => {
    try {
      const petId = req.params.id;
      const validatedData = insertPetInquirySchema.parse({
        ...req.body,
        petId
      });
      
      const inquiry = await storage.createPetInquiry(validatedData);
      res.status(201).json(inquiry);
    } catch (error) {
      res.status(400).json({ message: "Invalid inquiry data" });
    }
  });

  // Service Providers
  app.get("/api/service-providers", async (req, res) => {
    try {
      const { location, serviceType } = req.query;
      const providers = await storage.getServiceProviders({
        location: location as string,
        serviceType: serviceType as string
      });
      res.json(providers);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch service providers" });
    }
  });

  app.get("/api/service-providers/:id", async (req, res) => {
    try {
      const provider = await storage.getServiceProvider(req.params.id);
      if (!provider) {
        return res.status(404).json({ message: "Service provider not found" });
      }
      res.json(provider);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch service provider" });
    }
  });

  // Bookings
  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      res.status(201).json(booking);
    } catch (error) {
      res.status(400).json({ message: "Invalid booking data" });
    }
  });

  // Shelters
  app.get("/api/shelters", async (req, res) => {
    try {
      const shelters = await storage.getShelters();
      res.json(shelters);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch shelters" });
    }
  });

  app.get("/api/shelters/:id", async (req, res) => {
    try {
      const shelter = await storage.getShelter(req.params.id);
      if (!shelter) {
        return res.status(404).json({ message: "Shelter not found" });
      }
      res.json(shelter);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch shelter" });
    }
  });

  // Donations
  app.post("/api/donations", async (req, res) => {
    try {
      const validatedData = insertDonationSchema.parse(req.body);
      const donation = await storage.createDonation(validatedData);
      
      // Update shelter raised amount
      await storage.updateShelterFunds(validatedData.shelterId, parseFloat(validatedData.amount));
      
      res.status(201).json(donation);
    } catch (error) {
      res.status(400).json({ message: "Invalid donation data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
