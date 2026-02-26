// frontend/src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Registration from "./components/Registration";
import Login from "./components/Login";
import StudentDashboard from "./components/StudentDashboard";
import GuideDashboard from "./components/GuideDashboard";
import HodDashboard from "./components/HodDashboard";
import "./App.css"; // Ensure this file is in src/ and not overridden

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  const showWelcome = location.pathname === "/";

  return (
    <div className="app-container">
      {/* Navbar for navigation */}
      <Navbar />

      {/* Welcome section for Home Page with buttons */}
      {showWelcome && (
        <section className="welcome-section">
          <h2>Welcome to the Project Approval System</h2>
          <p>
            This system allows students to submit their projects, guides to review them,
            and the HOD to provide the final approval.
          </p>
          <p><strong>New user?</strong> Register to get started.</p>
          <p><strong>Existing user?</strong> Log in to continue.</p>

          {/* Register & Login Buttons with Link */}
          <div className="home-buttons">
            <Link to="/register" className="btn">
              <span role="img" aria-label="new user">🔹</span> New User → Register
            </Link>
            <Link to="/login" className="btn">
              <span role="img" aria-label="existing user">🔹</span> Existing User → Login
            </Link>
          </div>
        </section>
      )}

      {/* Routes for different pages */}
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/guide-dashboard" element={<GuideDashboard />} />
          <Route path="/hod-dashboard" element={<HodDashboard />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
