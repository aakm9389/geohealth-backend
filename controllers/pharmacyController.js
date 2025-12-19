// backend/controllers/pharmacyController.js
import { v4 as uuidv4 } from "uuid";

let pharmacies = []; // in-memory

export function getAllPharmacies(req, res) {
  res.json(pharmacies);
}

export function createPharmacy(req, res) {
  const b = req.body || {};
  const pharmacy = {
    _id: uuidv4(),
    name: b.name ?? "",
    logo: b.logo ?? "",
    address: b.address ?? "",
    phone: b.phone ?? "",
    isDuty: b.isDuty ?? false,
    openingHours: b.openingHours ?? {},
    medicines: b.medicines ?? [],
    location: {
      lat: (b.location?.lat ?? b.lat) ?? 0,
      lng: (b.location?.lng ?? b.lng) ?? 0
    }
  };
  pharmacies.push(pharmacy);
  res.status(201).json(pharmacy);
}

export function updatePharmacy(req, res) {
  const id = req.params.id;
  const idx = pharmacies.findIndex(p => p._id === id || p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Pharmacy not found" });
  const b = req.body || {};
  const updated = {
    ...pharmacies[idx],
    name: b.name ?? pharmacies[idx].name,
    logo: b.logo ?? pharmacies[idx].logo,
    address: b.address ?? pharmacies[idx].address,
    phone: b.phone ?? pharmacies[idx].phone,
    isDuty: b.isDuty ?? pharmacies[idx].isDuty,
    openingHours: b.openingHours ?? pharmacies[idx].openingHours,
    medicines: b.medicines ?? pharmacies[idx].medicines,
    location: {
      lat: (b.location?.lat ?? b.lat) ?? pharmacies[idx].location.lat,
      lng: (b.location?.lng ?? b.lng) ?? pharmacies[idx].location.lng
    }
  };
  pharmacies[idx] = updated;
  res.json(updated);
}

export function deletePharmacy(req, res) {
  const id = req.params.id;
  pharmacies = pharmacies.filter(p => p._id !== id && p.id !== id);
  res.status(204).send();
}
