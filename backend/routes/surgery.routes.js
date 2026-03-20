const express = require("express");
const {
  createSurgery,
  getTodaysSurgeries,
  updateSurgeryTiming,
  deleteSurgery
} = require("../controllers/surgery.controller");

const router = express.Router();

router.post("/", createSurgery);
router.get("/today", getTodaysSurgeries);
router.put("/:id", updateSurgeryTiming);
router.delete("/:id", deleteSurgery);

module.exports = router;
