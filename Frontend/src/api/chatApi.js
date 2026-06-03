import axios from "axios";

const baseUrl=import.meta.env.VITE_BASE_URL || "http://localhost:4000/api";

export const createChat = async (recipientId) =>{
    try{
        const response = await axios.post(`${baseUrl}/chats/create-chat`,{
            recipientId
        },{withCredentials:true});
        return response;
    } catch(err){
        console.log(err);
        return err.response;
    }
}

export const sendMessage = async ({chatId, text, mediaUrl}) =>{
    console.log("Sending message:", {chatId, text, mediaUrl});
    try{
        const response = await axios.post(`${baseUrl}/chats/send-message`,{
            chatId,
            text,
            mediaUrl
        },{withCredentials:true});
        return response;
    }catch(err){
        console.log(err);
        return err.response;
    }
}

