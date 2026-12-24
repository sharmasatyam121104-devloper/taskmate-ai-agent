import { runAgentLoop } from "./runLoop.js";
import { bossTools } from "./tools/boss.tool.js";
import { BOSS_SYSTEM_PROMPT } from "./prompts/boss.prompt.js";
import { notesAgent } from "./notes.agent.js";
import { tasksAgent } from "./tasks.agent.js";
import { researchAgent } from "./research.agent.js";
import { dateTimeAgent } from "./dateTime.agent.js";

const bossFunctions: any = {
    callNotesAgent: async (args: any, userId: string)=>{
        return await notesAgent(args.prompt, userId)
    },
    callTasksAgent: async (args: any, userId: string)=>{
        return await tasksAgent(args.prompt, userId)
    },
    callResearchAgent: async (args: any, userId: string)=>{
        return await researchAgent(args.prompt, userId)
    },
    callDateTimeAgent: async (args: any, userId: string)=>{
        return await dateTimeAgent(args.prompt, userId)
    }
}

export const bossAgent = async (prompt: string, userId: string)=>{
    const messages: any[] = [
        {role: "system", content: BOSS_SYSTEM_PROMPT},
        {role: "user", content: prompt}
    ];

    const data = await runAgentLoop(messages, userId, bossTools, bossFunctions)
    return data;
}