import Medicine from "../models/Medicine.js";

// GET all medicines
export const getMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET one medicine
export const getMedicineById = async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    res.json(medicine);
  } catch (err) {
    res.status(404).json({ error: "Medicine not found" });
  }
};

// CREATE new medicine
export const createMedicine = async (req, res) => {
  try {
    const newMedicine = await Medicine.create(req.body);
    res.status(201).json(newMedicine);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE medicine
export const updateMedicine = async (req, res) => {
  try {
    const updated = await Medicine.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE medicine
export const deleteMedicine = async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(404).json({ error: "Medicine not found" });
  }
};
