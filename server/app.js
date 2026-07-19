import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authRoutes.js";
import websiteRoutes from "./routes/websiteRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();
console.log("CLIENT_URL =", process.env.CLIENT_URL);

const app = express();

// Middlewares

// Parse JSON
app.use(express.json());

// Parse Form Data
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Health Check

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Website Defacement Monitor Backend is Running 🚀",
  });
});

// API Routes

app.use("/api/auth", authRoutes);

app.use("/api/websites", websiteRoutes);

app.use("/api/dashboard", dashboardRoutes);

// 404 Handler

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});
 
// Global Error Handler

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;