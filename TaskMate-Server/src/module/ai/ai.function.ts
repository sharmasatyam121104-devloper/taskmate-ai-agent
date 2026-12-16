import { createNoteService, deleteNotesByIdService, getAllNotesService, getNotesByIdService, searchNotesService, updateNotesByIdService } from "../notes/notes.service.js"
import { createTaskService, deleteTaskService, fetchAllTaskService, searchTasksService, updateTaskService } from "../task/task.service.js"
import { meService } from "../user/user.service.js"


type FunctionType = (args: any, userId: string) => Promise<any>

export const functions: Record<string, FunctionType> = {

  meService: async (args, userId) => meService(userId),

  createNoteService: async (args, userId) => createNoteService(args, userId),
  deleteNotesByIdService: async (args, userId) => deleteNotesByIdService(args.id, userId),
  getAllNotesService: async (args, userId) => getAllNotesService(userId),
  getNotesByIdService: async (args, userId) => getNotesByIdService(args.id, userId),
  searchNotesService: async (args, userId) => searchNotesService(args.query, userId),
  updateNotesByIdService: async (args, userId) => updateNotesByIdService(args.id, args.data, userId),

  createTaskService: async (args, userId) => createTaskService(args, userId),
  deleteTaskService: async (args, userId) => deleteTaskService(args.id, userId),

  fetchAllTaskService: async (args, userId) => fetchAllTaskService(userId),
  searchTasksService: async (args, userId) => searchTasksService(args.query, userId),
  updateTaskService: async (args, userId) => updateTaskService(args.id, args.data, userId),
};
