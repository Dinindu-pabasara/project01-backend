import express from "express";
import { createuser, logingUser } from "../controllers/userController.js";


const userRouetr = express.Router();

userRouetr.post("/",createuser)
userRouetr.post("/login",logingUser)
export default userRouetr