import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./db/index.js";

import dotenv from "dotenv";
dotenv.config({
    path: "./env",
});

export const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.get("/", (req, res) => {
    console.log("Received request at /");
    res.send("Server is running");
});

import userRoutes from "../routes/user.routes.js";
app.use("/api/users", userRoutes);

import chatRoutes from "../routes/chat.route.js";
app.use("/api/chats", chatRoutes);

// connectDB will be called by the entrypoint (index.js) which is responsible
// for starting the HTTP server. This file only configures and exports `app`.

