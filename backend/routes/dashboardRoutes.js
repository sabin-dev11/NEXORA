
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

// Protected dashboard route
router.get("/", protect, (req, res) => {
    res.status(200).json({
        message: `Welcome to your NEXORA dashboard, ${req.user.name}!`,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
});

module.exports = router;
