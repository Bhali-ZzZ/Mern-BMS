import mongoose from "mongoose";

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URL).then(() => {
        console.log("MongoDB connected successfully");
    }).catch((error) => {
        console.log("MongoDB connection failed:", error);
    });
}

export default connectDB;
