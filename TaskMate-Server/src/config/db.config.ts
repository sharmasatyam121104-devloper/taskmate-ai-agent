import dotenv from "dotenv"
dotenv.config()

import mongoose from "mongoose"

const connectDB = async()=>{
    try {
        const mongoDBUrl= process.env.MONGO_URL
        const dbName = process.env.DB_NAME

        if(!mongoDBUrl || !dbName){
            throw new Error("Env variables are not configured for db")
        }

        const urlString = `${mongoDBUrl}/${dbName}`

        await mongoose.connect(urlString)

        console.log(`DB Connceted: ${dbName}`)
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur durings DB connction, ERROR:${error.message}`)    
            process.exit(1)
        }
    }
}

export default connectDB;