export const tasksTools = [
  {
    type: "function",
    function: {
      name: "createTaskService",
      description: "Create a new task for the user. Only title is required.",
      parameters: {
        type: "object",
        properties: {
          title: { type: "string", description: "Title of the task" },
          description: { type: "string", description: "Description of the task. Optional, do not send if user did not give it" },
          dueDate: { type: "string", description: "Due date in YYYY-MM-DD format, example 2026-12-19. Optional, do not send if user did not give it. Never guess it" },
          priority: { type: "string", enum: ["low", "medium", "high"], description: "Priority of the task. Use medium if user did not tell it" }
        },
        required: ["title"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "deleteTaskService",
      description: "Delete a task by its id",
      parameters: {
        type: "object",
        properties: {
          id: { type: "string", description: "Mongo id of the task. Do not send title in id" }
        },
        required: ["id"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "fetchAllTaskService",
      description: "Get all tasks of the logged in user",
      parameters: {
        type: "object",
        properties: {},
        required: []
      }
    }
  },
  {
    type: "function",
    function: {
      name: "searchTasksService",
      description: "Search tasks by a text query",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string", description: "Text to search in tasks" }
        },
        required: ["query"]
      }
    }
  },
  {
    type: "function",
    function: {
      name: "updateTaskService",
      description: "Update a task by its id. Title cannot be updated. Only description, dueDate, priority and status can be updated.",
      parameters: {
        type: "object",
        properties: {
          id: { type: "string", description: "Mongo id of the task. Do not send title in id" },
          data: {
            type: "object",
            description: "Fields to update",
            properties: {
              description: { type: "string", description: "New description of the task" },
              dueDate: { type: "string", description: "Due date in YYYY-MM-DD format, example 2026-12-19" },
              priority: { type: "string", enum: ["low", "medium", "high"], description: "Priority of the task" },
              status: { type: "string", enum: ["todo", "inProgress", "completed"], description: "New status of the task" },
            }
          }
        },
        required: ["id", "data"]
      }
    }
  }
]