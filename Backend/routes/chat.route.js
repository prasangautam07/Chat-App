import { verifyUser } from "../src/middlewares/auth.middleware.js";
import { createChat, getUserChats, sendMessage } from "../src/controllers/chat.controller.js";
import express from "express";

const router = express.Router();

router.route("/create-chat").post(verifyUser, createChat);
router.route("/get-chats").get(verifyUser, getUserChats);
router.route("/send-message").post(verifyUser, sendMessage);
router.route("/:chatId/messages").get(verifyUser, async (req, res)=>{
    try{
        const {chatId} = req.params;
        const chat = await chatModel.findById(chatId).populate("messages.sender", "-password -refreshToken");
        if(!chat){
            return res.status(404).json({message:"Chat not found"});
        }
        res.status(200).json({success:true, messages:chat.messages});
    }catch(err){
        console.error("Error in getChatMessages", err);
        res.status(500).json({message:"Server error"});
    }
});

export default router;

