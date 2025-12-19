// backend/routes/pharmacies.js
import express from "express";
import * as pharmacyController from "../controllers/pharmacyController.js";
const router = express.Router();

router.get("/", pharmacyController.getAllPharmacies);
router.post("/", pharmacyController.createPharmacy);
router.put("/:id", pharmacyController.updatePharmacy);
router.delete("/:id", pharmacyController.deletePharmacy);

export default router;
