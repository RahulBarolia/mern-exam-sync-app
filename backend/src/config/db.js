import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV.MONGO_URI);
    console.log("Database connected succesffully", conn.connection.host);
  } catch (error) {
    console.log("Error while connecting db", error.message);
    process.exit(1);
  }
};
