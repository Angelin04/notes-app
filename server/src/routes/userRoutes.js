import express from "express";

import {
    getAllUsers,
    createUser,
    updateUser,
    toggleUserStatus
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", getAllUsers);

router.post("/", createUser);

router.put("/:id", updateUser);

router.patch(
    "/:id/status",
    toggleUserStatus
);

export default router;