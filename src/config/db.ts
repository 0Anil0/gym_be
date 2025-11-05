import mongoose from "mongoose";

const connectDB = async () => {
  try {
await mongoose.connect("mongodb+srv://anil:anil@cluster0.q9ojgls.mongodb.net/gym_record?retryWrites=true&w=majority&appName=Cluster0");

    console.log("✅ MongoDB Connected Successfully!");
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error);
    process.exit(1);
  }
};

export default connectDB;
