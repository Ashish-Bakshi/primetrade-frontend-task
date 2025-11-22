import mongoose from "mongoose";
import logger from "./logger"
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI!);
    logger.info("MongoDB connected");
  } catch (error) {
    logger.error("MongoDB connection error");
  }
};

export default connectDB;
