import { runAgentLoop } from "./runLoop.js";
import { tasksTools } from "./tools/tasks.tool.js";
import { tasksFunctions } from "./functions/tasks.function.js";
import { TASKS_SYSTEM_PROMPT } from "./prompts/tasks.prompt.js";

export const tasksAgent = async (prompt: string, userId: string)=>{
    const messages: any[] = [
        {role: "system", content: TASKS_SYSTEM_PROMPT},
        {role: "user", content: prompt}
    ];

    const data = await runAgentLoop(messages, userId, tasksTools, tasksFunctions, 5, ["createTaskService"])
    return data;
}