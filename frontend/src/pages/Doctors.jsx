

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Doctors() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchName, setSearchName] = useState("");
const [selectedSpecialization, setSelectedSpecialization] = useState("");
const [selectedLocation, setSelectedLocation] = useState("");

    const navigate = useNavigate();
    const filteredDoctors = doctors.filter((doctor) => {
    const matchesName = doctor.name
        .toLowerCase()
        .includes(searchName.toLowerCase());

    const matchesSpecialization =
        selectedSpecialization === "" ||
        doctor.specialization === selectedSpecialization;

    const matchesLocation =
        selectedLocation === "" ||
        doctor.location === selectedLocation;

    return matchesName && matchesSpecialization && matchesLocation;
});

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await axios.get(
                    "https://medibook-yh09.onrender.com/api/doctors)"
                );

                setDoctors(response.data.doctors);
            } catch (err) {
                setError("Unable to load doctors. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    if (loading) return <h2>Loading doctors...</h2>;
    if (error) return <p>{error}</p>;

    return (
        <div className="container">
            <h1>Find Your Doctor</h1>
            <p>Choose the right specialist for your healthcare needs.</p>
            <div className="doctor-filters">
    <input
        type="text"
        placeholder="Search doctor by name..."
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
    />

    <select
        value={selectedSpecialization}
        onChange={(e) => setSelectedSpecialization(e.target.value)}
    >
        <option value="">All Specializations</option>
        {[...new Set(doctors.map((doctor) => doctor.specialization))].map((specialization) => (
            <option key={specialization} value={specialization}>
                {specialization}
            </option>
        ))}
    </select>

    <select
        value={selectedLocation}
        onChange={(e) => setSelectedLocation(e.target.value)}
    >
        <option value="">All Locations</option>
        {[...new Set(doctors.map((doctor) => doctor.location))].map((location) => (
            <option key={location} value={location}>
                {location}
            </option>
        ))}
    </select>
</div>

            <div className="doctors-list">
                {filteredDoctors.map((doctor) => (
                    <div className="doctor-card" key={doctor._id}>
                        <h2>{doctor.name}</h2>
                        <p>{doctor.specialization}</p>
                        <p>{doctor.hospital}</p>
                        <p>{doctor.location}</p>
                        <p>Experience: {doctor.experience} years</p>
                        <p>Consultation Fee: ₹{doctor.fees}</p>

                        <button
                            onClick={() => navigate(`/doctors/${doctor._id}`)}
                        >
                            View Details
                        </button>
                    </div>
                ))}
            </div>

            {filteredDoctors.length === 0 && (
    <p>No doctors match your search. Try different filters.</p>
)}
                <p>No doctors available yet.</p>
            
        </div>
    );
}

export default Doctors;
