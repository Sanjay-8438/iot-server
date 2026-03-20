const express = require("express");
const app = express();

app.use(express.json());

let sensorData = [];

app.post("/data", (req, res) => {
    const data = req.body;
    sensorData.push(data);
    console.log("Received:", data);
    res.send("OK");
});

app.get("/data", (req, res) => {
    res.json(sensorData);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));
