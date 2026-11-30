// Load Express module
const express = require('express');
const path = require('path');

require('dotenv').config();

// Create Express application
const app = express();

const PORT = process.env.PORT || 3000;

// Serve static files from indices folder
app.use(express.static(path.join(__dirname, 'indices')));

// Define home route
app.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'indices', 'index.html'));
});

// Redirect root URL to home
app.get('/', (req, res) => {
    res.redirect('/home');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});