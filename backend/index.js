const express = require('express');
const cors = require('cors');
require('dotenv').config();
const mongoose = require("mongoose");
mongoose.connect("your-mongo-uri");

app.use(express.static("client/build"));

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("DB Error:", err));

app.get("/api/test", (req, res) => {
    res.json({ message: "Backend connected!" });
});

app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello from Node.js backend!' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
