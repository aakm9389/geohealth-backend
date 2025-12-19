import Specialty from "../models/Specialty.js";

export const getSpecialties = async (req, res) => {
  try {
    const list = await Specialty.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createSpecialty = async (req, res) => {
  try {
    const specialty = new Specialty(req.body);
    await specialty.save();
    res.status(201).json(specialty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateSpecialty = async (req, res) => {
  try {
    const updated = await Specialty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteSpecialty = async (req, res) => {
  try {
    await Specialty.findByIdAndDelete(req.params.id);
    res.json({ message: "Specialty deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
