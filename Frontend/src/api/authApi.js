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

export const editProfile = async (profileData) =>{
    try{

        const response = await axios.put(`${baseUrl}/users/edit-profile`, profileData, {withCredentials:true});
        return response;
    }catch(err){
        console.log(err);
        return err.response;
    }
}

const uploadToCloudinary = async (file) =>{
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "image_upload");
    try{
        const response = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`, formData);
        return response.data.secure_url;
    }catch(err){
        console.log("Cloudinary upload error:", err);
        return err.response;
    }
}

export const uploadProfilePhoto = async (file) =>{
    console.log("Uploading profile photo:", file);
    try{
        const photoUrl = await uploadToCloudinary(file);
        return photoUrl;
    }catch(err){
        console.log("Error uploading profile photo:", err);
        return err.response;
    }
}