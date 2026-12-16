import { Request, Response } from "express";
import TaskModel from "./task.model.js";

export const createTask = async(req: Request, res: Response)=>{
    try {
        const {title, description, dueDate, priority } = req.body;
        if (!title || !description || !dueDate || !priority) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "All fields are required"
            });
        }

        if (!["low", "medium", "high"].includes(priority)) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Invalid priority. Use low, medium or high"
            });
        }

        const userId = req.user?.userId

        const task = await TaskModel.create({title, description, dueDate, priority, createdBy: userId})

        return res.status(200).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during create task, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during create task, Error:${error.message}`
            })
        }
    }
}

export const fetchAllTask = async(req: Request, res: Response)=>{
    try {
        const userId = req.user?.userId

        const tasks = await TaskModel.find({createdBy: userId})

        return res.status(200).json({
            success: true,
            length: tasks.length,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during fetching all task, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during fetching all task, Error:${error.message}`
            })
        }
    }
}

export const fetchTaskById = async(req: Request, res: Response)=>{
    try {
        const userId = req.user?.userId
        const id = req.params.id
        if (!id || typeof id !== "string") {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Note ID is required"
            });
        }

        const task = await TaskModel.findOne({_id: id, createdBy: userId})
        if (!task) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task fetched successfully",
            data: task
        });

    } 
    catch (error) {
        if(error instanceof Error){
            console.log(`Error occur during fetching  task, Error:${error.message}`)
            res.status(500).json({
                sucess: false,
                data: null,
                message: `Error occur during fetching task, Error:${error.message}`
            })
        }
    }
}

export const updateTask = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.userId;
        const id = req.params.id;
        const {  description, dueDate, priority, status } = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Task ID is required"
            });
        }

        const task = await TaskModel.findOneAndUpdate(
            { _id: id, createdBy: userId },
            {  description, dueDate, priority, status },
            { returnDocument: "after", runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        console.error("Error updating task:", error);
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error"
        });
    }
};


export const deleteTask = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.userId;
        const id = req.params.id;

        if (!id) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Task ID is required"
            });
        }

        const task = await TaskModel.findOneAndDelete({
            _id: id,
            createdBy: userId
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully",
            data: task
        });

    } catch (error) {
        console.error("Error deleting task:", error);
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error"
        });
    }
};


export const searchTasks = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.userId;
        const search = req.query.search;

        if (!search || typeof search !== "string") {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Search query is required"
            });
        }

        const tasks = await TaskModel.find({
            createdBy: userId,
            $or: [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ]
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: tasks.length,
            message: "Tasks fetched successfully",
            data: tasks
        });

    } catch (error) {
        console.error("Error searching tasks:", error);
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error"
        });
    }
};


export const filterTasks = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.userId;
        const { priority, status } = req.query;

        const filter: any = {
            createdBy: userId
        };

        if (priority) {
            filter.priority = priority;
        }

        if (status) {
            filter.status = status;
        }

        const tasks = await TaskModel.find(filter)
            .sort({ dueDate: 1 });

        return res.status(200).json({
            success: true,
            count: tasks.length,
            message: "Tasks filtered successfully",
            data: tasks
        });

    } catch (error) {
        console.error("Error filtering tasks:", error);
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error"
        });
    }
};