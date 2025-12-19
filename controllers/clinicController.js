// backend/controllers/clinicController.js
import { v4 as uuidv4 } from "uuid";

let clinics = []; // in-memory

export function getAllClinics(req, res) {
  res.json(clinics);
}

export function createClinic(req, res) {
  const body = req.body || {};
  const clinic = {
    _id: uuidv4(),
    name: body.name || "",
    address: body.address || "",
    phone: body.phone || "",
    neighborhood: body.neighborhood || "",
    location: {
      lat: (body.location?.lat ?? body.lat) ?? 0,
      lng: (body.location?.lng ?? body.lng) ?? 0
    },
    doctors: body.doctors ?? []
  };
  clinics.push(clinic);
  res.status(201).json(clinic);
}

export function updateClinic(req, res) {
  const id = req.params.id;
  const idx = clinics.findIndex(c => c._id === id || c.id === id);
  if (idx === -1) return res.status(404).json({ message: "Clinic not found" });
  const body = req.body || {};
  const updated = {
    ...clinics[idx],
    name: body.name ?? clinics[idx].name,
    address: body.address ?? clinics[idx].address,
    phone: body.phone ?? clinics[idx].phone,
    neighborhood: body.neighborhood ?? clinics[idx].neighborhood,
    location: {
      lat: (body.location?.lat ?? body.lat) ?? clinics[idx].location.lat,
      lng: (body.location?.lng ?? body.lng) ?? clinics[idx].location.lng
    },
    doctors: body.doctors ?? clinics[idx].doctors
  };
  clinics[idx] = updated;
  res.json(updated);
}

export function deleteClinic(req, res) {
  const id = req.params.id;
  clinics = clinics.filter(c => c._id !== id && c.id !== id);
  res.status(204).send();
}
