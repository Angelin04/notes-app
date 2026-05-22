import prisma from "../config/prisma.js";

import bcrypt from "bcryptjs";

export const getAllUsers = async (req, res) => {

    try {

        const users = await prisma.user.findMany({

            select: {

                id: true,

                firstName: true,

                lastName: true,

                username: true,

                email: true,

                phone: true,

                role: true,

                isActive: true,

                createdAt: true

            },

            orderBy: {
                createdAt: "desc"
            }

        });

        res.status(200).json(users);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed to fetch users"
        });

    }
};

export const createUser = async (req, res) => {

    try {

        const {
            firstName,
            lastName,
            username,
            email,
            password,
            role
        } = req.body;

        const existingUser =
            await prisma.user.findFirst({

                where: {

                    OR: [
                        { email },
                        { username }
                    ]

                }

            });

        if (existingUser) {

            return res.status(400).json({
                message:
                "User already exists"
            });

        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user =
            await prisma.user.create({

                data: {

                    firstName,
                    lastName,
                    username,
                    email,

                    password:
                    hashedPassword,

                    role,

                    isActive: true
                }

            });

        res.status(201).json(user);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message:
            "Failed to create user"
        });

    }
};

export const updateUser = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            firstName,
            lastName,
            username,
            email,
            role
        } = req.body;

        const updatedUser =
            await prisma.user.update({

                where: {
                    id: Number(id)
                },

                data: {

                    firstName,
                    lastName,
                    username,
                    email,
                    role
                }

            });

        res.status(200).json(updatedUser);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message:
            "Failed to update user"
        });

    }
};

export const toggleUserStatus =
async (req, res) => {

    try {

        const { id } = req.params;

        const { isActive } = req.body;

        const existingUser =
            await prisma.user.findUnique({

                where: {
                    id: Number(id)
                }

            });

        if (!existingUser) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        if (existingUser.role === "ADMIN") {

            return res.status(403).json({
                message:
                "Admins cannot be disabled"
            });

        }

        const updatedUser =
            await prisma.user.update({

                where: {
                    id: Number(id)
                },

                data: {
                    isActive
                }

            });

        res.status(200).json(updatedUser);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message:
            "Failed to update status"
        });

    }
};