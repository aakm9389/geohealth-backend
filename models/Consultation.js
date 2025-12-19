import mongoose from "mongoose";

const ConsultationSchema = new mongoose.Schema({
  patientName: { type: String, required: true }, // ✅ AJOUT
  doctorId: { type: String, required: true },
  doctorName: { type: String, required: true },
  clinicId: { type: String, required: true },
  clinicName: { type: String, required: true },
  specialtyId: { type: String, required: true },
  specialtyName: { type: String, required: true },
  date: { type: Date, required: true },
  notes: { type: String, default: "" },
}, { timestamps: true });

export default mongoose.model("Consultation", ConsultationSchema);
