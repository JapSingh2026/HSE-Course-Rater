//Home.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SearchForm from "../components/SearchForm";
import PopCourses from "./PopCourses";
import { courses } from "../data";
import axios from "axios";

export default function Home() {
    const [selectedGenre, setSelectedGenre] = useState("");
    const [msg, setMsg] = useState("");
    const [username, setUsername] = useState("User");
    const navigate = useNavigate();

    // Runs on load to fetch a greeting from the server and pull the saved username from storage
    useEffect(() => {
        axios.get("http://localhost:5005/api/hello")
            .then(res => setMsg(res.data.message))
            .catch(err => console.log(err));

        const storedUser = localStorage.getItem("username");
        if (storedUser) setUsername(storedUser);
    }, []);

    // Redirects the user to the Courses page with a genre filter applied to the URL
    const handleSearch = () => {
        if (selectedGenre !== "") {
            navigate("/courses?genre=" + selectedGenre);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            backgroundColor: "#f5f5f5",
            padding: "40px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: "sans-serif"
        }}>
            {/* Displays a personalized welcome message using the stored username */}
            <h1 style={{ fontSize: "2.5rem", marginBottom: "30px" }}>Welcome, {username}</h1>

            {/* The search section where users select a genre and click search */}
            <div style={{ width: "100%", maxWidth: "600px", marginBottom: "50px" }}>
                <SearchForm
                    selectedGenre={selectedGenre}
                    setSelectedGenre={setSelectedGenre}
                    handleSearch={handleSearch}
                />
            </div>

            {/* Renders a preview section showing only the first 4 items from the courses data */}
            <div style={{ width: "100%", maxWidth: "1200px" }}>
                <h2 style={{ textAlign: "center", marginBottom: "25px" }}>Popular Courses</h2>
                <PopCourses courses={courses.slice(0, 4)} />
            </div>
        </div>
    );
}