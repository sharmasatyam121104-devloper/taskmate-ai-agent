import { createTaskService, deleteTaskService, fetchAllTaskService, searchTasksService, updateTaskService } from "../../../task/task.service.js"

type FunctionType = (args: any, userId: string) => Promise<any>

export const tasksFunctions: Record<string , FunctionType> = {
  createTaskService: async (args, userId) => createTaskService(args, userId),
  deleteTaskService: async (args, userId) => deleteTaskService(args.id, userId),

  fetchAllTaskService: async (args, userId) => fetchAllTaskService(userId),
  searchTasksService: async (args, userId) => searchTasksService(args.query, userId),
  updateTaskService: async (args, userId) => updateTaskService(args.id, args.data, userId),
}