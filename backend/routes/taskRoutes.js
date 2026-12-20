
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// All task routes require authentication
router.use(protect);

// GET all tasks
router.get("/", getTasks);

// CREATE a task
router.post("/", createTask);

// GET one task
router.get("/:id", getTaskById);

// UPDATE a task
router.put("/:id", updateTask);

// PARTIALLY UPDATE a task (including completion status)
router.patch("/:id", updateTask);

// DELETE a task
router.delete("/:id", deleteTask);

module.exports = router;
