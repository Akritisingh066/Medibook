
const express = require("express");
const router = express.Router();

const {
    bookAppointment,
    getMyAppointments,
    cancelAppointment
} = require("../controllers/appointmentController");

const { protect } = require("../middleware/authMiddleware");

// Book an appointment
router.post("/", protect, bookAppointment);

// Get logged-in patient's appointments
router.get("/my", protect, getMyAppointments);

// Cancel an appointment
router.put("/:id/cancel", protect, cancelAppointment);

module.exports = router;
