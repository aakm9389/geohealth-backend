import mongoose from "mongoose";

const SpecialtySchema = new mongoose.Schema({
  name: { type: String, required: true },
});

export default mongoose.model("Specialty", SpecialtySchema);
