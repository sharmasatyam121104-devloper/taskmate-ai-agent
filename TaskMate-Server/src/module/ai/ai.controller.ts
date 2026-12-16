import { Request, Response } from "express";
import { functions } from "./ai.function.js";
import dotenv from "dotenv"
import Groq from "groq-sdk";
import { tools } from "./ai.tool.js";
import { aiChatService } from "./ai.service.js";
dotenv.config()

export const aiChat = async(req: Request, res: Response)=>{
    try {

        const { prompt } = req.body 
        if (!prompt) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "prompt filed is require."
            });
        }

        const result = await aiChatService(prompt, req.user?.userId!)
        return res.status(result.status).json(result.body);

    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occurred during ai chat, Error:${error.message}`)
            res.status(500).json({
                success: false,
                data: null,
                message: `Error occurred during ai chat, Error:${error.message}`
            })
        }
    }
}