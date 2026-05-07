const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register / Login user
router.post("/login", async (req, res) => {
    const { username } = req.body;

    let user = await User.findOne({ username });

    if (!user) {
        user = new User({ username });
        await user.save();
    }

    res.json(user);
});

module.exports = router;