// backend/routes/clinics.js
import express from "express";
import * as clinicController from "../controllers/clinicController.js";
const router = express.Router();

router.get("/", clinicController.getAllClinics);
router.post("/", clinicController.createClinic);
router.put("/:id", clinicController.updateClinic);
router.delete("/:id", clinicController.deleteClinic);

export default router;
