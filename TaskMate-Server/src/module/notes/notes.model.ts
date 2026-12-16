import { model, Model, Schema, Types } from "mongoose"

interface NoteInterface {
    _id: Types.ObjectId
    title: string
    description: string
    content: string
    status: "open" | "upadted" | "archived"
    createdBy: Types.ObjectId
    createdAt: Date
    upadtedAt: Date
}

const noteSchema = new Schema<NoteInterface>({

    title: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        uppercase: true
    },
    description: {
        type: String,
        default: null
    },
    content: {
        type: String,
        required: true,
        default: null
    },
    status:{
        type: String,
        enum: ["open", "updated",  "archived"],
        default: "open"
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, {timestamps: true})

const NoteModel: Model<NoteInterface> = model<NoteInterface>("Note", noteSchema)  
export default NoteModel;