const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        specialization: {
            type: String,
            required: true
        },
        hospital: {
            type: String,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        experience: {
            type: Number,
            required: true
        },
        fees: {
            type: Number,
            required: true
        },
        about: {
            type: String
        },
        image: {
            type: String
        },
        availability: [
            {
                date: {
                    type: Date,
                    required: true
                },
                slots: {
                    type: [String],
                    default: []
                }
            }
        ]
    },
    { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);