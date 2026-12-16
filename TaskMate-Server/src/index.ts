import connectDB from "./config/db.config.js"
connectDB()

import express, { Request, Response } from "express"
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

import cookieParser from "cookie-parser";
app.use(cookieParser())

import cors from "cors";
app.use(cors({origin: "*"}))

import morgan from "morgan"
app.use(morgan("dev"))



import UserRouter from "./module/user/user.route.js"
import NotesRouter from "./module/notes/notes.route.js"
import TaskRouter from "./module/task/task.route.js"
import AiRouter from "./module/ai/ai.route.js"
app.use('/user', UserRouter)
app.use('/notes', NotesRouter)
app.use('/task', TaskRouter)
app.use('/ai-chat', AiRouter)

app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: "Route not found. Please check endpoints."
    });
});

app.listen(8085,()=>{
    console.log(`Your server is running on 8085`)
})