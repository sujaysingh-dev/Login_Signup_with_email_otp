import mongoose from "mongoose";

const dbConnection = async () => {
    try{
        const connection = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Database connected to : ${connection.connection.name}`);
    }catch(error){
        console.log(`Database connection error`);
    }
}

export default dbConnection;