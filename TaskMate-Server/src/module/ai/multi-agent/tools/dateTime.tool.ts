export const dateTimeTools = [
    {
        type: "function",
        function: {
            name: "getCurrentDateTime",
            description: "Get today's date, day and current time in India. Use this when user asks about today, current date or time.",
            parameters: {
                type: "object",
                properties: {},
                required: []
            }
        }
    },
    {
        type: "function",
        function: {
            name: "addDays",
            description: "Add or subtract days from a date. Use this for tomorrow, day after tomorrow, next week type questions. Give days as number, negative number means past date.",
            parameters: {
                type: "object", 
                properties: {
                    days: {
                        type: "number",
                        description: "How many days to add. Example 1 for tomorrow, 7 for next week, -1 for yesterday"
                    },
                    baseDate: {
                        type: "string",
                        description: "Start date in YYYY-MM-DD format. If user did not give any date, do not send this, today will be used"
                    }
                },
                required: ["days"]
            }
        }
    },
    {
        type: "function",
        function: {
            name: "getDayOfWeek",
            description: "Find which day of the week falls on a given date. Use this when user gives a date and asks which day it is.",
            parameters: {
                type: "object",
                properties: {
                    date: {
                        type: "string",
                        description: "Date in YYYY-MM-DD format, example 2026-12-25"
                    }
                },
                required: ["date"]
            }
        }
    }
]