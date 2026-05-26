import { chatModel } from "../models/chat.model.js";
import { getIO } from "../socket.js";

export const createChat = async (req, res)=>{
    try{
        const {recipientId} = req.body;
        const userId = req.user._id;
        if(userId.toString() === recipientId){
            return res.status(400).json({message:"Cannot create chat with yourself"});
        }
        const roomId = chatModel.getRoomId(userId, recipientId);
        let chat = await chatModel.findOne({roomId}).populate("participants", "-password -refreshToken").populate("lastMessage");
        if(chat){
            return res.status(200).json({success:true, chat});
        }
        chat = new chatModel({
            participants:[userId, recipientId],
            roomId,
        });
        await chat.save();
        const newChat = await chatModel.findById(chat._id).populate("participants", "-password -refreshToken").populate("lastMessage");
        res.status(201).json({success:true, chat:newChat});

    } catch(err){
        console.error("Error in createChat", err);
        res.status(500).json({message:"Server error"});
    }
};

export const getUserChats = async (req, res)=>{
    try{
        const userId = req.user._id;
        const chats = await chatModel.find({participants:userId})
        .populate("participants", "-password -refreshToken")
        .populate("lastMessage")
        .sort({updatedAt:-1});
        res.status(200).json({success:true, chats});    
    }catch(err){
        console.error("Error in getUserChats", err);
        res.status(500).json({message:"Server error"});
    }

};

export const sendMessage = async (req, res)=>{
    try{
        const {chatId, text, mediaUrl} = req.body;
        const senderId = req.user._id;
        const chat = await chatModel.findById(chatId);
        if(!chat){
            return res.status(404).json({message:"Chat not found"});
        }
        console.log("Chat found:", chat);
        const message = {
            sender:senderId,
            text,
            mediaUrl,
        };
        chat.messages.push(message);
        await chat.save();
        const io = getIO();
        io.to(chatId).emit("message", message);
        res.status(201).json({success:true, message});
    } catch(err){
        console.error("Error in sendMessage", err);
        res.status(500).json({message:"Server error"});
    }
};
