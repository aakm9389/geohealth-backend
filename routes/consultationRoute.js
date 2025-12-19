// backend/routes/consultationRoute.js
import express from "express";
import {
  getConsultations,
  createConsultation,
  updateConsultation,
  deleteConsultation
} from "../controllers/consultationController.js";

const router = express.Router();

router.get("/", getConsultations);
router.post("/", createConsultation);
router.put("/:id", updateConsultation);
router.delete("/:id", deleteConsultation);

export default router;
