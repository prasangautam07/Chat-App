import { Server as IOServer } from "socket.io";
import jwt from "jsonwebtoken";
import cookie from "cookie";
import { chatModel } from "./models/chat.model.js";

let io = null;
const onlineUsers = new Set();

export const initSocket = (server) => {
  if (io) return io;
  io = new IOServer(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  // Middleware to authenticate socket connections
  io.use((socket, next) => {
    let token = socket.handshake.auth.token;
    if (!token && socket.handshake.headers?.cookie) {
      const cookies = cookie.parse(socket.handshake.headers.cookie);
      token = cookies.accessToken;
    }
    if (!token) {
      return next(new Error("Authentication required"));
    }
    try {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || "secret");
      socket.userId = decoded._id;
      next();
    } catch (err) {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`User ${socket.userId} connected:`, socket.id);
    
    // Send all currently online users to the newly connected client
    Array.from(onlineUsers).forEach((userId) => {
      socket.emit("userStatus", {
        userId: userId,
        isOnline: true,
        timestamp: new Date(),
      });
    });
    
    // User comes online
    onlineUsers.add(socket.userId);
    io.emit("userStatus", {
      userId: socket.userId,
      isOnline: true,
      timestamp: new Date(),
    });

    // Handle joining a chat room
    socket.on("joinRoom", async ({ roomId, userId }) => {
      socket.join(roomId);
    });

    // Handle sending a message
    socket.on("sendMessage", async (data) => {
      try {
        const { chatId, text, senderId } = data;
        const message = {
          sender: senderId,
          text,
          createdAt: new Date(),
        };
        // Emit to all users in the room
        io.to(chatId).emit("message", message);
        
        // Save message to database
        const chat = await chatModel.findById(chatId);
        if (!chat) {
          socket.emit("error", "Chat not found");
          return;
        }


        chat.messages.push(message);
        await chat.save();
        const lastMessage = chat.messages[chat.messages.length - 1];
        chat.lastMessage = lastMessage._id;
        await chat.save();

        console.log(`Message sent in room ${chatId}`);
      } catch (err) {
        console.error("Error sending message:", err);
        socket.emit("error", "Failed to send message");
      }
    });

    // Handle user typing
    socket.on("userTyping", ({ roomId, isTyping, userName }) => {
      socket.to(roomId).emit("userTyping", { isTyping, userName });
    });

    // Handle disconnect
    socket.on("disconnect", () => {
      console.log(`User ${socket.userId} disconnected`);
      onlineUsers.delete(socket.userId);
      
      // Broadcast user offline
      io.emit("userStatus", {
        userId: socket.userId,
        isOnline: false,
        timestamp: new Date(),
      });
    });

    // Handle errors
    socket.on("error", (error) => {
      console.error("Socket error:", error);
    });
  });

  return io;
};

export const getOnlineUsers = () => {
  return Array.from(onlineUsers);
};

export const getIO = () => {
  if (!io) throw new Error("Socket.io not initialized. Call initSocket(server) first.");
  return io;
};