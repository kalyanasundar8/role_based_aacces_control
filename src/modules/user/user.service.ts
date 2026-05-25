import type { UserType } from "./user.model.js";
import User from "./user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const registerUser = async (data: UserType) => {
  try {
    const { userName, email, mobileNumber, password, role } = data;

    if (!userName || !email || !mobileNumber || !password || !role) {
      throw new Error("Please fill all required fields");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    data.password = hashedPassword;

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
};

export const loginUser = async (email: string, password: string) => {
  try {
    if (!email || !password) {
      throw new Error("Please fill all required fields");
    }

    const userExists = await User.findOne({ email: email });

    if (!userExists) {
      throw new Error("Please signup and login");
    }

    const isPasswordValid = await bcrypt.compare(password, userExists.password);

    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    const token = await jwt.sign(
      { id: userExists._id, role: userExists.role },
      process.env.SECRET as string,
      {
        expiresIn: "5m",
      },
    );

    return token;
  } catch (error) {
    console.log(error);
    throw new Error("Unable to login!");
  }
};
