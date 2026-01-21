import express from "express";
import { getUsers, createUser } from "./users.controller.js";

const router = express.Router();

// Routes are defined separately to keep responsibilities clear
router.get("/users", getUsers);
router.post("/users", createUser);

export default router;

