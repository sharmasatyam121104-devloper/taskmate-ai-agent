import { Request, Response } from "express";
import UserModel from "./user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const signup = async(req: Request, res: Response)=>{
    try {
        const {fullname, email, password} = req.body;
        if (!fullname || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        const hashPassword = bcrypt.hashSync(password, 12)
        const user = await UserModel.create({fullname, email, password: hashPassword})
        const { password: _, ...safeUser } = user.toObject();

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: safeUser
        });
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during the signup: ERROR: ${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during the signup: ERROR: ${error.message}`
            })
        }    
    }
}

export const login = async(req: Request, res: Response)=>{
    try {
        const {email, password} = req.body;
        if ( !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }
        
        const isUserexists = await UserModel.findOne({email}).select("+password")
        if (!isUserexists) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            isUserexists.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const token = jwt.sign({ userId: isUserexists._id.toString(), email }, process.env.JWT_SECRET!, {expiresIn: "7d"})
        const { password: _, ...safeUser } = isUserexists.toObject();
        // console.log(safeUser)

        res.cookie("TMAT", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        });

        return res.status(200).json({
            success: true,
            message: "User login successfully",
            user: safeUser
        });
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during the login: ERROR: ${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during the login: ERROR: ${error.message}`
            })
        }    
    }
}


export const logout = async(req: Request, res: Response)=>{
    try {
        // console.log("Before logout:", req.cookies.TMAT);

        res.clearCookie("TMAT", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/"
        });

        // console.log("After logout:", req.cookies.TMAT);

        return res.status(200).json({
            success: true,
            message: "User logout successfully",
            user: null
        });
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during the logot: ERROR: ${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during the logout: ERROR: ${error.message}`
            })
        }    
    }
}


export const me = async(req: Request, res: Response)=>{
    try {
        const me = await UserModel.findOne({email: req.user?.email})

        return res.status(200).json({
            success: true,
            message: "User profile fetch successfully",
            user: me
        });
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during the fetching me: ERROR: ${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during the fetching me: ERROR: ${error.message}`
            })
        }    
    }
}

