# 04_express_33821964

**Express App**

This repository contains a completed Express web application, introducing the **Express.js** framework and demonstrates how to create, extend, refactor, and deploy a simple Node-based web server.

---

## Overview

This application rebuilds the *Simple Server* project from earlier labs, now using **Express** instead of raw Node.js.
It handles multiple routes, demonstrates parameterised routing, chaining, and file serving, and is deployed to my university virtual machine for making. 

---

## Project Structure

04_express_33821964/
├── index.js # Main entry point, sets up Express app and loads routes
├── routes/
│ └── main.js # All route handlers defined here
├── a.html # Static file served via /file route (Task 12)
├── package.json # Project metadata and dependencies
├── package-lock.json
├── .gitignore # Excludes node_modules from version control
├── links.txt # Contains public URL for marking
└── README.md # Documentation

---

## Technologies Used

| Technology | Purpose |
|-------------|----------|
| **Node.js** | JavaScript runtime for server-side scripting |
| **Express.js** | Framework simplifying HTTP routing and middleware |
| **NPM** | Package management and dependency tracking |
| **Forever** | Keeps the Node server running persistently on the VM |
| **HTML** | Basic content returned by the routes |

---

## Hot to Run Locally

1. **Clone the repository**
    ```bash
    git clone https://github.com/JeddoAndo/04_express_33821964
    cd 04_express_33821964

2. **Install dependencies**
    ```bash
    npm install

3. **Start the server**
    ```bash
    node index.js

4. **Visit in browser**
    http://localhost:8000/

---

## Deployed Application

The app is running on the Goldsmiths intranet servers
    https://doc.gold.ac.uk/usr/395/

## Routes Implemented

| Route | Description | Example Output |
| ----- | ----- | ----- |
| **/** | Default home page | "Hello World!" |
| **/about** | Simple About Page | <h1>This is the about page</h1> |
| **/contact** | Contact information | <h1>This is the contact page</h1> |
| **/date** | Displays current server date and time | <p>Thu Oct 23 2025 09:25:21 GMT...</p> |
| **/welcome/:name** | Parameterised route greeting the user | /welcome/Jed → “Welcome, Jed!” |
| **/chain** | Demonstrates chained middleware handlers | Displays step 1 and step 2 messages |
| **/file** | Serves the static a.html file | Renders full HTML page from project root |