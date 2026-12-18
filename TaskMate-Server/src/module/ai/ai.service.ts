import Groq from "groq-sdk";
import { tools } from "./ai.tool.js";
import { functions } from "./ai.function.js";
import { ASSISTANT_SYSTEM_PROMPT } from "./prompts/assistant.prompt.js";

const apiKey = process.env.GROQ_API_KEY
if(!apiKey){
    console.log("AI api key is not configured in env file.")
}

const client = new Groq({apiKey})
const pendingDelete: any = {};


export const CONFIRMATION_PHRASES: string[] = [

    // English
    "yes",
    "yeah",
    "yep",
    "sure",
    "absolutely",
    "definitely",
    "confirm",
    "confirmed",
    "i confirm",
    "i am sure",
    "i'm sure",
    "yes i'm sure",
    "go ahead",
    "do it",
    "yes do it",
    "yes please",
    "proceed",
    "delete it",
    "remove it",
    "yes delete it",
    "yes remove it",

    // Hindi (Roman)
    "haan",
    "han",
    "ha",
    "haa",
    "haan ji",
    "ji haan",
    "bilkul",
    "zaroor",
    "pakka",
    "pakka hai",
    "confirm hai",
    "kar do",
    "kar dijiye",
    "haan kar do",
    "haan kar dijiye",
    "abhi kar do",
    "delete kar do",
    "delete karo",
    "hata do",
    "mita do",
    "haan delete kar do",
    "haan hata do",
    "pakka delete karo",
    "pakka delete kar do",

    // Hindi (Devanagari)
    "हाँ",
    "हां",
    "जी हाँ",
    "हाँ जी",
    "बिल्कुल",
    "ज़रूर",
    "जरूर",
    "पक्का",
    "पक्का है",
    "कर दो",
    "हाँ कर दो",
    "अभी कर दो",
    "डिलीट कर दो",
    "डिलीट करो",
    "हटा दो",
    "मिटा दो",
    "हाँ हटा दो",
    "हाँ डिलीट कर दो",
    "पक्का डिलीट करो",

    // Hinglish
    "yes kar do",
    "haan sure",
    "haan bilkul",
    "haan bhai kar do",
    "yes bhai",
    "ok kar do",
    "delete karna hai",
    "remove kar do",
    "yes delete kar do",
    "confirm kar do",
    "haan confirm hai",
    "haan proceed karo"
];


export const aiChatService = async (prompt: string, userId: string) => {
        let data = ""

        const normalisedPrompt = prompt.toLocaleLowerCase()
        .trim()
        .replace(/[.,!?।]/g, "")
        .replace(/\s+/g, " ");

        if(CONFIRMATION_PHRASES.includes(normalisedPrompt)){
            if(pendingDelete[userId]){
                const functionName = pendingDelete[userId].functionName
                const args = pendingDelete[userId].args
                const timeDifference = Date.now() - pendingDelete[userId].time

                if(timeDifference > 60*1000){
                    data ="Time over, please say delete again"
                    delete pendingDelete[userId]
                }
                else if(functions[functionName] ){
                    const result = await functions[functionName](args, userId)
                    data = result.body.data
                    delete pendingDelete[userId]
                }
                else{
                    data = "function not found"
                }
                return { status: 200, body: { success: true, message: "Ai chat response get  successfully", data } };
            }
        }

        const result = client.chat.completions.create({
            model: `openai/gpt-oss-120b`,
            messages: [{role: "system", content: ASSISTANT_SYSTEM_PROMPT},{role: "user", content: prompt}],
            tools: tools
        })

        const assistentMessage = (await result).choices[0].message
        const tool = assistentMessage.tool_calls?.[0]
        if(!tool){
            data = assistentMessage?.content || "" 
        }
        if(tool){
            const functionName = tool.function.name as keyof typeof functions
            const args = JSON.parse(tool.function.arguments || "{}")
            if(!functionName.includes("delete")){     
                const result = await functions[functionName](args, userId)
                data = result.body.data
            }
            if(functionName.includes("delete")){
                pendingDelete[userId] = {functionName, args, time: Date.now()}
                data = `Are you sure...you want to delte it, then type "yes", "ha" `
            }
        }

  return { status: 200, body: { success: true, message: "Ai chat response get  successfully", data } };
};



