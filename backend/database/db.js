import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        const mongoUri = process.env.MONGO_URI;
        // Remove trailing slashes and ensure proper format
        const cleanUri = mongoUri?.endsWith('/') ? mongoUri.slice(0, -1) : mongoUri;
        await mongoose.connect(`${cleanUri}/note-app`)
        console.log('MongoDB connected successfully');
        
    } catch (error) {
        console.log('MongoDb connection error', error);
        
    }
}

export default connectDB;