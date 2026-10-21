
import mongoose from "mongoose";

let connected = false;

const connectDB = async () => {
    mongoose.set('strictQuery', true);

    // If the database is already connected, don't connect again 
    if (connected || mongoose.connection.readyState === 1) {
        connected = true;
        console.log('MongoDb is connected');
        return;
    };

    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is not defined');
    }

    // Connect to MongoDb
    await mongoose.connect(process.env.MONGODB_URI);
    connected = true;
};

export default connectDB;
