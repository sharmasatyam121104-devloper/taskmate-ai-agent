import mongoose, { Model, Schema, Types } from "mongoose";

interface userInterface {
    _id: Types.ObjectId
    fullname: string
    email: string
    password: string
    updatedAt: Date,
    createdAt: Date
}

const userSchema = new Schema<userInterface>({
    fullname: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
        select: false
    }
}, {timestamps: true})

const UserModel: Model<userInterface> = mongoose.model<userInterface>("User", userSchema)
export default UserModel;