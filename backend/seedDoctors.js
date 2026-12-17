
const mongoose = require("mongoose");
require("dotenv").config();

const Doctor = require("./models/Doctor");

const doctors = [
  {
    name: "Dr. Arjun Mehta",
    specialization: "Cardiologist",
    hospital: "Max Super Speciality Hospital",
    location: "Mumbai",
    experience: 12,
    fees: 1000,
    about: "Experienced heart specialist.",
    image: "doctor11.jpg",
    availability: [{ date: new Date("2027-01-10"), slots: ["10:00 AM", "11:00 AM", "12:00 PM"] }]
  },
  {
    name: "Dr. Kavita Rao",
    specialization: "Dermatologist",
    hospital: "Apollo Hospital",
    location: "Pune",
    experience: 9,
    fees: 800,
    about: "Skin and hair specialist.",
    image: "doctor12.jpg",
    availability: [{ date: new Date("2027-01-11"), slots: ["10:00 AM", "11:00 AM", "02:00 PM"] }]
  },
  {
    name: "Dr. Rohan Kapoor",
    specialization: "Neurologist",
    hospital: "Fortis Hospital",
    location: "Bengaluru",
    experience: 14,
    fees: 1200,
    about: "Specialist in neurological disorders.",
    image: "doctor13.jpg",
    availability: [{ date: new Date("2027-01-12"), slots: ["09:00 AM", "11:00 AM", "01:00 PM"] }]
  },
  {
    name: "Dr. Meenal Sharma",
    specialization: "Pediatrician",
    hospital: "Manipal Hospital",
    location: "Hyderabad",
    experience: 8,
    fees: 700,
    about: "Child healthcare specialist.",
    image: "doctor14.jpg",
    availability: [{ date: new Date("2027-01-13"), slots: ["10:00 AM", "12:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Ananya Verma",
    specialization: "Gynecologist",
    hospital: "Motherhood Hospital",
    location: "Chennai",
    experience: 11,
    fees: 900,
    about: "Women's health specialist.",
    image: "doctor15.jpg",
    availability: [{ date: new Date("2027-01-14"), slots: ["09:00 AM", "11:00 AM", "01:00 PM"] }]
  },
  {
    name: "Dr. Kunal Malhotra",
    specialization: "Orthopedic",
    hospital: "Medanta Hospital",
    location: "Gurugram",
    experience: 15,
    fees: 1100,
    about: "Bone and joint specialist.",
    image: "doctor16.jpg",
    availability: [{ date: new Date("2027-01-15"), slots: ["10:00 AM", "12:00 PM", "02:00 PM"] }]
  },
  {
    name: "Dr. Sneha Iyer",
    specialization: "Dentist",
    hospital: "Dental Care Centre",
    location: "Kolkata",
    experience: 7,
    fees: 500,
    about: "Dental care specialist.",
    image: "doctor17.jpg",
    availability: [{ date: new Date("2027-01-16"), slots: ["10:00 AM", "11:00 AM", "04:00 PM"] }]
  },
  {
    name: "Dr. Vikram Joshi",
    specialization: "Ophthalmologist",
    hospital: "Eye Care Hospital",
    location: "Jaipur",
    experience: 10,
    fees: 750,
    about: "Eye care specialist.",
    image: "doctor18.jpg",
    availability: [{ date: new Date("2027-01-17"), slots: ["09:00 AM", "12:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Pooja Nair",
    specialization: "ENT Specialist",
    hospital: "City Medical Centre",
    location: "Lucknow",
    experience: 8,
    fees: 650,
    about: "Ear, nose and throat specialist.",
    image: "doctor19.jpg",
    availability: [{ date: new Date("2027-01-18"), slots: ["10:00 AM", "01:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Aditya Singh",
    specialization: "General Physician",
    hospital: "Apollo Clinic",
    location: "Ranchi",
    experience: 9,
    fees: 500,
    about: "General health consultant.",
    image: "doctor20.jpg",
    availability: [{ date: new Date("2027-01-19"), slots: ["09:00 AM", "11:00 AM", "02:00 PM"] }]
  },
  {
    name: "Dr. Nisha Gupta",
    specialization: "Psychiatrist",
    hospital: "Mind Care Hospital",
    location: "Delhi",
    experience: 10,
    fees: 900,
    about: "Mental wellness specialist.",
    image: "doctor21.jpg",
    availability: [{ date: new Date("2027-01-20"), slots: ["10:00 AM", "12:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Saurabh Jain",
    specialization: "Gastroenterologist",
    hospital: "Yatharth Hospital",
    location: "Noida",
    experience: 13,
    fees: 1000,
    about: "Digestive health specialist.",
    image: "doctor22.jpg",
    availability: [{ date: new Date("2027-01-21"), slots: ["09:00 AM", "11:00 AM", "01:00 PM"] }]
  },
  {
    name: "Dr. Ritu Agarwal",
    specialization: "Cardiologist",
    hospital: "Fortis Hospital",
    location: "Ghaziabad",
    experience: 11,
    fees: 850,
    about: "Heart health consultant.",
    image: "doctor23.jpg",
    availability: [{ date: new Date("2027-01-22"), slots: ["10:00 AM", "12:00 PM", "02:00 PM"] }]
  },
  {
    name: "Dr. Manish Bhatia",
    specialization: "Dermatologist",
    hospital: "Skin Wellness Clinic",
    location: "Greater Noida",
    experience: 8,
    fees: 700,
    about: "Skin specialist.",
    image: "doctor24.jpg",
    availability: [{ date: new Date("2027-01-23"), slots: ["09:00 AM", "11:00 AM", "03:00 PM"] }]
  },
  {
    name: "Dr. Ayesha Khan",
    specialization: "Pediatrician",
    hospital: "Rainbow Children's Hospital",
    location: "Mumbai",
    experience: 9,
    fees: 800,
    about: "Child health specialist.",
    image: "doctor25.jpg",
    availability: [{ date: new Date("2027-01-24"), slots: ["10:00 AM", "12:00 PM", "04:00 PM"] }]
  },
  {
    name: "Dr. Rohit Das",
    specialization: "Gynecologist",
    hospital: "Apollo Hospital",
    location: "Pune",
    experience: 12,
    fees: 950,
    about: "Women's healthcare specialist.",
    image: "doctor26.jpg",
    availability: [{ date: new Date("2027-01-25"), slots: ["09:00 AM", "11:00 AM", "01:00 PM"] }]
  },
  {
    name: "Dr. Swati Menon",
    specialization: "Orthopedic",
    hospital: "Manipal Hospital",
    location: "Bengaluru",
    experience: 10,
    fees: 900,
    about: "Orthopedic care specialist.",
    image: "doctor27.jpg",
    availability: [{ date: new Date("2027-01-26"), slots: ["10:00 AM", "01:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Deepak Sinha",
    specialization: "Dentist",
    hospital: "Smile Dental Clinic",
    location: "Hyderabad",
    experience: 7,
    fees: 550,
    about: "Dental treatment specialist.",
    image: "doctor28.jpg",
    availability: [{ date: new Date("2027-01-27"), slots: ["09:00 AM", "12:00 PM", "04:00 PM"] }]
  },
  {
    name: "Dr. Priyanka Bose",
    specialization: "Neurologist",
    hospital: "AMRI Hospital",
    location: "Kolkata",
    experience: 13,
    fees: 1100,
    about: "Neurology consultant.",
    image: "doctor29.jpg",
    availability: [{ date: new Date("2027-01-28"), slots: ["10:00 AM", "12:00 PM", "02:00 PM"] }]
  },
  {
    name: "Dr. Akash Sharma",
    specialization: "General Physician",
    hospital: "SMS Hospital",
    location: "Jaipur",
    experience: 6,
    fees: 450,
    about: "General medicine specialist.",
    image: "doctor30.jpg",
    availability: [{ date: new Date("2027-01-29"), slots: ["09:00 AM", "11:00 AM", "03:00 PM"] }]
  },
  {
    name: "Dr. Neha Mishra",
    specialization: "Cardiologist",
    hospital: "Max Hospital",
    location: "Lucknow",
    experience: 12,
    fees: 1000,
    about: "Cardiology specialist.",
    image: "doctor31.jpg",
    availability: [{ date: new Date("2027-01-30"), slots: ["10:00 AM", "12:00 PM", "02:00 PM"] }]
  },
  {
    name: "Dr. Varun Reddy",
    specialization: "Dermatologist",
    hospital: "Care Hospital",
    location: "Hyderabad",
    experience: 9,
    fees: 750,
    about: "Dermatology consultant.",
    image: "doctor32.jpg",
    availability: [{ date: new Date("2027-01-31"), slots: ["09:00 AM", "11:00 AM", "04:00 PM"] }]
  },
  {
    name: "Dr. Ishita Roy",
    specialization: "Pediatrician",
    hospital: "Apollo Children's Hospital",
    location: "Chennai",
    experience: 8,
    fees: 700,
    about: "Pediatric healthcare specialist.",
    image: "doctor33.jpg",
    availability: [{ date: new Date("2027-02-01"), slots: ["10:00 AM", "01:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Mohit Arora",
    specialization: "Gynecologist",
    hospital: "Cloudnine Hospital",
    location: "Delhi",
    experience: 14,
    fees: 1100,
    about: "Women's health consultant.",
    image: "doctor34.jpg",
    availability: [{ date: new Date("2027-02-02"), slots: ["09:00 AM", "11:00 AM", "02:00 PM"] }]
  },
  {
    name: "Dr. Tanvi Kulkarni",
    specialization: "Orthopedic",
    hospital: "Ruby Hall Clinic",
    location: "Pune",
    experience: 9,
    fees: 850,
    about: "Bone and joint care specialist.",
    image: "doctor35.jpg",
    availability: [{ date: new Date("2027-02-03"), slots: ["10:00 AM", "12:00 PM", "04:00 PM"] }]
  },
  {
    name: "Dr. Sameer Khan",
    specialization: "Dentist",
    hospital: "Dental Solutions",
    location: "Gurugram",
    experience: 8,
    fees: 600,
    about: "Dental care consultant.",
    image: "doctor36.jpg",
    availability: [{ date: new Date("2027-02-04"), slots: ["09:00 AM", "12:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Komal Thakur",
    specialization: "Ophthalmologist",
    hospital: "Eye Foundation",
    location: "Chennai",
    experience: 11,
    fees: 800,
    about: "Eye health specialist.",
    image: "doctor37.jpg",
    availability: [{ date: new Date("2027-02-05"), slots: ["10:00 AM", "01:00 PM", "03:00 PM"] }]
  },
  {
    name: "Dr. Nitin Verma",
    specialization: "ENT Specialist",
    hospital: "Medanta Hospital",
    location: "Greater Noida",
    experience: 10,
    fees: 750,
    about: "ENT care consultant.",
    image: "doctor38.jpg",
    availability: [{ date: new Date("2027-02-06"), slots: ["09:00 AM", "11:00 AM", "02:00 PM"] }]
  },
  {
    name: "Dr. Shreya Paul",
    specialization: "Psychiatrist",
    hospital: "Mind Wellness Centre",
    location: "Ranchi",
    experience: 7,
    fees: 650,
    about: "Mental health specialist.",
    image: "doctor39.jpg",
    availability: [{ date: new Date("2027-02-07"), slots: ["10:00 AM", "12:00 PM", "04:00 PM"] }]
  },
  {
    name: "Dr. Abhishek Rao",
    specialization: "General Physician",
    hospital: "Fortis Hospital",
    location: "Mumbai",
    experience: 12,
    fees: 850,
    about: "General healthcare consultant.",
    image: "doctor40.jpg",
    availability: [{ date: new Date("2027-02-08"), slots: ["09:00 AM", "11:00 AM", "03:00 PM"] }]
  }
];

async function seedDoctors() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingNames = new Set(
      (await Doctor.find({}, "name")).map((doctor) => doctor.name.trim().toLowerCase())
    );

    const newDoctors = doctors.filter(
      (doctor) => !existingNames.has(doctor.name.trim().toLowerCase())
    );

    if (newDoctors.length === 0) {
      console.log("All 30 sample doctors are already present.");
      return;
    }

    await Doctor.insertMany(newDoctors);

    console.log(`${newDoctors.length} doctors added successfully!`);
    console.log("Skipped existing doctor names to avoid duplicates.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedDoctors();
