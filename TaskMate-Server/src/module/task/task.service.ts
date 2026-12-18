import TaskModel from "./task.model.js";

export const createTaskService = async (data: any, userId: any) => {
  if (!data.title || !data.description || !data.dueDate || !data.priority) {
    return { status: 400, body: { success: false, data: null, message: "All fields are required" } };
  }
  
  if (data.priority !== "low" && data.priority !== "medium" && data.priority !== "high") {
    return { status: 400, body: { success: false, data: null, message: "Invalid priority. Use low, medium or high" } };
  }

  const task = await TaskModel.create({
    title: data.title,
    description: data.description,
    dueDate: data.dueDate,
    priority: data.priority,
    createdBy: userId
  });

  return { status: 200, body: { success: true, message: "Task created successfully", data: task } };
};

export const fetchAllTaskService = async (userId: any) => {
  const tasks = await TaskModel.find({ createdBy: userId });

  return { status: 200, body: { success: true, length: tasks.length, message: "Tasks fetched successfully", data: tasks } };
};

export const fetchTaskByIdService = async (id: any, userId: any) => {
  if (!id) {
    return { status: 400, body: { success: false, data: null, message: "Task ID is required" } };
  }

  const task = await TaskModel.findOne({ _id: id, createdBy: userId });
  if (!task) {
    return { status: 404, body: { success: false, data: null, message: "Task not found" } };
  }

  return { status: 200, body: { success: true, message: "Task fetched successfully", data: task } };
};

export const updateTaskService = async (id: any, data: any, userId: any) => {
  if (!id) {
    return { status: 400, body: { success: false, data: null, message: "Task ID is required" } };
  }

  if (!data.description || !data.dueDate || !data.priority || !data.status) {
      return {
          status: 400,
          body: {
              success: false,
              data: null,
              message: "All fields are required"
          }
      };
  }

  const task = await TaskModel.findOneAndUpdate(
    { _id: id, createdBy: userId },
    { description: data.description, dueDate: data.dueDate, priority: data.priority, status: data.status },
    { returnDocument: "after", runValidators: true }
  );

  if (!task) {
    return { status: 404, body: { success: false, data: null, message: "Task not found" } };
  }

  return { status: 200, body: { success: true, message: "Task updated successfully", data: task } };
};

export const deleteTaskService = async (id: any, userId: any) => {
  if (!id) {
    return { status: 400, body: { success: false, data: null, message: "Task ID is required" } };
  }

  const task = await TaskModel.findOneAndDelete({ _id: id, createdBy: userId });
  if (!task) {
    return { status: 404, body: { success: false, data: null, message: "Task not found" } };
  }

  return { status: 200, body: { success: true, message: "Task deleted successfully", data: task } };
};

export const searchTasksService = async (search: any, userId: any) => {
  if (!search) {
    return { status: 400, body: { success: false, data: null, message: "Search query is required" } };
  }

  const tasks = await TaskModel.find({
    createdBy: userId,
    $or: [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } }
    ]
  }).sort({ createdAt: -1 });

  return { status: 200, body: { success: true, count: tasks.length, message: "Tasks fetched successfully", data: tasks } };
};

export const filterTasksService = async (priority: any, status: any, userId: any) => {
  const filter: any = { createdBy: userId };
  if (priority) {
    filter.priority = priority;
  }

  if (status) {
    filter.status = status;
  }

  const tasks = await TaskModel.find(filter).sort({ dueDate: 1 });

  return { status: 200, body: { success: true, count: tasks.length, message: "Tasks filtered successfully", data: tasks } };
};
