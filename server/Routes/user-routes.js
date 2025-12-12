import express from "express";
import { createUser, deleteUser, getUserById, getUsers, updateUser } from "../Controller/user-controller.js";

const router = express.Router();

router.post("/create", createUser);

router.get("/get", getUsers);

router.get("/get/:id", getUserById);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

export default router;



