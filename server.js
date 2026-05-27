const express = require("express");

const app = express();

const PORT = 9000;

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Backend running successfully"
    });
});

app.get("/api/users", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Sanjeevi"
        },
        {
            id: 2,
            name: "React User"
        }
    ]);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

