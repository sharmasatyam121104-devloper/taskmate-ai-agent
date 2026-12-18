import Groq from "groq-sdk";
import { tools } from "./ai.tool.js";
import { functions } from "./ai.function.js";
import { ASSISTANT_SYSTEM_PROMPT } from "./prompts/assistant.prompt.js";

const apiKey = process.env.GROQ_API_KEY
if(!apiKey){
    console.log("AI api key is not configured in env file.")
}

const client = new Groq({apiKey})

export const aiChatService = async (prompt: string, userId: string) => {

        const result = client.chat.completions.create({
            model: `openai/gpt-oss-120b`,
            messages: [{role: "system", content: ASSISTANT_SYSTEM_PROMPT},{role: "user", content: prompt}],
            tools: tools
        })

        const assistentMessage = (await result).choices[0].message
        const tool = assistentMessage.tool_calls?.[0]
        let data = ""
        if(!tool){
            data = assistentMessage?.content || "" 
        }
        if(tool){
            const functionName = tool.function.name as keyof typeof functions
            const args = JSON.parse(tool.function.arguments || "{}")
            data = await functions[functionName](args, userId)
        }

  return { status: 200, body: { success: true, message: "Ai chat response get  successfully", data } };
};



