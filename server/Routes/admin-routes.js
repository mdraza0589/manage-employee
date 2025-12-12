import express from "express";
import auth from "../Middleware/authentication.js";
import { getAdminProfile, loginAdmin, registerAdmin } from "../Controller/admin-controller.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

router.get("/profile", auth, getAdminProfile);

export default router;


