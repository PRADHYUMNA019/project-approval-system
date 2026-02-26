require('dotenv').config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const session = require("express-session");
const { registerUser, loginUser } = require("./controllers/authController");
const projectController = require("./controllers/projectController");
const { initializeSocket } = require("./socket");
const cloudinary = require('cloudinary').v2;

const app = express();
const server = http.createServer(app);

// ✅ Cloudinary config log for debugging
console.log("✅ Cloudinary Config:", cloudinary.config());

// Middleware setup
app.use(cors());
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: true,
  })
);

// Auth routes
app.post("/api/auth/register", registerUser);
app.post("/api/auth/login", loginUser);

// Project routes
app.use("/api/projects", projectController.router);

// WebSockets
initializeSocket(server);

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
