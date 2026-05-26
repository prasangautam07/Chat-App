import axios from "axios";

const baseUrl=import.meta.env.VITE_BASE_URL || "http://localhost:4000/api";

export const loginUser=async({username,password})=>{
    try{
        const response= await axios.post(`${baseUrl}/users/login`,{
            username,
            password
        },{
            withCredentials:true
        })
        return response;
    } catch(err){
        console.log(err);
        return err.response;

    }
}

export const registerUser = async ({username,email,fullname,password})=>{
    try{
        const response = await axios.post(`${baseUrl}/users/register`,{
            username,
            email,
            fullname,
            password
        },{withCredentials:true})
        return response;
    } catch(err){
        console.log(err);
        return err.response;
    }
}

export const getUserProfile = async () =>{
    try{
        const response = await axios.get(`${baseUrl}/users/me`,{withCredentials:true});
        return response;
    }catch(err){
        console.log(err);
        return err.response;
    }
}

export const logoutUser = async () =>{
    try{
        const response = await axios.post(`${baseUrl}/users/logout`,{}, {withCredentials:true});
        return response;
    }catch(err){
        console.log(err);
        return err.response;
    }
}

export const getAllUsers = async () =>{
    try{
        const response = await axios.get(`${baseUrl}/users/all`,{withCredentials:true});
        return response;
    }catch(err){
        console.log(err);
        return err.response;
    }
}