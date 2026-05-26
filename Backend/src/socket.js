import { Server as IOServer } from "socket.io";

let io = null;

export const initSocket = (server) => {
  if (io) return io;
  io = new IOServer(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("joinRoom", async (userName) => {
      console.log(`${userName} joined the chat`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) throw new Error("Socket.io not initialized. Call initSocket(server) first.");
  return io;
};