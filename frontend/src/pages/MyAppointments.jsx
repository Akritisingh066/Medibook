
import { useEffect, useState } from "react";
import axios from "axios";

function MyAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const token = localStorage.getItem("token");

    const fetchAppointments = async () => {
        try {
            const response = await axios.get(
                "https://medibook-yh09.onrender.com/api/appointments/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAppointments(response.data.appointments || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load appointments."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const cancelAppointment = async (id) => {
        try {
            await axios.put(
                `https://medibook-yh09.onrender.com/api/appointments/${id}/cancel`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            fetchAppointments();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to cancel appointment."
            );
        }
    };

    if (loading) return <h2>Loading appointments...</h2>;

    return (
        <div className="container">
            <h1>My Appointments</h1>

            {error && <p>{error}</p>}

            {appointments.length === 0 ? (
                <p>You have no appointments yet.</p>
            ) : (
                appointments.map((appointment) => (
                    <div className="doctor-card" key={appointment._id}>
                        <h2>{appointment.doctor?.name}</h2>
                        <p>
                            Specialization: {appointment.doctor?.specialization}
                        </p>
                        <p>Date: {appointment.date?.slice(0, 10)}</p>
                        <p>Time: {appointment.time}</p>
                        <p>Status: {appointment.status}</p>

                        {appointment.status === "booked" && (
                            <button
                                onClick={() =>
                                    cancelAppointment(appointment._id)
                                }
                            >
                                Cancel Appointment
                            </button>
                        )}
                    </div>
                ))
            )}
        </div>
    );
}

export default MyAppointments;
