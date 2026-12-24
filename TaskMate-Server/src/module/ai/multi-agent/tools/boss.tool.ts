export const bossTools = [
    {
        type: "function",
        function: {
            name: "callNotesAgent",
            description: "Call notes agent for any notes work like create note, list notes, search note, update note.",
            parameters: {
                type: "object",
                properties: {
                    prompt: {
                        type: "string",
                        description: "Full work for notes agent in clear words, with title and content if user gave it"
                    }
                },
                required: ["prompt"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "callTasksAgent",
            description: "Call tasks agent for any tasks work like create task, list tasks, search task, update task.",
            parameters: {
                type: "object",
                properties: {
                    prompt: {
                        type: "string",
                        description: "Full work for tasks agent in clear words, with title, description, dueDate and priority if user gave it"
                    }
                },
                required: ["prompt"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "callResearchAgent",
            description: "Call research agent to search web for latest information, news, latest version or current price.",
            parameters: {
                type: "object",
                properties: {
                    prompt: {
                        type: "string",
                        description: "What to search on web, in clear words"
                    }
                },
                required: ["prompt"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "callDateTimeAgent",
            description: "Call date time agent to get today's date, tomorrow date, next week date or day of any date.",
            parameters: {
                type: "object",
                properties: {
                    prompt: {
                        type: "string",
                        description: "Date question in clear words, example what is tomorrow date"
                    }
                },
                required: ["prompt"]
            }
        }
    }
];