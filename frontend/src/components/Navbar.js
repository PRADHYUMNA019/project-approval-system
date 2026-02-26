//frontend/src/components/Navbar.js
import "../styles/Navbar.css"; 
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/register" className="nav-item">Register</Link>
        <Link to="/login" className="nav-item">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
