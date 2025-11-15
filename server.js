// Import the express library.
const express = require('express');
const path = require('path');

const app = express();
const PORT = 4000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));

//  Route for the homepage
app.get('/', (request, response) => {
    response.sendFile(path.join(__dirname, 'public, index.html'))
})

// Route for the contact page
app.get('/contact', (request, response) => {
    response.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on the port: ${PORT}`);  
});

// app.get("/", (request, response) => {
//   console.log("\n URL: " + request.url);