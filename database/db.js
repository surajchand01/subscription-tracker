import mongoose from "mongoose";

import { MONGODB_URI, NODE_ENV } from "../config/env.js";

if (!MONGODB_URI) {
  throw new Error("Please include MONGODB_URI varaible inside your .env file");
}

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(MONGODB_URI);
    console.log(`connection complete: ${connection.connection.host}`);
  } catch (error) {
    console.log("Error occured in database connection:", error.message);
    process.exit(1);
  }
};

export default connectDB;