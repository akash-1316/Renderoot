
import "dotenv/config";

import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import connectDB from "./config/db.js";

import contactRoutes from "./routes/contactRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

import { initializeAdmin } from "./controllers/adminController.js";

const app = express();

const PORT = process.env.PORT || 5000;

const requiredEnv = [
  "MONGO_URI",
  "JWT_SECRET",
  "ADMIN_EMAIL",
  "ADMIN_PASSWORD",
  "CLIENT_URL",
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing environment variable: ${key}`);
  }
}

if (process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters.");
}

// Security middleware
app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL.split(",").map((url) =>
      url.trim()
    ),
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10kb" }));

// Rate limits
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions. Please try again later.",
  },
});

const applicationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many applications. Please try again later.",
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Renderoot API is running.",
  });
});

// API routes
app.use("/api/contact", contactLimiter, contactRoutes);

app.use("/api/applications", applicationLimiter, applicationRoutes);

app.use("/api/admin/login", loginLimiter);

app.use("/api/admin", adminRoutes);

// Unknown route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error(error);

  res.status(error.status || 500).json({
    success: false,
    message: "An unexpected server error occurred.",
  });
});

// Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    await initializeAdmin();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Renderoot API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
