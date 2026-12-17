const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

// استدعاء ملفات المسارات (Routes) والمودلز
const authRoutes = require("./routes/authRoutes");
const deviceRoutes = require("./routes/deviceRoutes");
const scanRoutes = require("./routes/scanRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// الاتصال بقاعدة بيانات MongoDB
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/techfix_db";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection error:", err);
  });

// Routes الرئيسية
app.use("/api/auth", authRoutes);
app.use("/api/devices", deviceRoutes);
app.use("/api/scan", scanRoutes);

// مسار افتراضي لاختبار السيرفر
app.get("/", (req, res) => {
  res.send("TechFix Pro Backend is running smoothly...");
});
