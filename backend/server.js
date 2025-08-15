// backend/server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes')
const attendanceRoutes = require('./routes/attendanceRoutes');
const studentRoutes = require('./routes/studentRoutes')
const courseRoutes = require('./routes/courseRoutes');
const triggerRoutes = require("./routes/triggerRoutes");
require('./db');

const app = express();
const port = 5000;  // Backend server port

// Middleware
app.use(cors());  // Enable CORS for all origins (this will handle frontend communication)
app.use(bodyParser.json());  // Parse incoming JSON requests

// Routes
app.use('/users', userRoutes);
app.use(taskRoutes);
app.use('/attendance', attendanceRoutes);
app.use('/students',studentRoutes)
app.use('/courses', courseRoutes);
app.use("/api", triggerRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
