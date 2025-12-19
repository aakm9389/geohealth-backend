import express from "express";
import {
  getPrivateClinics,
  createPrivateClinic,
  updatePrivateClinic,
  deletePrivateClinic
} from "../controllers/privateClinicsController.js";

const router = express.Router();

router.get("/", getPrivateClinics);
router.post("/", createPrivateClinic);
router.put("/:id", updatePrivateClinic);
router.delete("/:id", deletePrivateClinic);

export default router;
