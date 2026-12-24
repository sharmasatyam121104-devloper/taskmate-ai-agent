export const researchTools = [
    {
        type: "function",
        function: {
            name: "searchWeb",
            description: "Search the web for latest information. Use this when user asks about recent news, latest version, current price, or anything that can change with time and is not in user notes.",
            parameters: {
                type: "object",
                properties: {
                    query: {
                        type: "string",
                        description: "Search query in simple words, example latest React version features"
                    }
                },
                required: ["query"]
            }
        }
    }
];