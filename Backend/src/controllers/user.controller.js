import { User } from "../models/user.model.js";

const generateAccessAndRefreshTokens = async (user_id) =>{
    const user = await User.findById(user_id);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save();
    return {accessToken, refreshToken};
}

export const registerUser = async (req, res)=>{
    try{
        const {username,email,fullname,password} = req.body;
        const user= await User.findOne({$or:[{username}, {email}]});
        if(user){
            return res.status(409).json({message:"Username or email already exists"});
        }
        const newUser = new User({
            username,
            email,
            fullname,
            password,
        });
        await newUser.save();
        res.status(201).json({success:true, message:"User registered successfully"});
    }catch(err){
        console.error("Error in registerUser", err);
        res.status(500).json({message:"Server error"});
    }
}

export const loginUser = async (req, res)=>{
    try{
        const{username, password} = req.body;
        if(!username || !password){
            return res.status(400).json({message:"Username and password are required"});
        }
        const user = await User.findOne({username});
        if(!user || !(await user.comparePassword(password))){
            return res.status(401).json({message:"Invalid username or password"});
        }
        const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id);
        const loggedInUser = await User.findById(user._id).select("-password -refreshToken");
        const options = {
            httpOnly: true,
            secure: true,
            sameSite: "none",
        };
        res.cookie("refreshToken", refreshToken, options)
        .cookie("accessToken", accessToken, options)
        .status(200).json({success:true, message:"Login successful", user:loggedInUser});
    }catch(err){
        console.error("Error in LoginUser", err);
        res.status(500).json({ message:err.message || "Server error" });
    }
}

export const logoutUser = async (req, res)=>{
    try{
        await User.findByIdAndUpdate(
              req.user._id,
              {
                $unset: {
                  refreshToken: null,
                },
              },
              { returnDocument: "after" }
            );
        const options = {
            httpOnly: true,
            secure: true,
            sameSite: "none",
        };
        res.clearCookie("accessToken", options).clearCookie("refreshToken", options).status(200).json({success:true, message:"Logout successful"});

    }catch(err){
        console.error("Error in logoutUser", err);
        res.status(500).json({message:"Server error"});
    }
}

export const getUserProfile = async (req, res)=>{
    try{
        const user = await User.findById(req.user._id).select("-password -refreshToken");
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        res.status(200).json({success:true, user});
    }catch(err){
        console.error("Error in getUserProfile", err);
        res.status(500).json({message:"Server error"});
    }
}

export const getAllUsers = async(req, res)=>{
    try{
        const users = await User.find({_id:{$ne:req.user._id}}).select("-password -refreshToken");
        res.status(200).json({success:true, users});

    }catch(err){
        console.error("Error in getAllUsers", err);
        res.status(500).json({message:"Server error"});
    }
}
