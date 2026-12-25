export const searchWeb = async (args: any, userId: string)=>{
    const apiKey = process.env.TAVILY_API_KEY
    if(!apiKey){
        return "Tavily api key is not configured in env file"
    }

    const response = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            query: args.query,
            max_results: 3,
            search_depth: "basic"
        })
    })

    const data: any = await response.json()

    if(!data.results){
        return data
    }

    return data.results.map((result: any)=>({
        title: result.title,
        url: result.url,
        content: result.content?.slice(0,300)
    }))
}

export const researchFunctions: any = {
    searchWeb
}