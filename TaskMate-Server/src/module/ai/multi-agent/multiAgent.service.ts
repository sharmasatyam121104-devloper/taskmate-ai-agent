import { bossAgent } from "./boss.agent.js";

export const multiAgentChatService = async (prompt: string, userId: string)=>{
    const data = await bossAgent(prompt, userId)
    return { status: 200, body: { success: true, message: "Multi agent chat response get successfully", data } };
}