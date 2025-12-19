import PrivateClinic from "../models/PrivateClinic.js";

export const getPrivateClinics = async (req, res) => {
  try {
    const clinics = await PrivateClinic.find();
    res.json(clinics);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

export const createPrivateClinic = async (req, res) => {
  try {
    const clinic = new PrivateClinic(req.body);
    await clinic.save();
    res.json(clinic);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const updatePrivateClinic = async (req, res) => {
  try {
    const clinic = await PrivateClinic.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(clinic);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

export const deletePrivateClinic = async (req, res) => {
  try {
    await PrivateClinic.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};
