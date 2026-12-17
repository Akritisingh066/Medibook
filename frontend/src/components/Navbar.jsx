
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        MediBook
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/doctors">Find Doctors</Link>
         <Link to="/my-appointments">My Appointments</Link>
        <Link to="/login">Login</Link>
        <Link to="/register" className="nav-button">
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
