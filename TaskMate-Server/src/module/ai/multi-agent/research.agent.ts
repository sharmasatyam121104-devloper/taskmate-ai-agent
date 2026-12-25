import { runAgentLoop } from "./runLoop.js";
import { researchTools } from "./tools/research.tool.js";
import { researchFunctions } from "./functions/research.function.js";
import { RESEARCH_SYSTEM_PROMPT } from "./prompts/research.prompt.js";

export const researchAgent = async (prompt: string, userId: string)=>{
    const messages: any[] = [
        {role: "system", content: RESEARCH_SYSTEM_PROMPT},
        {role: "user", content: prompt}
    ];

    const data = await runAgentLoop(messages, userId, researchTools, researchFunctions, 2)
    return data;
}