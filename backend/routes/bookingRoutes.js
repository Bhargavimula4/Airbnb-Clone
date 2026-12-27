const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

router.post("/", authMiddleware, async (req, res) => {
        try {
const booking = new Booking({
    ...req.body,
    user: req.user.userId
});
            await booking.save();
        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/", authMiddleware, async (req, res) => {
        try {
        const bookings = await Booking.find({
    user: req.user.userId
}).populate("property");
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;