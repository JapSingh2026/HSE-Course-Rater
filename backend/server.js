// server.js
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5005;
const SECRET = process.env.JWT_SECRET || "devsecretkey";

// --------------------
// CORS Middleware
// --------------------
app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin === "http://localhost:5173" || origin === "http://127.0.0.1:5173") {
        res.header("Access-Control-Allow-Origin", origin);
    }
    res.header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") return res.sendStatus(200);
    next();
});

app.use(express.json());

// --------------------
// Data storage (in-memory for demo)
// --------------------
const users = [];
const favorites = [];

// --------------------
// Auth Middleware
// --------------------
function authenticateToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}

// --------------------
// AUTH ROUTES
// --------------------
app.post("/api/signup", async (req, res) => {
    const { username, email, password } = req.body;
    const existingUser = users.find(u => u.email === email);
    if (existingUser) return res.status(400).json({ message: "User exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, email, password: hashedPassword });
    res.json({ message: "User created" });
});

app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ email: user.email }, SECRET, { expiresIn: "1h" });
    res.json({ token, username: user.username });
});

// --------------------
// FAVORITES ROUTES
// --------------------

// GET all favorites
app.get("/api/favorites", authenticateToken, (req, res) => {
    // We map to f.course so the frontend gets an array of course objects directly
    const userFavorites = favorites
        .filter(f => f.email === req.user.email)
        .map(f => f.course);
    res.json(userFavorites);
});

// POST a favorite
app.post("/api/favorites", authenticateToken, (req, res) => {
    const { course } = req.body;

    if (!course || !course.id) {
        return res.status(400).json({ message: "Invalid course data" });
    }

    // Use String() to prevent Number vs String bugs
    const exists = favorites.find(
        f => f.email === req.user.email && String(f.course.id) === String(course.id)
    );

    if (exists) return res.status(400).json({ message: "Already favorited" });

    favorites.push({ email: req.user.email, course: course });
    res.json(course);
});

// DELETE a favorite (IMPORTANT: You need this for the heart to un-fill!)
app.delete("/api/favorites/:id", authenticateToken, (req, res) => {
    const courseId = req.params.id;

    const initialLength = favorites.length;

    // Filter out the favorite that matches this user AND this course ID
    favorites = favorites.filter(
        f => !(f.email === req.user.email && String(f.course.id) === String(courseId))
    );

    if (favorites.length === initialLength) {
        return res.status(404).json({ message: "Favorite not found" });
    }

    res.json({ message: "Removed from favorites" });
});
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});