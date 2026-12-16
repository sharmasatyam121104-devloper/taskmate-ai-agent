import { Router } from "express";
import checkAuth from "../../middeleware/auth.middleware.js";
import { createTask, deleteTask, fetchAllTask, fetchTaskById, searchTasks, updateTask } from "./task.controller.js";

const TaskRouter = Router()

TaskRouter.use(checkAuth)

TaskRouter.post('/', createTask)
TaskRouter.get('/', fetchAllTask)
TaskRouter.get('/search', searchTasks)
TaskRouter.get('/:id', fetchTaskById)
TaskRouter.put('/:id', updateTask)
TaskRouter.delete('/:id', deleteTask)

export default TaskRouter;