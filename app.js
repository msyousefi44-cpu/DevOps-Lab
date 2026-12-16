
const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Welcome to DevOps Demo Application!");
});

app.get("/health", (req, res) => {
    res.json({
        status: "healthy"
    });
});

app.get("/api/info", (req, res) => {
    res.json({
        application: "DevOps Demo",
        version: "1.0.0",
        environment: process.env.NODE_ENV || "development"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});

