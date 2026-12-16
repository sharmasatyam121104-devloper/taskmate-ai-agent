import { Request, Response } from "express";
import NoteModel from "./notes.model.js";

export const createNote = async(req: Request, res: Response)=>{
    try {
        const {title, description, content } = req.body;
        const userId = req.user?.userId

        const note = await NoteModel.create({title, description, content, createdBy: userId})

        return res.status(200).json({
            success: true,
            message: "Notes created successfully",
            data: note
        });

    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during create note, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during create note, Error:${error.message}`
            })
        }
    }
}

export const getAllNotes = async(req: Request, res: Response)=>{
    try {
        const userId = req.user?.userId

        const notes = await NoteModel.find({
            createdBy: userId,
            status: { $ne: "archived" }
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Notes fetched successfully",
            count: notes.length,
            data: notes
        });
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during fetching all note, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during fetching all note, Error:${error.message}`
            })
        }
    }
}

export const getNotesById = async(req: Request, res: Response)=>{
    try {
        const id = req.params.id
        if (!id || typeof id !== "string") {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Note ID is required"
            });
        }
        const note = await NoteModel.findOne({_id: id, createdBy: req.user?.userId, status: {$ne: "archived"}})
        if (!note) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Note not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notes created successfully",
            data: note
        });
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during fetching note, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during fetching note, Error:${error.message}`
            })
        }
    }
}

export const updateNotesById = async(req: Request, res: Response)=>{
    try {
        const { description, content } = req.body;
        const id = req.params.id;

        if (!id || typeof id !== "string") {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Note ID is required"
            });
        }

        const status = "updated"

        const notes = await NoteModel.findOneAndUpdate(
            {
                _id: id,
                createdBy: req.user!.userId,
                status: { $ne: "archived" }
            },
            { description, content, status },
            { returnDocument: "after", runValidators: true }
        );

        if (!notes) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Note not found or already archived"
            });
        }

        return res.status(200).json({
            success: true,
            data: notes,
            message: "Note updated successfully"
        });
    
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during update note, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during update note, Error:${error.message}`
            })
        }
    }
}

export const deleteNotesBYId = async(req: Request, res: Response)=>{
    try {
        const id = req.params.id;

        if (!id || typeof id !== "string") {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Note ID is required"
            });
        }

        const notes = await NoteModel.findOneAndUpdate(
            {
                _id: id,
                createdBy: req.user!.userId,
                status: { $ne: "archived" }
            },
            {
                $set: { status: "archived" }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!notes) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Note not found or already archived"
            });
        }

        return res.status(200).json({
            success: true,
            data: notes,
            message: "Note archived successfully"
        });
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during deleting note, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during deleting note, Error:${error.message}`
            })
        }
    }
}

export const searchNotes = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.userId;
        const search = req.query.search;

        if (!userId) {
            return res.status(401).json({
                success: false,
                data: null,
                message: "Unauthorized user"
            });
        }

        if (!search || typeof search !== "string") {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Search query is required"
            });
        }

        const notes = await NoteModel.find({
            createdBy: userId,
            status: { $ne: "archived" },
            $or: [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } }
            ]
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Search results fetched successfully",
            count: notes.length,
            data: notes
        });

    } catch (error) {
        console.error("Error searching notes:", error);

        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error"
        });
    }
};