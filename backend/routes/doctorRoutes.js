
const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const {
    getDoctors,
    getDoctorById,
    createDoctor
} = require("../controllers/doctorController");

// Get all doctors
router.get("/", getDoctors);

// Get doctor by ID
router.get("/:id", getDoctorById);
router.post("/", protect, authorize("admin"), createDoctor);

module.exports = router;
