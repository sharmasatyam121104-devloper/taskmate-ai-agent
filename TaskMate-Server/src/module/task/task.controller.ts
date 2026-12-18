import { createTaskService, fetchAllTaskService, fetchTaskByIdService, updateTaskService, deleteTaskService, searchTasksService } from "./task.service.js";

export const createTask = async (req: any, res: any) => {
    try {
        const result = await createTaskService(req.body, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during create task: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const fetchAllTask = async (req: any, res: any) => {
    try {
        const result = await fetchAllTaskService(req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during fetching tasks: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const fetchTaskById = async (req: any, res: any) => {
    try {
        const result = await fetchTaskByIdService(req.params.id, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during fetching task: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const updateTask = async (req: any, res: any) => {
    try {
        const result = await updateTaskService(req.params.id, req.body, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during updating task: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const deleteTask = async (req: any, res: any) => {
    try {
        const result = await deleteTaskService(req.params.id, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during deleting task: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};

export const searchTasks = async (req: any, res: any) => {
    try {
        const result = await searchTasksService(req.query.search, req.user?.userId);
        return res.status(result.status).json(result.body);
    } 
    catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Something went wrong";
        const finalMessage = `Error occurred during searching tasks: ${errorMessage}`;
        console.log(finalMessage);
        return res.status(500).json({ success: false, message: finalMessage });
    }
};
