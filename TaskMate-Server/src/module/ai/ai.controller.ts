import { Request, Response } from "express";
import dotenv from "dotenv"
import { aiAgentChatService } from "./ai.agent.js";
import { aiChatService } from "./ai.assistent.js";
import { multiAgentChatService } from "./multi-agent/multiAgent.service.js";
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


export const aiAgentChat = async(req: Request, res: Response)=>{
    try {

        const { prompt } = req.body 
        if (!prompt) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "prompt filed is require."
            });
        }

        const result = await aiAgentChatService(prompt, req.user?.userId!)
        return res.status(result.status).json(result.body);

    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occurred during ai-agent chat, Error:${error.message}`)
            res.status(500).json({
                success: false,
                data: null,
                message: `Error occurred during ai-agent chat, Error:${error.message}`
            })
        }
    }
}

export const multiAiAgentChat = async(req: Request, res: Response)=>{
    try {

        const { prompt } = req.body 
        if (!prompt) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "prompt filed is require."
            });
        }

        const result = await multiAgentChatService(prompt, req.user?.userId!)
        return res.status(result.status).json(result.body);

    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occurred during multi-ai-agent chat, Error:${error.message}`)
            res.status(500).json({
                success: false,
                data: null,
                message: `Error occurred during multi-ai-agent chat, Error:${error.message}`
            })
        }
    }
}