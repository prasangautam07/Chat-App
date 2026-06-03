import { loginUser,registerUser,logoutUser,getUserProfile,getAllUsers, editUserProfile } from "../src/controllers/user.controller.js";
import { verifyUser } from "../src/middlewares/auth.middleware.js";
import express from "express";

const router = express.Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(verifyUser,logoutUser);
router.route("/me").get(verifyUser,getUserProfile);
router.route("/all").get(verifyUser,getAllUsers);
router.route("/edit-profile").put(verifyUser, editUserProfile);
export default router;