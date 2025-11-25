import mongoose from "mongoose"

const connectDB = async (DB_URL) => {
    try {
        mongoose.connect(DB_URL).then(()=>{
            console.log("Database connected!")
        })
    } catch (error) {
        console.log("Database connection error: ", error)
    }
}

export default connectDB;