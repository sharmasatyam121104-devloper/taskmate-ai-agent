import { createNoteService, getAllNotesService, getNotesByIdService, updateNotesByIdService, deleteNotesByIdService, searchNotesService } from "./notes.service.js";

export const createNote = async (req: any, res: any) => {
    try {
        const result = await createNoteService(req.body, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during create note: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const getAllNotes = async (req: any, res: any) => {
    try {
        const result = await getAllNotesService(req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during fetching notes: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const getNotesById = async (req: any, res: any) => {
    try {
        const result = await getNotesByIdService(req.params.id, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during fetching note: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const updateNotesById = async (req: any, res: any) => {
    try {
        const result = await updateNotesByIdService(req.params.id, req.body, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during updating note: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const deleteNotesBYId = async (req: any, res: any) => {
    try {
        const result = await deleteNotesByIdService(req.params.id, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during deleting note: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const searchNotes = async (req: any, res: any) => {
    try {
        const result = await searchNotesService(req.query.search, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during searching notes: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};
