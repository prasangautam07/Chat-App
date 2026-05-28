import React,{useState} from 'react'
import { useUser } from '../UserContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { logoutUser } from '../api/authApi';
import {disconnectSocket} from '../services/socketService';

export const LogoutCard = () => {
    const { user, setUser } = useUser();
    const navigate = useNavigate();
    const handleLogout = async () => {
        try{
            const response = await logoutUser();
            console.log(response);
            if(response.data.success){
                toast.success("Logout successful!");
                setUser(null);
                navigate("/login");
                disconnectSocket();
            }else{
                toast.error(response.data.message || "Logout failed");
            }
        }catch(error){
            console.error("Error during logout:", error);
            toast.error("An error occurred during logout");
        }
    }
  return (
    <button className='p-4 rounded-full w-full cursor-pointer hover:bg-blue-400 bg-blue-500 text-white'
            onClick={handleLogout}
    >Logout</button>

  )
}
