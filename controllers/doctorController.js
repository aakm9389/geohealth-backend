import Doctor from "../models/Doctor.js";

// ===============================
// GET /api/doctors
// ===============================
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ specialty: 1 });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// POST /api/doctors
// ===============================
export const createDoctor = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      specialty,
      phone,
      address,
      availableHours,
      photo,
    } = req.body;

    if (!specialty || specialty.trim() === "") {
      return res.status(400).json({
        error: "La spécialité est obligatoire (texte lisible)",
      });
    }

    const doctor = new Doctor({
      firstName,
      lastName,
      specialty, // ⬅️ TEXTE
      phone,
      address,
      availableHours,
      photo,
    });

    await doctor.save();
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// PUT /api/doctors/:id
// ===============================
export const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// DELETE /api/doctors/:id
// ===============================
export const deleteDoctor = async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
