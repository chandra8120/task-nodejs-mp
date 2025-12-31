import express from "express";

import {auth} from '../middleware/auth.js'

import taskController from "../controller/task.controller.js";

const router = express.Router();

router.post("/", auth,taskController.createTask);

router.get("/", auth,taskController.getAllTasks);

router.get("/:id", auth,taskController.getTaskById);

router.put("/:id", auth,taskController.updateTask);

router.patch("/:id/status", auth,taskController.updateTaskStatus);

router.delete("/:id", auth,taskController.deleteTask);

export default router;
