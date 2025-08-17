import mongoose from "mongoose";

export const connectDb = async () => {
  if (process.env.MONGO_DB_URI) {
    try {
      const db=await mongoose.connect(process.env.MONGO_DB_URI);
      console.log("MongoDB connected successfully");
    } catch (error) {
      console.error("MongoDB connection error:", error);
      process.exit(1);
    }
  }
};
