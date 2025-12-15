import type { Request, Response } from "express";
import User from "../models/user.model.ts";

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const user = await User.create({ name, email, password });

        res.status(201).json({
            success: true,
            data: user
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
}

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.find();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error: any) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
}