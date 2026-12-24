import { createNoteService, deleteNotesByIdService, getAllNotesService, getNotesByIdService, searchNotesService, updateNotesByIdService } from "../../../notes/notes.service.js"

type FunctionType = (args: any, userId: string) => Promise<any>

export const notesFunctions: Record<string, FunctionType>  = {
    createNoteService: async (args, userId) => createNoteService(args, userId),
    deleteNotesByIdService: async (args, userId) => deleteNotesByIdService(args.id, userId),
    getAllNotesService: async (args, userId) => getAllNotesService(userId),
    getNotesByIdService: async (args, userId) => getNotesByIdService(args.id, userId),
    searchNotesService: async (args, userId) => searchNotesService(args.query, userId),
    updateNotesByIdService: async (args, userId) => updateNotesByIdService(args.id, args.data, userId),
}