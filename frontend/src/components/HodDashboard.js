import "../styles/HodDashboard.css";
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const HODDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socket = useRef(null);

  // Fetch guide-approved projects when component mounts
  const fetchGuideApprovedProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:3000/api/projects/guide-approved");
      console.log("HOD Projects Data:", response.data);
      setProjects(response.data.projects ?? response.data);
    } catch (err) {
      console.error("Error fetching guide-approved projects:", err);
      setError("Failed to load projects. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial fetch for guide-approved projects
    fetchGuideApprovedProjects();

    // Initialize Socket.IO for real-time updates and email notifications
    socket.current = io("http://localhost:3000");

    socket.current.on("projectUpdate", (updatedProject) => {
      // If a project becomes guide_approved, add it to the list
      if (updatedProject.status === "guide_approved") {
        setProjects((prevProjects) => [...prevProjects, updatedProject]);
      }
    });

    socket.current.on("emailNotificationSent", (data) => {
      console.log("Email notification received:", data);
      alert(`Email notification: Project "${data.projectTitle}" status: ${data.status}`);
    });

    return () => {
      socket.current.disconnect();
    };
  }, []);

  // Approve or reject project as HOD
  const handleFinalDecision = async (projectId, decision) => {
    try {
      await axios.put(`http://localhost:3000/api/projects/approval/hod/${projectId}`, { decision });
      setProjects((prevProjects) => prevProjects.filter((p) => p.id !== projectId));
    } catch (err) {
      console.error("Error updating final project status:", err);
      setError("Failed to update project status. Please try again.");
    }
  };

  return (
    <div className="hod-dashboard">
      <h2>HOD Dashboard</h2>
      <h3>Projects Awaiting Final Approval</h3>

      {loading && <p>Loading projects...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && projects.length === 0 ? (
        <p>No projects awaiting approval.</p>
      ) : (
        <div className="projects-container">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-abstract">{project.abstract}</p>
              <p className="student-name">
                <strong>Student:</strong> {project.student_name || "N/A"}
              </p>
              <p className="submission-time">
                Submitted: {new Date(project.submitted_at).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
              {project.file_urls?.length > 0 ? (
                project.file_urls.map((url, index) => (
                  <div key={index}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="project-file">
                      View File {index + 1}
                    </a>
                  </div>
                ))
              ) : (
                <p>No files uploaded</p>
              )}
              <div className="button-container">
                <button
                  className="approve-btn"
                  onClick={() => handleFinalDecision(project.id, "hod_approved")}
                  disabled={loading}
                >
                  Approve
                </button>
                <button
                  className="reject-btn"
                  onClick={() => handleFinalDecision(project.id, "rejected")}
                  disabled={loading}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HODDashboard;
