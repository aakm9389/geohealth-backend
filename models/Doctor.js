import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  specialty: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  availableHours: { type: String, required: true },

  // ✅ NOUVEAU
  photo: { type: String, default: "" },
});

export default mongoose.model("Doctor", DoctorSchema);
