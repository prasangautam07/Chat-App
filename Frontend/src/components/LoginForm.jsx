import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { loginUser } from "../api/authApi";
import { toast } from "react-toastify";
import { getSocket } from "../services/socketService";

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await loginUser({ username, password });
    console.log(response);
    if (response.data.success) {
        toast.success("Login successful!");
        navigate("/");
        getSocket();
    }else{
        setError(response.data.message || "Login failed");
    }
  };
  return (
    <div className="bg-white p-8 rounded-lg max-w-md w-full">
      <div className="flex flex-col gap-1 items-center">
        <h1 className="text-xl font-semibold">Log in to your account</h1>
        <p className="text-gray-600">
          Welcome back! Please enter your details.
        </p>
      </div>
      <div className="flex gap-1 items-center justify-center mt-8 w-full border border-gray-200 rounded-lg bg-gray-100 p-0">
        <button
          className="p-2 bg-gray-100 rounded-lg text-sm pl-10 pr-10 font-medium w-full hover:bg-white hover:ring-1 hover:ring-gray-300 cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Sign up
        </button>
        <button className="p-2 bg-white ring-1 ring-gray-300 rounded-lg text-sm pl-10 pr-10 font-medium w-full cursor-pointer">
          Log in
        </button>
      </div>
      <div className="flex flex-col gap-8 mt-9">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Username</label>
          <input
            type="text"
            placeholder="Username"
            className="p-2 border rounded-lg outline-none border-gray-200 
            ring-0 ring-inset ring-purple-500
            focus:ring-1 focus:border-purple-500
            transition-all duration-300 ease-in-out"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2 relative">
          <label className="text-sm font-medium text-gray-600">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="p-2 border rounded-lg outline-none border-gray-200 
            ring-0 ring-inset ring-purple-500
            focus:ring-1 focus:border-purple-500
            transition-all duration-300 ease-in-out"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {showPassword ? (
            <Eye
              className="absolute right-3 top-10 cursor-pointer size-5 text-gray-400"
              onClick={() => setShowPassword((prev) => !prev)}
            />
          ) : (
            <EyeOff
              className="absolute right-3 top-10 cursor-pointer size-5 text-gray-400"
              onClick={() => setShowPassword((prev) => !prev)}
            />
          )}
        </div>
      </div>
      <div className="flex justify-end mt-4">
        <a href="#" className="text-sm text-[#6941c6]">
          Forgot password?
        </a>
      </div>
      {error && <div className="text-red-500 text-center mt-2">{error}</div>}
      <button
        className="w-full p-2 bg-[#6941c6] rounded-lg text-white font-medium mt-6 opacity-90 
        hover:opacity-100 transition-opacity duration-300 ease-in-out cursor-pointer"
        onClick={handleLogin}
      >
        Log in
      </button>
    </div>
  );
};
