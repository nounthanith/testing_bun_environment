import { Router } from "express";

const router = Router();
import { getUsers, register } from "../controllers/auth.controller.js";

router.post("/register", register);
router.get("/users", getUsers);

export default router;