import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";
import websiteRoutes from "./routes/websiteRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Website Defacement Monitor API is Running...");
});
app.get("/api/profile", authMiddleware, (req, res) => {

    res.json({
        success: true,
        message: "Protected Route",
        user: req.user
    });

});
app.use("/api/auth", authRoutes);
app.use("/api/websites", websiteRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;