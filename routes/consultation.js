const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/consultationController");

router.get("/", ctrl.getConsultations);
router.post("/", ctrl.createConsultation);
router.put("/:id", ctrl.updateConsultation);
router.delete("/:id", ctrl.deleteConsultation);

module.exports = router;
