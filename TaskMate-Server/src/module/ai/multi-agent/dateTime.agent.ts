import { dateTimeFunctions } from "./functions/dateTime.function.js";
import { DATE_TIME_SYSTEM_PROMPT } from "./prompts/dateTime.prompt.js";
import { runAgentLoop } from "./runLoop.js";
import { dateTimeTools } from "./tools/dateTime.tool.js";

export const dateTimeAgent = async(prompt: string, userId: string)=>{
    const messages: any[] = [
        {role: "system", content: DATE_TIME_SYSTEM_PROMPT},
        {role: "user", content: prompt}
    ];

    const data = await runAgentLoop(messages, userId, dateTimeTools, dateTimeFunctions)
    return data;
}