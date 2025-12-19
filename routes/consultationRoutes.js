import express from "express";
import Consultation from "../models/Consultation.js";

const router = express.Router();

router.get("/", async (_, res) => {
  const data = await Consultation.find().sort({ createdAt: -1 });
  res.json(data);
});

router.post("/", async (req, res) => {
  const created = await Consultation.create(req.body);
  res.status(201).json(created);
});

router.put("/:id", async (req, res) => {
  const updated = await Consultation.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Consultation.findByIdAndDelete(req.params.id);
  res.sendStatus(204);
});

export default router;
