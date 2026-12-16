import { Model, model, Schema, Types } from "mongoose";

interface TaskInterface {
    _id: Types.ObjectId
    title: string
    description: string
    dueDate: Date
    priority: "low" | "medium" | "high"
    status: "todo" | "inProgress" | "completed"
    createdBy: Types.ObjectId
    createdAt: Date
    updatedAt: Date
}

const taskSchema = new Schema<TaskInterface>({

    title: {
        type: String,
        required: true,
        trim: true,
        uppercase: true,
        unique: true
    },
    description: {
        type: String,
        default: null
    },
    dueDate: {
        type: Date,
        required: true
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        required: true
    },
    status: {
        type: String,
        enum: ["todo", "inProgress", "completed"],
        default: "todo"
    },
    createdBy: {
        type: Types.ObjectId,
        ref: "User",
        required: true
    }

},{timestamps: true})

const TaskModel: Model<TaskInterface> = model<TaskInterface>("Task", taskSchema)

export default TaskModel;