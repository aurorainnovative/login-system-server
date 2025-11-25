import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors"
import connectDB from "./database/connectDB.js";
import userRouter from "./routes/user.route.js";

const app = express();

app.use(cors());
app.use(express.json());

const DB_URL = process.env.MONGO_URI || "";

connectDB(DB_URL);

app.use("/user", userRouter)

app.listen(8000, ()=> {
    console.log("Server Running!")
})