import Groq from "groq-sdk";
import { tools } from "./ai.tool.js";
import { AGENT_SYSTEM_PROMPT } from "./prompts/agent.prompt.js";
import { functions } from "./ai.function.js";

const apiKey = process.env.GROQ_API_KEY
if(!apiKey){
    console.log("AI api key is not configured in env file.")
}

const client = new Groq({apiKey})
const pendingDelete: any = {}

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
    "हाँ डिलीट कर do",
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

const CANCEL_PHRASES: string[] = [
    "no",
    "nahi",
    "nahin",
    "cancel",
    "cancel kar do",
    "rehne do",
    "mat karo",
    "nahi karna",
    "ruk jao",
    "stop",
    "नहीं",
    "रहने दो",
    "मत करो"
];

const runAgentLoop = async (messages: any[], userId: string)=>{
    let data;

    for(let step = 0; step < 5; step++){
        const result = await client.chat.completions.create({
            model: `openai/gpt-oss-120b`,
            messages: messages,
            tools: tools
        })

        const agentMessage = result.choices[0].message
        const tool = agentMessage.tool_calls?.[0]

        if(!tool){
            data = agentMessage?.content || ""
            break;
        }

        if(tool){
            const functionName = tool?.function.name as keyof typeof functions
            const args = JSON.parse(tool?.function.arguments || "{}")

            if(functionName.includes("delete")){
                messages.push(agentMessage)
                pendingDelete[userId] = {functionName, args, time: Date.now(), messages, toolId: tool.id}
                data = `Are you sure...you want to delete it, then type "yes", "ha" `
                break;
            }

            const functionResult = await functions[functionName](args, userId)

            messages.push(agentMessage)
            messages.push({
                role: "tool",
                tool_call_id: tool.id,
                content: JSON.stringify(functionResult.body.data)
            })
        }
    }

    return data;
}

export const aiAgentChatService = async(prompt: string, userId: string)=>{
    let data;

    const normalisedPrompt = prompt.toLocaleLowerCase()
        .trim()
        .replace(/[.,!?।]/g, "")
        .replace(/\s+/g, " ");

    if(CONFIRMATION_PHRASES.includes(normalisedPrompt)){
        if(pendingDelete[userId]){
            const pending = pendingDelete[userId]
            const timeDifference = Date.now() - pending.time

            if(timeDifference > 60*1000){
                data ="Time over, please say delete again"
                delete pendingDelete[userId]
            }
            else if(functions[pending.functionName]){
                const result = await functions[pending.functionName](pending.args, userId)

                const messages = pending.messages
                messages.push({
                    role: "tool",
                    tool_call_id: pending.toolId,
                    content: JSON.stringify(result.body.data)
                })
                delete pendingDelete[userId]

                data = await runAgentLoop(messages, userId)
            }
            else{
                data = "function not found"
                delete pendingDelete[userId]
            }
            return { status: 200, body: { success: true, message: "Ai chat response get  successfully", data } };
        }
    }

    if(CANCEL_PHRASES.includes(normalisedPrompt) && pendingDelete[userId]){
        delete pendingDelete[userId]
        data = "Theek hai, delete cancel kar diya."
        return { status: 200, body: { success: true, message: "Ai chat response get  successfully", data } };
    }

    delete pendingDelete[userId]

    const messages: any[] = [
        {role: "system", content: AGENT_SYSTEM_PROMPT},
        {role: "user", content: prompt}
    ];

    data = await runAgentLoop(messages, userId)

    return { status: 200, body: { success: true, message: "Ai chat response get  successfully", data } };
}