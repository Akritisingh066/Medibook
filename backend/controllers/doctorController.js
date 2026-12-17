
const Doctor = require("../models/Doctor");

// Get all doctors
const getDoctors = async (req, res) => {
    try {
        const { specialization, location, hospital } = req.query;

        const filter = {};

        if (specialization) {
            filter.specialization = {
                $regex: specialization,
                $options: "i"
            };
        }

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        if (hospital) {
            filter.hospital = {
                $regex: hospital,
                $options: "i"
            };
        }

        const doctors = await Doctor.find(filter);

        res.status(200).json({
            success: true,
            count: doctors.length,
            doctors
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({
                message: "Doctor not found"
            });
        }

        res.status(200).json({
            success: true,
            doctor
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const createDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.create(req.body);

        res.status(201).json({
            success: true,
            message: "Doctor added successfully",
            doctor
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getDoctors,
    getDoctorById,
    createDoctor
};
