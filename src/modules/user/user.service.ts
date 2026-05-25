import type { UserType } from "./user.model.js"
import User from "./user.model.js";
export const registerUser = async (data: UserType) => {
    try {
        const { userName, email, mobileNumber, password, role } = data;

        if (!userName || !email || !mobileNumber || !password || !role) {
            throw new Error("Please fill all required fields");
        }

        const userExists = await User.findOne({ email: email });

        if (userExists) {
            throw new Error("User already exists with the same email");
        }

        const user = await User.create(data);

        return user;
    } catch (error) {
        console.log(error);
        throw new Error("Unable to create account!");
    }
}