//frontend/src/components/StudentDashboard.js
import axios from "axios";
import { useNavigate } from "react-router-dom";
import socket from "../socket";
import "../App.css";
import "../styles/StudentDashboard.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React, { useState, useEffect, useMemo } from "react";

function StudentDashboard() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [files, setFiles] = useState([]);
  const [user, setUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const navigate = useNavigate();
  const userId = useMemo(() => user?.id || null, [user]);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        toast.error("Error reading user. Please login again.");
        navigate("/login");
      }
    } else {
      toast.error("Please login.");
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();

    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        const res = await axios.get(`http://localhost:3000/api/projects/student/${userId}`, {
          signal: controller.signal,
        });
        setProjects(res.data.projects || []);
      } catch (err) {
        toast.error("Error fetching projects.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
    return () => controller.abort();
  }, [userId]);

  useEffect(() => {
    if (!userId) return;

    socket.emit("requestProjectStatus", { studentId: userId });

    socket.on("projectUpdated", (updatedProject) => {
      setProjects((prev) =>
        prev.find((p) => p.id === updatedProject.id)
          ? prev.map((p) => (p.id === updatedProject.id ? updatedProject : p))
          : [...prev, updatedProject]
      );
    });

    socket.on("projectDeleted", (deletedId) => {
      setProjects((prev) => prev.filter((p) => p.id !== deletedId));
    });

    return () => {
      socket.off("projectUpdated");
      socket.off("projectDeleted");
    };
  }, [userId]);
  useEffect(() => {
    if (projects.length > 0) {
      toast.dismiss();
      toast.warn("You’ve already submitted a project. Delete it to submit a new one.", {
        toastId: "one-project-limit",
      });
    }
  }, [projects.length]);
  
  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userId || isSubmitting) return;
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("abstract", abstract);
    formData.append("student_id", userId);
    files.forEach((file) => formData.append("files", file));

    try {
      const res = await axios.post("http://localhost:3000/api/projects/submit", formData);
      if (res.data.project) {
        setProjects((prev) => [...prev, res.data.project]);
        toast.success("Project submitted!");
        setTitle("");
        setAbstract("");
        setFiles([]);
      }
    } catch {
      toast.error("Error submitting project.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteId) return;
    try {
      await axios.delete(`http://localhost:3000/api/projects/${confirmDeleteId}`);
      socket.emit("deleteProject", { projectId: confirmDeleteId });
      toast.info("Project deleted.");
    } catch {
      toast.error("Failed to delete project.");
    } finally {
      setConfirmDeleteId(null);
    }
  };

  const renderFile = (url, i) => (
    <div key={i} className="file-preview">
      <a href={url} target="_blank" rel="noopener noreferrer">
        View File {i + 1}
      </a>
    </div>
  );

  return (
    <div className="student-dashboard-container">
      <div className="dashboard-box">
        <h2 className="dashboard-title">Student Dashboard</h2>

        {isLoading ? (
          <p className="loading">Loading...</p>
        ) : projects.length === 0 ? (
          <p>No projects found.</p>
        ) : (
          <>
            <ul className="project-list">
              {projects.map((project) => (
                <li key={project.id} className="project-item">
                  <div className="project-header">
                    <strong>{project.title}</strong> – Status: {project.status}
                    <span
                      className="cross-button"
                      onClick={() => setConfirmDeleteId(project.id)}
                      role="img"
                      aria-label="Delete"
                    >
                      ❌
                    </span>
                  </div>
                  {project.file_urls?.length > 0 && (
                    <div className="file-list">
                      {project.file_urls.map(renderFile)}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <button
              onClick={() => socket.emit("requestProjectStatus", { studentId: userId })}
              className="refresh-btn"
            >
              Refresh Status
            </button>
          </>
        )}

        <h3 className="form-title">Submit a New Project</h3>

        <form onSubmit={handleSubmit} className="project-form">
          <div className="form-group">
            <label htmlFor="title">Title:</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={projects.length > 0}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="abstract">Abstract:</label>
            <textarea
              id="abstract"
              value={abstract}
              onChange={(e) => setAbstract(e.target.value)}
              disabled={projects.length > 0}
              rows="3"
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="files">Upload Files (optional):</label>
            <input
              id="files"
              type="file"
              multiple
              onChange={handleFileChange}
              disabled={projects.length > 0}
            />
          </div>
          <button
            type="submit"
            className="submit-btn"
            disabled={isSubmitting || projects.length > 0}
          >
            {isSubmitting ? "Submitting..." : "Submit Project"}
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={4000} pauseOnHover />

      {/* Confirmation Modal */}
      {confirmDeleteId && (
        <div className="modal-overlay">
          <div className="modal">
            <p>Are you sure you want to delete this project?</p>
            <div className="modal-buttons">
              <button onClick={handleConfirmDelete}>Yes, Delete</button>
              <button onClick={() => setConfirmDeleteId(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;
