// backend/routes/userRoutes.js
const express = require('express');
const User = require('../models/User');  // Import the User model
const router = express.Router();

// Route for registering a user
// router.post('/register', async (req, res) => {
//     try {
//         const { userId, password, course } = req.body;
//         const newUser = new User({ userId, password, course });
//         await newUser.save();
//         res.status(201).send({ message: 'User registered successfully!' });
//     } catch (error) {
//         res.status(500).send({ message: 'Error registering user' });
//     }
// });

// Route for logging in a user
router.post('/login', async (req, res) => {
    try {
        const { TeacherId, Course, Password } = req.body;
        const user = await User.findOne({ TeacherId, Course, Password });

        if (user) {
            res.status(200).send({ message: 'Login successful!' });
        } else {
            res.status(401).send({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).send({ message: 'Error logging in user' });
    }
});

module.exports = router;
