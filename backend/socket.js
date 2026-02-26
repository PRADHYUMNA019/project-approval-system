const { Server } = require("socket.io");

let io; // Global variable for Socket.IO instance

function initializeSocket(server) {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:5173", // Adjust based on your frontend URL
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("requestProjectStatus", ({ studentId }) => {
      console.log("Project status requested for student:", studentId);
      // Replace with actual logic to fetch project status
      const newStatus = "guide_approved";
      socket.emit("projectStatusUpdated", newStatus);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
}

// Emit when a new project is submitted
function broadcastNewProject(project) {
  if (io) {
    io.emit("projectSubmitted", project);
  }
}

// Emit when a project is updated
function notifyProjectUpdate(project) {
  if (io) {
    io.emit("projectUpdate", project);
  }
}

// Emit when an email is sent for project status update
function notifyEmailSent(email, projectTitle, status) {
  if (io) {
    io.emit("emailNotificationSent", { email, projectTitle, status });
  }
}

// ✅ Emit when a project is deleted
function notifyProjectDeleted(deletedProjectId) {
  if (io) {
    io.emit("projectDeleted", deletedProjectId);
  }
}

module.exports = {
  initializeSocket,
  broadcastNewProject,
  notifyProjectUpdate,
  notifyEmailSent,
  notifyProjectDeleted, // Exported for use in controller
};
