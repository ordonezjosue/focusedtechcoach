import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendBookingNotificationGmail, sendCustomerConfirmationGmail } from "./lib/gmailService";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Appointment booking endpoint
  app.post("/api/booking", async (req, res) => {
    try {
      const bookingData = req.body;
      
      // Validate required fields
      if (!bookingData.name || !bookingData.email || !bookingData.serviceType) {
        return res.status(400).json({ 
          error: "Missing required fields: name, email, and serviceType are required" 
        });
      }

      // Send notification to business email using Gmail API
      const businessNotificationSent = await sendBookingNotificationGmail(bookingData);
      
      // Send confirmation to customer using Gmail API
      const customerConfirmationSent = await sendCustomerConfirmationGmail(bookingData);

      if (businessNotificationSent && customerConfirmationSent) {
        res.json({ 
          success: true, 
          message: "Booking request submitted successfully. We'll contact you within 24 hours." 
        });
      } else {
        // Partial success - at least try to let them know
        res.status(500).json({ 
          error: "There was an issue sending your booking request. Please call (603) 555-0123 directly." 
        });
      }
    } catch (error) {
      console.error("Booking endpoint error:", error);
      res.status(500).json({ 
        error: "Server error. Please try again or call (603) 555-0123 directly." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
