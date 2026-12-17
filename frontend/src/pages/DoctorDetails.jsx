
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function DoctorDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [doctor, setDoctor] = useState(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const response = await axios.get(
                    `https://medibook-yh09.onrender.com/api/doctors/${id}`
                );
                setDoctor(response.data.doctor);
            } catch (error) {
                setMessage("Unable to load doctor details.");
            } finally {
                setLoading(false);
            }
        };

        fetchDoctor();
    }, [id]);

    const handleBooking = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        if (!selectedDate || !selectedTime) {
            setMessage("Please select a date and time.");
            return;
        }

        try {
            const response = await axios.post(
                "https://medibook-yh09.onrender.com/api/appointments",
                {
                    doctorId: doctor._id,
                    date: selectedDate,
                    time: selectedTime
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message);
            setSelectedTime("");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Booking failed."
            );
        }
    };

    if (loading) return <h2>Loading doctor details...</h2>;
    if (!doctor) return <p>{message || "Doctor not found."}</p>;

    const availableDates = doctor.availability || [];

    const selectedAvailability = availableDates.find(
        item => item.date.slice(0, 10) === selectedDate
    );

    return (
        <div className="container">
            <h1>{doctor.name}</h1>
            <h3>{doctor.specialization}</h3>

            <p>Hospital: {doctor.hospital}</p>
            <p>Location: {doctor.location}</p>
            <p>Experience: {doctor.experience} years</p>
            <p>Consultation Fee: ₹{doctor.fees}</p>
            <p>{doctor.about}</p>

            <h2>Book an Appointment</h2>

            <label>Select Date</label>
            <select
                value={selectedDate}
                onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedTime("");
                }}
            >
                <option value="">Choose a date</option>
                {availableDates.map(item => (
                    <option
                        key={item._id || item.date}
                        value={item.date.slice(0, 10)}
                    >
                        {item.date.slice(0, 10)}
                    </option>
                ))}
            </select>

            <label>Select Time</label>
            <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                disabled={!selectedAvailability}
            >
                <option value="">Choose a time</option>
                {selectedAvailability?.slots.map(slot => (
                    <option key={slot} value={slot}>
                        {slot}
                    </option>
                ))}
            </select>

            <button onClick={handleBooking}>
                Book Appointment
            </button>

            {message && <p>{message}</p>}
        </div>
    );
}

export default DoctorDetails;
