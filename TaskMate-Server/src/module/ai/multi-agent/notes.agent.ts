import { notesFunctions } from "./functions/notes.function.js"
import { NOTES_SYSTEM_PROMPT } from "./prompts/notes.prompt.js"
import { runAgentLoop } from "./runLoop.js"
import { notesTools } from "./tools/notes.tool.js"

export const notesAgent = async(prompt: string, userId: string)=>{

    const message: any = [
        {role: "system", content: NOTES_SYSTEM_PROMPT},
        {role: "user", content: prompt}
    ]

    const data = await runAgentLoop(message, userId,  notesTools, notesFunctions, 5 , ["createNoteService"])
    return data;

}