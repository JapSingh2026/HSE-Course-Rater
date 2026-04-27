// Signup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();
    const API_BASE_URL = "http://127.0.0.1:5005";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/signup`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, email, password }),
            });

            const contentType = response.headers.get("content-type");
            let data = {};
            if (contentType && contentType.includes("application/json")) {
                data = await response.json();
            }

            if (!response.ok) {
                throw new Error(data.message || "Signup failed.");
            }

            alert("Account created successfully!");
            navigate("/login");

        } catch (error) {
            console.error("Signup error:", error);
            // If the error is 'Failed to fetch', it's a network/CORS issue
            alert(error.message === "Failed to fetch"
                ? "Server unreachable. Check if the backend is running on port 5000."
                : error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h1 className="login-title">Sign Up</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <label>Username:</label>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required disabled={isLoading} />

                <label>Email:</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isLoading} />

                <label>Password:</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} />

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Creating Account..." : "Create Account"}
                </button>
            </form>
            <p className="signup-text">
                Already have an account? <Link to="/login" className="signup-link">Login</Link>
            </p>
        </div>
    );
}