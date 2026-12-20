
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to NEXORA API!",
        status: "Server is running successfully"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Protected dashboard routes
app.use("/api/dashboard", dashboardRoutes);

// Protected task routes
app.use("/api/tasks", taskRoutes);

// Server configuration
const PORT = process.env.PORT || 5000;

// Connect to MongoDB before starting server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`NEXORA server running on port ${PORT}`);
    });
};

startServer();
