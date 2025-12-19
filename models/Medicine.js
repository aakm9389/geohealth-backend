// backend/models/Medicine.js
import mongoose from "mongoose";

const MedicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true }
});

export default mongoose.model("Medicine", MedicineSchema);
