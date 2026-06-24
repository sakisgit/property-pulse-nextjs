
import mongoose from "mongoose";
import { processFetch } from "next/dist/client/components/router-reducer/fetch-server-response";
import { TbRuler } from "react-icons/tb";

let connected = false;

const connectDB = async () => {
    mongoose.set('strictQuery', true);

    // If the database is already connected, don't connect again 
    if(connected) {
        console.log('MongoDb is connected');
        return;
    };

    // Connect to MongoDb
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        connected= true;

    } catch (error) {
        console.log(error);
    };

};

export default connectDB;