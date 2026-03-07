const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const connectToDatabase = require('./db');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

// Task 11: authRoutes.js containing APIs for login, register, and update user info

// Register User
router.post('/api/auth/register', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        const db = await connectToDatabase();
        const collection = db.collection("users");

        const existingUser = await collection.findOne({ email });
        if (existingUser) {
            return res.status(400).send('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = { firstName, lastName, email, password: hashedPassword };
        const result = await collection.insertOne(newUser);

        const payload = { user: { id: result.insertedId } };
        const authtoken = jwt.sign(payload, JWT_SECRET);

        res.json({ authtoken });
    } catch (e) {
        res.status(500).send('Server error during registration');
    }
});

// Login User
router.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const db = await connectToDatabase();
        const collection = db.collection("users");

        const user = await collection.findOne({ email });
        if (!user) {
            return res.status(400).send('Invalid Credentials');
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).send('Invalid Credentials');
        }

        const payload = { user: { id: user._id } };
        const authtoken = jwt.sign(payload, JWT_SECRET);

        res.json({ authtoken });
    } catch (e) {
        res.status(500).send('Server error during login');
    }
});

// Update User Info
router.put('/api/auth/update', async (req, res) => {
    try {
        const db = await connectToDatabase();
        const collection = db.collection("users");

        const email = req.headers.email;
        const { firstName, lastName } = req.body;

        const updateDoc = {
            $set: {
                firstName: firstName,
                lastName: lastName
            },
        };

        const result = await collection.updateOne({ email: email }, updateDoc);
        res.json({ message: "User updated successfully" });
    } catch (e) {
        res.status(500).send('Server error during update');
    }
});

module.exports = router;
