// import type { Express } from "express";
// import { createServer, type Server } from "http";
// import { storage } from "./storage";
// import { insertContactMessageSchema } from "@shared/schema";
// import nodemailer from "nodemailer";

// // Create email transporter
// const createEmailTransporter = () => {
//   return nodemailer.createTransporter({
//     service: 'gmail',
//     auth: {
//       user: process.env.EMAIL_USER || 'your-email@gmail.com',
//       pass: process.env.EMAIL_PASS || 'your-app-password'
//     }
//   });
// };

// export async function registerRoutes(app: Express): Promise<Server> {
//   // Contact form submission endpoint
//   app.post("/api/contact", async (req, res) => {
//     try {
//       const validatedData = insertContactMessageSchema.parse(req.body);
      
//       // Store the message
//       const contactMessage = await storage.createContactMessage(validatedData);
      
//       // Send email notification
//       try {
//         const transporter = createEmailTransporter();
        
//         const mailOptions = {
//           from: process.env.EMAIL_USER || 'your-email@gmail.com',
//           to: 'lenahmbae22@gmail.com',
//           subject: `Portfolio Contact: ${validatedData.subject || 'New Message'}`,
//           html: `
//             <h3>New Portfolio Contact Message</h3>
//             <p><strong>From:</strong> ${validatedData.name}</p>
//             <p><strong>Email:</strong> ${validatedData.email}</p>
//             <p><strong>Subject:</strong> ${validatedData.subject || 'N/A'}</p>
//             <p><strong>Message:</strong></p>
//             <p>${validatedData.message.replace(/\n/g, '<br>')}</p>
//           `
//         };
        
//         await transporter.sendMail(mailOptions);
//       } catch (emailError) {
//         console.error('Email sending failed:', emailError);
//         // Continue even if email fails - we still want to store the message
//       }
      
//       res.json({ 
//         success: true, 
//         message: "Thank you for your message! I'll get back to you soon.",
//         id: contactMessage.id 
//       });
//     } catch (error) {
//       console.error('Contact form error:', error);
//       res.status(400).json({ 
//         success: false, 
//         message: "Failed to send message. Please try again." 
//       });
//     }
//   });

//   const httpServer = createServer(app);
//   return httpServer;
// }
