import dotenv from "dotenv";
import { connectDB } from "./db/index.js";
import { app } from "./app.js";
import http from "http";
import { initSocket } from "./socket.js";

dotenv.config({
    path: ".env",
});

const PORT = process.env.PORT || 5000;

connectDB()
.then(async ()=>{
    const server = http.createServer(app);
    initSocket(server);
    
    server.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
})
.catch((err)=>{
    console.log("error while connecting to db", err);
})
;