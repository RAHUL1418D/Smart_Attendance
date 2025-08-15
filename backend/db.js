// backend/db.js
const mongoose = require('mongoose');

const mongoURI = 'mongodb://127.0.0.1:27017/college'; 

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log('Error connecting to MongoDB: ', err));
