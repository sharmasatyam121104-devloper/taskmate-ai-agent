export const notesTools = [
    {
        type: "function",
        function: {
        name: "createNoteService",
        description: "Create a new note for the user",
        parameters: {
            type: "object",
            properties: {
            title: { type: "string", description: "Title of the note" },
            description: { type: "string", description: "Description of the note" },
            content: { type: "string", description: "Content of the note" }
            },
            required: ["title", "content"]
        }
        }
    },
    {
        type: "function",
        function: {
        name: "deleteNotesByIdService",
        description: "Delete a note by its id",
        parameters: {
            type: "object",
            properties: {
            id: { type: "string", description: "Mongo id of the note. Do not send title in id" }
            },
            required: ["id"]
        }
        }
    },
    {
        type: "function",
        function: {
        name: "getAllNotesService",
        description: "Get all notes of the logged in user",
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
        name: "getNotesByIdService",
        description: "Get a single note by its id",
        parameters: {
            type: "object",
            properties: {
                id: { type: "string", description: "Mongo id of the note. Do not send title in id" }
            },
            required: ["id"]
        }
        }
    },
    {
        type: "function",
        function: {
        name: "searchNotesService",
        description: "Search notes by a text query",
        parameters: {
            type: "object",
            properties: {
            query: { type: "string", description: "Text to search in notes" }
            },
            required: ["query"]
        }
        }
    },
    {
        type: "function",
        function: {
        name: "updateNotesByIdService",
        description: "Update a note by its id. Title cannot be updated. Only description and content can be updated.",
        parameters: {
            type: "object",
            properties: {
            id: { type: "string", description: "Mongo id of the note. Do not send title in id" },
            data: {
                type: "object",
                description: "Fields to update",
                properties: {
                description: { type: "string", description: "New description of the note" },
                content: { type: "string", description: "New content of the note" }
                }
            }
            },
            required: ["id", "data"]
        }
        }
    }
];