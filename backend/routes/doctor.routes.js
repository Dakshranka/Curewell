const express = require("express");
const {
  getAllDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  assignDoctorSpecialization
} = require("../controllers/doctor.controller");

const router = express.Router();

router.get("/", getAllDoctors);
router.post("/", createDoctor);
router.post("/:id/specializations", assignDoctorSpecialization);
router.put("/:id", updateDoctor);
router.delete("/:id", deleteDoctor);

module.exports = router;
