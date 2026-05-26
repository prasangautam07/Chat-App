import React,{useState,useEffect} from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import { getUserProfile } from './api/authApi';
import { useUser } from './UserContext';

export const ProtectedRoutes = () => {
    const { user, setUser } = useUser();
    const [authChecked, setAuthChecked] = useState(null);
    useEffect(() => {
        const checkAuth = async () => {
            try{
                const response = await getUserProfile();
                if(response && response.data.user){
                    setAuthChecked(true);
                    setUser(response.data.user);
                }else{
                    setAuthChecked(false);
                }
            }catch(error){
                console.error("Error checking auth:", error);
                setAuthChecked(false);
            }
        }
        checkAuth();
    }, [setUser]);

    if (authChecked===null) return null;
    return authChecked ? <Outlet /> : <Navigate to="/login" replace />;
}
