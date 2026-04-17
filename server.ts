import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Email Configuration
const createTransporter = () => {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  
  if (!user || !pass) {
    console.warn("SMTP credentials not provided. Email notifications are disabled.");
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_PORT === "465",
    auth: { user, pass },
  });
};

async function sendEmailNotification(subject: string, html: string) {
  const transporter = createTransporter();
  const recipient = process.env.VITE_CONTACT_EMAIL || "jjuukoadinan4@gmail.com";

  if (!transporter) return;

  try {
    await transporter.sendMail({
      from: `"ADITECH System" <${process.env.SMTP_USER}>`,
      to: recipient,
      subject,
      html,
    });
    console.log(`Email notification sent: ${subject}`);
  } catch (error) {
    console.error("Failed to send email notification:", error);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory store for demo (replace with DB for production)
  const messages: any[] = [];
  const orders: any[] = [];

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/contact", async (req, res) => {
    const { name, email, message } = req.body;
    const newMessage = { id: Date.now(), name, email, message, createdAt: new Date() };
    messages.push(newMessage);
    
    // Send email notification
    await sendEmailNotification(
      "New Contact Message - ADITECH",
      `<h2>New Message Received</h2>
       <p><strong>Name:</strong> ${name}</p>
       <p><strong>Email:</strong> ${email}</p>
       <p><strong>Message:</strong></p>
       <p>${message}</p>`
    );

    res.status(201).json({ success: true, message: "Message received" });
  });

  app.post("/api/orders", async (req, res) => {
    const { service, clientName, clientEmail, details } = req.body;
    const newOrder = { id: Date.now(), service, clientName, clientEmail, details, status: 'pending', createdAt: new Date() };
    orders.push(newOrder);
    
    // Send email notification
    await sendEmailNotification(
      "New Service Order - ADITECH",
      `<h2>New Service Request</h2>
       <p><strong>Service:</strong> ${service}</p>
       <p><strong>Client:</strong> ${clientName}</p>
       <p><strong>Email:</strong> ${clientEmail}</p>
       <p><strong>Details:</strong></p>
       <p>${details || 'No details provided.'}</p>`
    );

    res.status(201).json({ success: true, orderId: newOrder.id });
  });

  app.get("/api/admin/data", (req, res) => {
    // Basic protection (for demo purposes)
    res.json({ messages, orders });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
