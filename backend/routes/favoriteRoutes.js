const express = require("express");
const router = express.Router();

const Favorite = require("../models/Favorite");
const authMiddleware = require("../middleware/authMiddleware");

// Save a favorite
router.post("/", authMiddleware, async (req, res) => {
    try {
        const existingFavorite = await Favorite.findOne({
            user: req.user.userId,
            property: req.body.property
        });

        if (existingFavorite) {
            return res.status(400).json({
                message: "Already added to favorites"
            });
        }

        const favorite = new Favorite({
            user: req.user.userId,
            property: req.body.property
        });

        await favorite.save();

        res.status(201).json(favorite);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get logged-in user's favorites
router.get("/", authMiddleware, async (req, res) => {
    try {
        const favorites = await Favorite.find({
            user: req.user.userId
        }).populate("property");

        res.json(favorites);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Remove a favorite
router.delete("/:propertyId", authMiddleware, async (req, res) => {
    try {
        await Favorite.findOneAndDelete({
            user: req.user.userId,
            property: req.params.propertyId
        });

        res.json({ message: "Favorite removed successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;