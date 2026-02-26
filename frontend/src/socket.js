import { io } from "socket.io-client";

const SOCKET_URL = "http://localhost:3000"; // Ensure this matches your backend WebSocket server

const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  withCredentials: true,
});

export default socket;
