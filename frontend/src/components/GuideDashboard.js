// src/components/GuideDashboard.js
import "../styles/GuideDashboard.css";
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";

const GuideDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const socket = useRef(null);

  useEffect(() => {
    fetchPendingProjects();
  }, []);

  const fetchPendingProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:3000/api/projects/pending");
      setProjects(response.data.projects);
    } catch (error) {
      console.error("Error fetching pending projects:", error);
      setError("Failed to load pending projects. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (projectId, decision) => {
    try {
      await axios.put(`http://localhost:3000/api/projects/approval/guide/${projectId}`, { decision });
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
    } catch (error) {
      console.error("Error updating project status:", error);
      setError("Failed to update project status. Please try again.");
    }
  };

  useEffect(() => {
    socket.current = io("http://localhost:3000");

    socket.current.on("projectSubmitted", (newProject) => {
      setProjects((prev) => [...prev, newProject]);
    });

    socket.current.on("emailNotificationSent", (data) => {
      console.log("Email notification received:", data);

      if (data.projectId) {
        setProjects((prev) =>
          prev.map((project) =>
            project.id === data.projectId
              ? { ...project, isHighlighted: true }
              : project
          )
        );

        setTimeout(() => {
          setProjects((prev) =>
            prev.map((project) =>
              project.id === data.projectId
                ? { ...project, isHighlighted: false }
                : project
            )
          );
        }, 3000);
      }

      alert(`Email notification: Project "${data.projectTitle}" status: ${data.status}`);
    });

    return () => {
      socket.current.disconnect();
    };
  }, []);

  return (
    <div className="guide-dashboard">
      <h2>Guide Dashboard</h2>

      {loading && <p>Loading projects...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && projects.length === 0 ? (
        <p>No pending projects.</p>
      ) : (
        <div className="projects-container">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`project-card ${project.isHighlighted ? "highlight" : ""}`}
            >
              <h3 className="project-title">{project.title}</h3>
              <p className="project-abstract">{project.abstract}</p>
              <p className="student-name">
                <strong>Student:</strong> {project.student_name || "N/A"}
              </p>
              <p className="submission-time">
                Submitted:{" "}
                {new Date(project.submitted_at).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
              {project.file_urls?.length > 0 ? (
                project.file_urls.map((url, index) => (
                  <div key={index}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-file"
                    >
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
                  onClick={() => handleApproval(project.id, "guide_approved")}
                  disabled={loading}
                >
                  Approve
                </button>
                <button
                  className="reject-btn"
                  onClick={() => handleApproval(project.id, "rejected")}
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

export default GuideDashboard;
