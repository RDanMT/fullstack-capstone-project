const express = require('express');
const router = express.Router();
const connectToDatabase = require('./db');

router.get('/api/search', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection("gifts");

        let query = {};

        // Task 6: Filter elements by category
        if (req.query.category) {
            query.category = req.query.category;
        }
        if (req.query.condition) {
            query.condition = req.query.condition;
        }
        if (req.query.age_years) {
            query.age_years = { $lte: parseInt(req.query.age_years) };
        }

        const gifts = await collection.find(query).toArray();
        res.json(gifts);
    } catch (e) {
        console.error('Error searching gifts:', e);
        res.status(500).send('Error searching gifts');
    }
});

module.exports = router;
