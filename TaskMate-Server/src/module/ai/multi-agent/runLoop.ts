import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;
if(!apiKey){
    console.log(`Groq Api Key Not Defined In Env Files.`)
}

const client = new Groq({apiKey})

export const runAgentLoop = async(messages: any[], userId: string, agentTools: any[], agentFunctions: any)=>{
    let data;

    for(let step = 0; step < 5; step++ ){
        const result = await client.chat.completions.create({
            model: `openai/gpt-oss-120b`,
            messages: messages,
            tools: step === 4 ? undefined : agentTools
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

        messages.push(agentMessage)
        messages.push({
            role: "tool",
            tool_call_id: tool?.id,
            content: JSON.stringify(resultData ?? "Tool returned no data")
        })
    }

    return data;
}