import React from "react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import { toast } from "react-toastify";

export const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    fullname: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
      console.log(formData);
      const response = await registerUser(formData);
      console.log(response);
        if(response.data.success){
            setFormData({
                username: "",
                email: "",
                fullname: "",
                password: "",
            })
            setError("");
            toast.success("Registration successful");
        }
        else{
            setError(response.data.message || "Registration failed");
        }
  };
  return (
    <div className="bg-white p-8 rounded-lg max-w-md w-full">
      <div className="flex flex-col gap-1 items-center">
        <h1 className="text-xl font-semibold">Create an account</h1>
        <p className="text-gray-600">Please enter your details.</p>
      </div>
      <div className="flex gap-1 items-center justify-center mt-8 w-full border border-gray-200 rounded-lg bg-gray-100 p-0">
        <button className="p-2 bg-white ring-1 ring-gray-300 rounded-lg text-sm pl-10 pr-10 font-medium w-full cursor-pointer">
          Sign up
        </button>
        <button
          className="p-2 bg-gray-100 rounded-lg text-sm pl-10 pr-10 font-medium w-full hover:bg-white hover:ring-1 hover:ring-gray-300 cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Log in
        </button>
      </div>
      <div className="flex flex-col gap-6 mt-9">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Username</label>
          <input
            type="text"
            placeholder="Username"
            className="p-2 border rounded-lg outline-none border-gray-200 
             ring-0 ring-inset ring-purple-500
             focus:ring-1 focus:border-purple-500
             transition-all duration-300 ease-in-out"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            placeholder="Email"
            className="p-2 border rounded-lg outline-none border-gray-200 
             ring-0 ring-inset ring-purple-500
             focus:ring-1 focus:border-purple-500
             transition-all duration-300 ease-in-out"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-600">Full Name</label>
          <input
            type="text"
            placeholder="Full Name"
            className="p-2 border rounded-lg outline-none border-gray-200 
             ring-0 ring-inset ring-purple-500
             focus:ring-1 focus:border-purple-500
             transition-all duration-300 ease-in-out"
            value={formData.fullname}
            onChange={(e) =>
              setFormData({ ...formData, fullname: e.target.value })
            }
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
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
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
        className="w-full p-2 bg-[#6941c6] rounded-lg text-white font-medium mt-6 opacity-90 hover:opacity-100 transition-opacity duration-300 ease-in-out cursor-pointer"
        onClick={ handleSubmit}
      >
        Sign up
      </button>
    </div>
  );
};
