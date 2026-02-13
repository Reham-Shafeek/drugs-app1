require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const drugRoutes = require('./routes/drugRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/drugs', drugRoutes);
app.use('/api', authRoutes);

// Connect to MongoDB and start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
