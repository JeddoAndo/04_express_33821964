// Set up express
const express = require("express");     // Import the Express module
const app = express();                  // Create an instance of an Express app
const port = 8000;                      // Define the port number

// Load the route handlers
const mainRoutes = require("./routes/main");
app.use('/', mainRoutes);

// Start listening for HTTP requests
app.listen(port,
    () => console.log(`Node server is running on port ${port}...`));    // Start server and log confirmation