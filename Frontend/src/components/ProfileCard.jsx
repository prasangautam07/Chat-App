import React, { useState, useRef } from "react";
import image from "../assets/react.svg";
import { useUser } from "../UserContext";
import { Pen, X } from "lucide-react";
import { editProfile, uploadProfilePhoto } from "../api/authApi";
import { toast } from "react-toastify";

export const ProfileCard = () => {
  const { user ,setUser} = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [isUserNameValid, setIsUserNameValid] = useState(true);
  const [photo, setPhoto] = useState(user?.avatar || image);
  const [photoName, setPhotoName] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [fullname, setFullname] = useState(user?.fullname || "");
  const [username, setUsername] = useState(user?.username || "");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    setPhoto(previewUrl);
    setPhotoFile(file);
    setPhotoName(file.name);
  };

  const handleSaveChanges = async () => {
    setError("");
    setIsLoading(true);
    
    try {
      let photoUrl = user?.avatar;

      if (photoFile) {
        photoUrl = await uploadProfilePhoto(photoFile);
      }
      if(!photoUrl){
        console.log("Error uploading photo");
        return;
      }
      console.log("Photo uploaded successfully", photoUrl);
      const response = await editProfile({
        fullname,
        username,
        avatar: photoUrl,
      });
      if (response.data.success) {
        console.log("Profile updated successfully");
        setUser(response.data.user);
        setIsEditing(false);
        toast.success("Profile updated successfully");
      } else {
        console.log("Error updating profile", response.data.message);
        setError(response.data.message || "Failed to update profile");
        if (response.status === 409) {
          setIsUserNameValid(false);
        }
      }
    } catch (err) {
      console.log("Error updating profile", err);
      toast.error("An error occurred while updating profile");
    }
  };

  return (
    <div className=" p-3 pt-6 text-black relative">
      <div className="flex gap-3">
        <div className="p-2 w-15 h-15 rounded-full flex items-center justify-center">
          <img
            src={photo}
            alt="Profile"
            className=" items-center w-full h-full rounded-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-xl font-semibold">{user?.fullname} </h1>
          <p className="text-gray-600">@{user?.username}</p>
        </div>
        <div className="flex items-center gap-1 ml-auto text-sm text-gray-500 cursor-pointer hover:text-gray-700 p-4 rounded-full">
          <Pen className="w-5 h-5" onClick={() => setIsEditing(!isEditing)} />
        </div>
      </div>
      {isEditing && (
        <div className="mt-4 p-4 bg-gray-100 rounded-lg absolute top-10 z-100 right-[-260px] w-[300px]">
          <div className="relative">
            <h2 className="text-lg font-semibold mb-3">Edit Profile</h2>
            <X
              className="w-5 h-5 absolute top-2 right-2 cursor-pointer"
              onClick={() => setIsEditing(false)}
            />
          </div>
          <div className="flex flex-col gap-3">
            <label className="text-sm font-medium">Profile Photo</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="px-3 py-2 bg-white border rounded-lg text-sm hover:bg-gray-50"
                onClick={() => fileInputRef.current?.click()}
              >
                Choose Photo
              </button>
              <span className="text-xs text-gray-500 truncate">
                {photoName || "Current photo"}
              </span>
            </div>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={handlePhotoChange}
            />
            <label className="text-sm font-medium">Full Name</label>
            <input
              type="text"
              className="p-2 border rounded-lg"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />
            <label className="text-sm font-medium">Username</label>
            <input
              type="text"
              className={`p-2 rounded-lg border ${!isUserNameValid && "border-red-600"}`}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            {error &&
                <p className="text-red-500 text-sm">{error}</p>
            }
            <button
              className={`mt-4 py-2 rounded-lg cursor-pointer text-white ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
              onClick={handleSaveChanges}
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
