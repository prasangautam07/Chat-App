import io from "socket.io-client";

const SOCKET_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:4000";

let socket = null;
let onlineUsersSet = new Set();
let statusListeners = [];

export const initSocket = () => {
  if (socket) return socket;

  socket = io(SOCKET_URL, {
    withCredentials: true,
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on("connect", () => {
    console.log("Socket connected:", socket.id);
  });

  socket.on("connect_error", (error) => {
    console.error("Socket connect error:", error);
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected");
  });

  socket.on("error", (error) => {
    console.error("Socket error:", error);
  });

  // Listen for user status changes
  socket.on("userStatus", (data) => {
    const { userId, isOnline } = data;
    if (isOnline) {
      onlineUsersSet.add(userId);
    } else {
      onlineUsersSet.delete(userId);
    }
    // Notify all listeners
    statusListeners.forEach((listener) => listener(data));
  });

  return socket;
};

export const getSocket = () => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
    onlineUsersSet.clear();
  }
};

// Subscribe to user status changes
export const onUserStatusChange = (callback) => {
  statusListeners.push(callback);
  
  // Return unsubscribe function
  return () => {
    statusListeners = statusListeners.filter((listener) => listener !== callback);
  };
};

// Check if a user is online
export const isUserOnline = (userId) => {
  return onlineUsersSet.has(userId);
};

// Get all online users
export const getOnlineUsers = () => {
  return Array.from(onlineUsersSet);
};
