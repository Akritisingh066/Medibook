
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">YOUR HEALTH, OUR PRIORITY</p>

          <h1>
            Find the Right Doctor.
            <span> Book Your Appointment.</span>
          </h1>

          <p className="hero-description">
            Connect with experienced doctors and book your
            appointments easily with MediBook.
          </p>

          <Link to="/doctors" className="hero-button">
            Find a Doctor
          </Link>
        </div>

        <div className="hero-card">
          <div className="hero-icon">✚</div>
          <h2>Healthcare Made Simple</h2>
          <p>Find doctors. Choose a time. Book with confidence.</p>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose MediBook?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Find Doctors</h3>
            <p>Explore doctors across different specializations.</p>
          </div>

          <div className="feature-card">
            <h3>Easy Booking</h3>
            <p>Book appointments in just a few simple steps.</p>
          </div>

          <div className="feature-card">
            <h3>Manage Appointments</h3>
            <p>View your appointments and manage cancellations.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
