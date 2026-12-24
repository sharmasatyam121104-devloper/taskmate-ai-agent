export const getCurrentDateTime = async (args: any, userId: string)=>{
    const now = new Date()
    return {
        date: now.toLocaleDateString("en-CA", {timeZone: "Asia/Kolkata"}),
        day: now.toLocaleDateString("en-IN", {weekday: "long", timeZone: "Asia/Kolkata"}),
        time: now.toLocaleTimeString("en-IN", {timeZone: "Asia/Kolkata"})
    }
}

export const addDays = async (args: any, userId: string)=>{
    const base = args.baseDate ? new Date(args.baseDate) : new Date()
    base.setDate(base.getDate() + args.days)
    return {
        date: base.toLocaleDateString("en-CA", {timeZone: "Asia/Kolkata"}),
        day: base.toLocaleDateString("en-IN", {weekday: "long", timeZone: "Asia/Kolkata"})
    }
}

export const getDayOfWeek = async (args: any, userId: string)=>{
    const date = new Date(args.date)
    return {
        date: args.date,
        day: date.toLocaleDateString("en-IN", {weekday: "long", timeZone: "Asia/Kolkata"})
    }
}

export const dateTimeFunctions: any = {
    getCurrentDateTime,
    addDays,
    getDayOfWeek
}