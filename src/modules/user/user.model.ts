import { model, Schema } from "mongoose";

export enum Roles {
    admin = "ADMIN",
    manager = "MANAGER",
    user = "USER",
    guest = "GUEST"
}

export type UserType = {
    userName: string,
    email: string,
    mobileNumber: string,
    password: string,
    role: Roles
}

const userSchema = new Schema<UserType>({
    userName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    mobileNumber: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: Roles,
        required: true,
        default: Roles.guest
    }
}, { timestamps: true });

const User = model<UserType>("user", userSchema);
export default User;