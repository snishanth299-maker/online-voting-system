const express = require("express");
const router = express.Router();
const Candidate = require("../models/Candidate");

router.post("/vote", async (req, res) => {
    const { name } = req.body;

    let candidate = await Candidate.findOne({ name });

    if (candidate) {
        candidate.votes += 1;
        await candidate.save();
    } else {
        candidate = new Candidate({ name, votes: 1 });
        await candidate.save();
    }

    res.send("Vote counted successfully");
});

// Get results
router.get("/results", async (req, res) => {
    const data = await Candidate.find();
    res.json(data);
});

module.exports = router;