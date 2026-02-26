//frontend/src/components/Login.js
import "../App.css";
import "../styles/Login.css";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        formData
      );

      const { user } = response.data;
      if (!user || !user.id) {
        toast.error("Invalid user data received.");
        return;
      }

      // Save user info in localStorage
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Login successful!");

      // Redirect based on user role
      if (user.role === "student") {
        navigate("/student-dashboard");
      } else if (user.role === "guide") {
        navigate("/guide-dashboard");
      } else if (user.role === "hod") {
        navigate("/hod-dashboard");
      } else {
        toast.error("Unexpected user role.");
      }
    } catch (error) {
      toast.error(error.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login</h2>

        <div className="input-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="login-button">Login</button>
      </form>

      <ToastContainer position="top-right" autoClose={4000} pauseOnHover />
    </div>
  );
};

export default Login;
