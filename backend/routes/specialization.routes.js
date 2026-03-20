const express = require("express");
const {
  getAllSpecializations,
  getDoctorsBySpecialization
} = require("../controllers/specialization.controller");

const router = express.Router();

router.get("/", getAllSpecializations);
router.get("/:code/doctors", getDoctorsBySpecialization);

module.exports = router;
