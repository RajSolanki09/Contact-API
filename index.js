const express = require('express');
const connectDB = require('./config/DB');

// Initialize express app first
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// dotenv config
require('dotenv').config();

// Import routes
const UserRouter = require('./routers/User');
const ContactRouter = require('./routers/Contact');

// Routes
app.use('/api/user', UserRouter);
app.use('/api/contacts', ContactRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});