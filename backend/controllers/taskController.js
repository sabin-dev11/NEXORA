
const mongoose = require("mongoose");
const Task = require("../models/Task");

// CREATE TASK
const createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required."
            });
        }

        const task = await Task.create({
            title,
            description,
            dueDate: dueDate || null,
            user: req.user._id
        });

        return res.status(201).json({
            message: "Task created successfully!",
            task
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

// GET ALL TASKS
const getTasks = async (req, res) => {
    try {
        const filter = {
            user: req.user._id
        };

        if (req.query.completed === "true") {
            filter.isCompleted = true;
        } else if (req.query.completed === "false") {
            filter.isCompleted = false;
        }

        const tasks = await Task.find(filter).sort({
            createdAt: -1
        });

        return res.status(200).json({
            count: tasks.length,
            tasks
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to retrieve tasks."
        });
    }
};

// GET SINGLE TASK
const getTaskById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        return res.status(200).json({ task });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to retrieve task."
        });
    }
};

// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const allowedFields = [
            "title",
            "description",
            "dueDate",
            "isCompleted"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Please provide at least one field to update."
            });
        }

        if (updates.title !== undefined &&
            (typeof updates.title !== "string" || !updates.title.trim())) {
            return res.status(400).json({
                message: "Task title cannot be empty."
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        return res.status(200).json({
            message: "Task updated successfully!",
            task
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid task ID."
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found."
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully!"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to delete task."
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};
