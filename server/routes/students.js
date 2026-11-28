import express from "express";
import {
  createStudent,
  deleteStudent,
  getStudent,
  getStudents,
  updateStudent,
} from "../controllers/students.js";
import { authenticate, authorizeAdmin } from "../middleware/auth.js";

const router = express.Router();

router.use(authenticate);
router.get("/", getStudents);
router.get("/:id", getStudent);
router.post("/", authorizeAdmin, createStudent);
router.put("/:id", authorizeAdmin, updateStudent);
router.delete("/:id", authorizeAdmin, deleteStudent);

export default router;
