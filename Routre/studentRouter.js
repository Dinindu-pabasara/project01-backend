import express, { Router } from "express"
import Student from "../models/Student.js";
import { createstudent, getstudent } from "../controllers/studentscontroller.js";

const StudentRouter = express.Router();

StudentRouter.get("/", getstudent)
        

StudentRouter.post("/", createstudent)


export default StudentRouter