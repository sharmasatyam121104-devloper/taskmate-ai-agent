import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import { IUserPayload } from "../types/express.js";

const checkAuth = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const token = req.cookies.TMAT
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token not found...Authentication required. Please login."
            });
        }

        const decoded = await jwt.verify(token, process.env.JWT_SECRET!) as IUserPayload
        if(!decoded){
            return res.status(401).json({
                success: false,
                message: "Invalid Token, Please login."
            });
        }

        req.user = decoded;
        next()
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Errours ocuurs during the auth middleware. ERROR:${error.message}`)

            return res.status(401).json({
                success: false,
                message: "Authentication required. Please login."
            });
        }    
    }
}

export default checkAuth;