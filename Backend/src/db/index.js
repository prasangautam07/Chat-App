import mongoose from "mongoose";
import dotenv from "dotenv";

export const connectDB = async () => {
    try {
        await mongoose.connect( `${process.env.MONGODB_URI}/${process.env.DB_NAME}`);
        console.log("connected to db");
    } catch (err) {
        console.log("error while connecting to db", err);
        throw err;
    }
};