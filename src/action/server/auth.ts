"use server"

import { collections, dbConnect } from "@/lib/dbConnect";
import bcrypt from "bcryptjs";

export type RegisterPayload = {
    name: string;
    email: string;
    password: string;
};

export type LoginPayload = {
    email: string;
    password: string;
};

export type AuthResponse = {
    success: boolean;
    message: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any | null;
};

const registerUser = async (payload: RegisterPayload): Promise<AuthResponse> => {

    try {

        const { name, email, password } = payload;

        // check payload:
        if (!name || !email || !password) {
            return {
                success: false,
                message: "All fields are required",
                data: null
            }
        }

        // check user:
        const existingUser = await dbConnect(collections.USER).findOne({ email })

        if (existingUser) {
            return {
                success: false,
                message: "User already exists",
                data: null
            }
        }


        // create user:
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = {
            provider: 'credentials',
            name,
            email,
            password: hashedPassword,
            createdAt: new Date(),
            updatedAt: new Date(),
            role: "user"
        }

        // Insert user: 
        const result = await dbConnect(collections.USER).insertOne(newUser)

        if (!result.acknowledged) {
            return {
                success: false,
                message: "Failed to create user",
                data: null
            }
        }

        return {
            success: true,
            message: "User created successfully",
            data: { insertedId: result.insertedId.toString() }
        }


    } catch (error) {
        console.log(error)

        return {
            success: false,
            message: "Something went wrong",
            data: null
        }
    }
}

const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {

    try {
        const { email, password } = payload;

        // check payload:
        if (!email || !password) {
            return {
                success: false,
                message: "All fields are required",
                data: null
            }
        }

        // check user:
        const user = await dbConnect(collections.USER).findOne({ email })

        console.log("User:", user);

        if (!user) {
            return {
                success: false,
                message: "User not found",
                data: null
            }
        }

        // check password:
        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return {
                success: false,
                message: "Invalid password",
                data: null
            }
        }

        return {
            success: true,
            message: "User logged in successfully",
            data: {
                ...user,
                _id: user._id.toString()
            }
        }

    } catch (error) {
        console.log(error)

        return {
            success: false,
            message: "Something went wrong",
            data: null
        }
    }
}

export {
    registerUser,
    loginUser
}