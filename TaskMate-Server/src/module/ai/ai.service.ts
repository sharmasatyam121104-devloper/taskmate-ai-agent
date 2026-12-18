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
    "yup",
    "sure",
    "okay",
    "ok",
    "alright",
    "fine",
    "absolutely",
    "definitely",
    "of course",
    "go ahead",
    "do it",
    "do it now",
    "yes do it",
    "yes please",
    "please do",
    "proceed",
    "proceed now",
    "confirm",
    "confirmed",
    "i confirm",
    "i agree",
    "i approve",
    "approved",
    "that's correct",
    "that's right",
    "correct",
    "exactly",
    "sounds good",
    "looks good",
    "all good",
    "no problem",
    "no worries",
    "make it happen",
    "go for it",
    "do that",
    "please proceed",
    "i am sure",
    "i'm sure",
    "yes i'm sure",
    "yes i'm certain",
    "i want to do it",
    "delete it",
    "remove it",
    "yes delete it",
    "yes remove it",

    // Hindi (Roman)
    "haan",
    "ha",
    "haa",
    "han",
    "haan ji",
    "ji haan",
    "bilkul",
    "zaroor",
    "pakka",
    "kar do",
    "kar dijiye",
    "haan kar do",
    "haan kar dijiye",
    "abhi kar do",
    "abhi karo",
    "kar sakte ho",
    "theek hai",
    "thik hai",
    "accha",
    "achha",
    "sahi hai",
    "manzoor hai",
    "meri taraf se haan",
    "main sahmat hoon",
    "confirm hai",
    "delete kar do",
    "hata do",
    "mita do",
    "haan delete kar do",
    "haan hata do",
    "pakka delete karo",

    // Hindi (Devanagari)
    "हाँ",
    "हां",
    "जी हाँ",
    "हाँ जी",
    "बिल्कुल",
    "ज़रूर",
    "जरूर",
    "पक्का",
    "ठीक है",
    "ठीक हैं",
    "अच्छा",
    "सही है",
    "कर दो",
    "कर दीजिए",
    "हाँ कर दो",
    "अभी कर दो",
    "अभी करो",
    "मंजूर है",
    "मैं सहमत हूँ",
    "डिलीट कर दो",
    "हटा दो",
    "मिटा दो",
    "हाँ हटा दो",
    "हाँ डिलीट कर दो",

    // Hinglish
    "yes kar do",
    "ok kar do",
    "haan sure",
    "haan bilkul",
    "haan bhai kar do",
    "yes bhai",
    "kar do abhi",
    "delete karna hai",
    "remove kar do",
    "go ahead kar do",
    "done kar do",
    "haan proceed karo",

    // Spanish
    "si",
    "sí",
    "claro",
    "por supuesto",
    "adelante",
    "hazlo",
    "de acuerdo",

    // French
    "oui",
    "d'accord",
    "bien sûr",
    "allez-y",
    "faites-le",

    // German
    "ja",
    "genau",
    "natürlich",
    "einverstanden",
    "mach es",

    // Portuguese
    "sim",
    "claro",
    "com certeza",
    "pode fazer",

    // Arabic
    "نعم",
    "أجل",
    "بالتأكيد",
    "حسنا",

    // Japanese
    "はい",
    "そうです",
    "お願いします",

    // Chinese
    "是的",
    "好的",
    "可以",
    "没问题",

    // Korean
    "네",
    "예",
    "좋아요",
    "알겠습니다"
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



