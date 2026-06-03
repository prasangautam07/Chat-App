import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import placeholder from "../assets/react.svg";
import { createChat } from "../api/chatApi";
import { useUser } from "../UserContext";
import {Paperclip} from "lucide-react";
import {
  getSocket,
  isUserOnline,
  onUserStatusChange,
} from "../services/socketService";
import image from "../assets/react.svg";

export const ChatContainer = ({ selectedUser }) => {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatId, setChatId] = useState("");
  const [isSelectedUserOnline, setIsSelectedUserOnline] = useState(false);
  const { userId } = useParams();
  const { user } = useUser();

  // Fetch messages when userId changes
  useEffect(() => {
    if (!userId) {
      setMessages([]);
      return;
    }

    const socket = getSocket();

    const fetchMessages = async () => {
      try {
        const res = await createChat(userId);
        if (!res.data.success) {
          console.log("Error fetching messages", res.data.message);
          return;
        }
        setChatId(res.data.chat?._id || "");
        setMessages(res.data.chat?.messages || []);

        // Join the room
        const roomId = res.data.chat?._id;
        if (roomId) {
          socket.emit("joinRoom", { roomId, userId: user._id });
        }
      } catch (err) {
        console.log("Error fetching messages", err);
      }
    };

    fetchMessages();

    // Listen for incoming messages
    const handleNewMessage = (message) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on("message", handleNewMessage);

    return () => {
      socket.off("message", handleNewMessage);
    };
  }, [userId, user._id]);

  // Monitor selected user's online status
  useEffect(() => {
    if (!selectedUser) return;

    // Set initial status
    setIsSelectedUserOnline(isUserOnline(selectedUser._id));

    // Subscribe to status changes
    const unsubscribe = onUserStatusChange((data) => {
      if (data.userId === selectedUser._id) {
        setIsSelectedUserOnline(data.isOnline);
      }
    });

    return unsubscribe;
  }, [selectedUser]);

  const handleSend = async () => {
    if (!inputMessage.trim()) return;

    const socket = getSocket();

    // Emit message via socket
    socket.emit("sendMessage", {
      chatId: chatId,
      text: inputMessage,
      senderId: user._id,
    });
    setInputMessage("");
  };

  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="h-full min-h-screen bg-white overflow-hidden flex flex-col">
      {selectedUser ? (
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto p-0 space-y-5 bg-slate-50 relative mt-24 pb-3"
        >
          <div className="flex items-center fixed z-100 justify-between border-b border-gray-200 px-6 py-5 bg-white w-full top-0">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg font-semibold relative">
                <img src={selectedUser.avatar || image } alt="" className="w-full h-full object-cover rounded-full"/>
                <div
                  className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${isSelectedUserOnline ? "bg-green-500" : "bg-gray-400"}`}
                ></div>
              </div>
              <div>
                <p className="text-lg font-semibold">
                   {selectedUser.fullname}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedUser
                    ? isSelectedUserOnline
                      ? "Online"
                      : "Offline"
                    : "Choose a user to start"}
                </p>
              </div>
            </div>
          </div>
          <div className="text-center text-xs text-gray-400 uppercase tracking-[0.2em]">
            Today
          </div>

          {messages.map((message) => (
            <div
              key={message?._id || message.id}
              className={`flex ${message.sender === userId ? "justify-start" : "justify-end"} px-6 `}
            >
              {message.sender === userId && (
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-sm font-semibold text-gray-700">
                  <img src={selectedUser.avatar || image } alt="" className="w-full h-full object-cover rounded-full"/>
                </div>
              )}
              <div
                className={`max-w-[72%] ${message.sender === userId ? "text-left" : "text-right"}`}
              >
                {message.type === "file" ? (
                  <div
                    className={`inline-block rounded-3xl border ${message.sender === userId ? "border-gray-200 bg-white" : "border-indigo-600 bg-indigo-50"} p-4`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                        PDF
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{message.title}</p>
                        <p className="text-xs text-gray-500">
                          {message.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-[11px] text-gray-400">
                      {message.time}
                    </p>
                  </div>
                ) : (
                  <div
                    className={`rounded-3xl px-5 py-4 ${message.sender === userId ? "bg-white text-gray-900 shadow-sm" : "bg-indigo-600 text-white"}`}
                  >
                    <p className="text-sm leading-6">{message.text}</p>
                    <p className="mt-2 text-[11px] text-gray-400">
                      {formatTime(message.createdAt)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-gray-400">
            <img
              src={placeholder}
              alt="placeholder"
              className="mx-auto mb-4 w-40 opacity-60"
            />
            <p className="text-lg font-semibold">
              Select a user to view the chat
            </p>
            <p className="text-sm">
              Click any user on the left to open the conversation
            </p>
          </div>
        </div>
      )}
      {selectedUser && (
        <div className="border-t border-gray-200 px-6 py-4 bg-white">
          <div className="flex items-center gap-3">
            <button className="rounded-full p-3 bg-gray-100 text-gray-600 hover:bg-gray-200">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              placeholder="Write something..."
              className="flex-1 rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
            />
            <button
              className="rounded-full bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
              onClick={handleSend}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
