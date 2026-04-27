import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Favorites from "./pages/Favorites";

// Components
import Navbar from "./components/Navbar";

export default function App() {
    // Check for token to continue login state in between refreshes
    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem("token")
    );

    return (
        <Router>
            {/*  Navbar only renders if the user is logged in */}
            {isAuthenticated && <Navbar setIsAuthenticated={setIsAuthenticated} />}

            <Routes>

                <Route path="/signup" element={<Signup />} />
                <Route
                    path="/login"
                    element={<Login setIsAuthenticated={setIsAuthenticated} />}
                />


                {/* Home Page that contains search and popular courses) */}
                <Route
                    path="/"
                    element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
                />

                {/* All Courses Grid / Search Results Page */}
                <Route
                    path="/courses"
                    element={isAuthenticated ? <Courses /> : <Navigate to="/login" />}
                />

                {/* Dynamic Course Detail Page 
                    This handles clicks from BOTH 'Courses' and 'PopCourses' via the :id param 
                */}
                <Route
                    path="/course/:id"
                    element={isAuthenticated ? <CourseDetails /> : <Navigate to="/login" />}
                />

                {/* User Favorites Page */}
                <Route
                    path="/favorites"
                    element={isAuthenticated ? <Favorites /> : <Navigate to="/login" />}
                />


                {/* Redirects any invalid URL to Home (if logged in) or Login */}
                <Route
                    path="*"
                    element={<Navigate to={isAuthenticated ? "/" : "/login"} />}
                />
            </Routes>
        </Router>
    );
}