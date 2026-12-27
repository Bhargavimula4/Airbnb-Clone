const express = require("express");
const router = express.Router();
const Property = require("../models/Property");

// Get all properties
router.get("/", async (req, res) => {
    try {
        const properties = await Property.find();
        res.json(properties);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get one property by ID
router.get("/:id", async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        res.json(property);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add a new property
router.post("/", async (req, res) => {
    try {
        const property = new Property(req.body);
        await property.save();
        res.status(201).json(property);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;