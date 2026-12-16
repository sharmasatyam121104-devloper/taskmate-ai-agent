import { Router } from "express";
import checkAuth from "../../middeleware/auth.middleware.js";
import { createNote, deleteNotesBYId, getAllNotes, getNotesById, searchNotes, updateNotesById } from "./notes.controller.js";

const NotesRouter = Router()

NotesRouter.use(checkAuth)

NotesRouter.post('/', createNote)
NotesRouter.get('/all-notes', getAllNotes)
NotesRouter.get("/search", searchNotes);
NotesRouter.get('/:id', getNotesById)
NotesRouter.put('/:id', updateNotesById)
NotesRouter.put('/:id/archive', deleteNotesBYId)



export default NotesRouter;