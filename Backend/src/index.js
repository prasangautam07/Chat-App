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
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    });
    const server = http.createServer(app);
    // initialize socket.io with the HTTP server
    initSocket(server);

})
.catch((err)=>{
    console.log("error while connecting to db", err);
})
;