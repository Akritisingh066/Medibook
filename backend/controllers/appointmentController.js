
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Booking an appointment
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, time } = req.body;

        if (!doctorId || !date || !time) {
            return res.status(400).json({
                success: false,
                message: "Doctor, date and time are required"
            });
        }

        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        const appointmentDate = new Date(date);

        if (Number.isNaN(appointmentDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment date"
            });
        }

        
        appointmentDate.setUTCHours(0, 0, 0, 0);

        
        const availability = doctor.availability.find(item => {
            const availableDate = new Date(item.date);
            availableDate.setUTCHours(0, 0, 0, 0);

            return availableDate.getTime() === appointmentDate.getTime();
        });

        if (!availability || !availability.slots.includes(time)) {
            return res.status(400).json({
                success: false,
                message: "This time slot is not available"
            });
        }

        
        const existingAppointment = await Appointment.findOne({
            doctor: doctorId,
            date: appointmentDate,
            time,
            status: "booked"
        });

        if (existingAppointment) {
            return res.status(409).json({
                success: false,
                message: "This time slot is already booked"
            });
        }

        const appointment = await Appointment.create({
            patient: req.user._id,
            doctor: doctorId,
            date: appointmentDate,
            time
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This time slot is already booked"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            patient: req.user._id
        })
        .populate("doctor", "name specialization hospital location fees")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOne({
            _id: req.params.id,
            patient: req.user._id
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (appointment.status !== "booked") {
            return res.status(400).json({
                success: false,
                message: "Only booked appointments can be cancelled"
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    bookAppointment,
    getMyAppointments,
    cancelAppointment
};
