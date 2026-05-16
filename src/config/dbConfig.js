import mongoose, { mongo } from "mongoose";

const connectDB =async () =>{
    try{
        const connectd = await mongoose.connect(process.env.CONNECTION_STRING)
        console.log(`Database connected successfully ${connectd.connection.name}`)
    } catch (err){
        console.log(err)
        process.exit(1)
    }
}

export default connectDB;