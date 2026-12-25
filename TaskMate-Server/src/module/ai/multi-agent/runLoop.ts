import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;
if(!apiKey){
    console.log(`Groq Api Key Not Defined In Env Files.`)
}

const client = new Groq({apiKey})

export const runAgentLoop = async(messages: any[], userId: string, agentTools: any[], agentFunctions: any, maxSteps: number = 5, stopAfterTools: string[] = [])=>{
    let data;
    console.log("AGENT LOOP maxSteps", maxSteps)

    for(let step = 0; step < maxSteps; step++ ){
        const result = await client.chat.completions.create({
            model: `openai/gpt-oss-120b`,
            messages: messages,
            tools: agentTools
        })
        const agentMessage = result.choices[0].message
        const tool: any = agentMessage.tool_calls?.[0]
        console.log("STEP", step, "TOOL", tool ? tool.function.name : "final jawab", tool ? "" : agentMessage.content)

        if(!tool){
            data = agentMessage.content || ""
            break;
        }

        const functionName = tool?.function.name
        const args = JSON.parse(tool?.function.arguments || "{}")

        if(functionName.includes("delete")){
            data = "Delete feture currently not avilable in multi-agent"
            break;
        }

        if(!agentFunctions[functionName]){
            data = "Tool not found"
            break;
        }

        const functionResult = await agentFunctions[functionName](args, userId)
        let resultData = functionResult
        console.log("TOOL RESULT", functionName, resultData)

        if(resultData && resultData.body){
            resultData = resultData.body.data
        }

        if(stopAfterTools.includes(functionName)){
            console.log("STOP AFTER TOOL", functionName, "final bolne wali call band")
            data = JSON.stringify(resultData ?? "Tool returned no data")
            break;
        }

        messages.push(agentMessage)
        messages.push({
            role: "tool",
            tool_call_id: tool?.id,
            content: JSON.stringify(resultData ?? "Tool returned no data")
        })
    }

    if(!data){
        console.log("FINAL CALL, loop khatam, naya board laga ke jawab mang rahe hai")
        const userPrompt = messages.find((m: any)=> m.role === "user")?.content || ""
        const toolResults = messages.filter((m: any)=> m.role === "tool").map((m: any)=> m.content).join("\n")
        const finalMessages: any[] = [
            {role: "system", content: "Tu sirf final jawab likhne wala hai. Tere paas koi tool nahi hai. Di gayi jankari se saaf jawab do, source link hai toh wo bhi do."},
            {role: "user", content: `Sawal: ${userPrompt}\n\nJankari:\n${toolResults}\n\nAb final jawab do.`}
        ]
        try{
            const finalResult = await client.chat.completions.create({
                model: `openai/gpt-oss-120b`,
                messages: finalMessages
            })
            data = finalResult.choices[0].message.content || ""
        }catch(error){
            console.log("FINAL CALL error, ek baar aur try kar rahe hai")
            try{
                const retryMessages: any[] = [{role: "user", content: `Sawal: ${userPrompt}\n\nJankari:\n${toolResults}\n\nIs jankari se final jawab do.`}]
                const retryResult = await client.chat.completions.create({
                    model: `openai/gpt-oss-120b`,
                    messages: retryMessages
                })
                data = retryResult.choices[0].message.content || ""
            }catch{
                data = toolResults.slice(0, 1000)
            }
        }
        console.log("FINAL CALL jawab", data)
    }

    return data;
}