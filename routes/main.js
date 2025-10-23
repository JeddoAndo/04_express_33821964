// Create a new router
const express = require("express");
const router = express.Router();
const path = require('path');

// Handle the main routes
router.get("/", (req, res) => res.send("Hello World!"));
router.get("/about", (req, res) => res.send ("<h1>This is the about page</h1>"));
router.get("/contact", (req, res) => res.send ("<h1>This is the contact page</h1>"));
router.get('/date', (req, res) => {                                
    const now = new Date();                                     
    res.send(`<h1>Current date and time:</h1><p>${now}</p>`);   
});

router.get('/welcome/:name', (req, res) => {
    const { name } = req.params;                // read :name from the URL
    res.send('<h1>Welcome, ' + name + '!</h1');
});

router.get('/file', (req, res) => {
    const filePath = path.join(__dirname, '..', 'a.html');
    res.sendFile(filePath, (err) => {
        if (err) {
            console.error('Error sending file:', err);
            res.status(err.statusCode || 500).send('<h1>Could not send a.html</h1>');
        }
    });
});

// Chaining handlers with next()
function firstPiece(req, res, next) {
    // You can do logging, auth checks, prepare data, etc.
    req.startTime = Date.now();
    res.write('<p>Step 1: first handler ran.</p>');
    next(); // hand off to the next handler
}

function secondPiece(req, res) {
    const elapsed = Date.now() - req.startTime;
    res.write('<p>Step 2: second handler ran. Elapsed: ' + elapsed + 'ms</p>');
    res.end('<h1>Chained route complete.</h1>');
}

router.get('/chain', firstPiece, secondPiece);

// Export the router object so index.js can access it
module.exports = router;