import mongoose from "mongoose";

const PrivateClinicSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  phone: String,
  neighborhood: String,
  photo: String, // ✅ AJOUT
  location: {
    lat: Number,
    lng: Number
  },
  doctors: { type: Array, default: [] }
}, { timestamps: true });

export default mongoose.model("PrivateClinic", PrivateClinicSchema);
