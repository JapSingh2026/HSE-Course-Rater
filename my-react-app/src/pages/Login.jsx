// Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ setIsAuthenticated }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const API_BASE_URL = "http://localhost:5005";

    // Handles the login process when the user submits the form
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Sends the user's email and password to the backend for verification
            const response = await fetch(`${API_BASE_URL}/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const contentType = response.headers.get("content-type");
            let data = {};
            if (contentType && contentType.includes("application/json")) {
                data = await response.json();
            }

            // Checks if the server rejected the login (wrong password, etc.)
            if (!response.ok) {
                alert(data.message || "Login failed");
                return;
            }

            // Saves the security token and username to the browser for future requests
            localStorage.setItem("token", data.token);
            localStorage.setItem("username", data.username || email);

            // Updates the app status to logged in and redirects the user to the home page
            setIsAuthenticated(true);
            navigate("/");

        } catch (error) {
            console.error("Login error:", error);
            alert("Cannot connect to server. Ensure backend is running on port 5005.");
        }
    };

    return (
        <div className="login-container">
            <h1 className="login-title">Login</h1>

            {/* The login form that captures user input */}
            <form className="login-form" onSubmit={handleSubmit}>
                <div>
                    <label>Student Email:</label>
                    <input
                        type="email"
                        placeholder="student@hsestudents.org"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Login</button>
            </form>

            {/* Provides a link to the registration page for new users */}
            <p className="signup-text">
                Don't have an account? <Link to="/signup">Sign up</Link>
            </p>
        </div>
    );
}