import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

// ===== Path helpers =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import routes
import pharmaciesRouter from "./routes/pharmacies.js";
import clinicsRouter from "./routes/clinics.js";
import medicinesRouter from "./routes/medicines.js";
import privateClinicsRouter from "./routes/privateClinics.js";
import doctorsRouter from "./routes/doctors.js";
import specialtiesRouter from "./routes/specialties.js";
import consultationRoutes from "./routes/consultationRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// ===== Static files (photos) =====
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: process.env.DB_NAME || "geohealth_db",
  })
  .then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => {
    console.error("❌ Erreur MongoDB:", err);
    process.exit(1);
  });

// Routes
app.use("/api/pharmacies", pharmaciesRouter);
app.use("/api/clinics", clinicsRouter);
app.use("/api/medicines", medicinesRouter);
app.use("/api/private-clinics", privateClinicsRouter);
app.use("/api/doctors", doctorsRouter);
app.use("/api/specialties", specialtiesRouter);
app.use("/api/consultations", consultationRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    service: "GeoHealth API",
    time: new Date(),
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
