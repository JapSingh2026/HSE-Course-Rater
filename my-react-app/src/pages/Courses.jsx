//Courses.jsx
import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { courses } from "../data";
import { FaHeart, FaRegHeart } from "react-icons/fa"; 
import axios from "axios";

export default function Courses() {
    // These lines handle the URL logic to see if a specific genre filter was clicked (e.g. ?genre=Math)
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    const genreQuery = query.get("genre");

    const [favorites, setFavorites] = useState([]);
    const token = localStorage.getItem("token");

    // This effect runs on page load to fetch the user's current favorites from the database
    useEffect(() => {
        if (!token) return;

        axios
            .get("http://localhost:5005/api/favorites", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) =>
                setFavorites(Array.isArray(res.data) ? res.data : [])
            )
            .catch((err) => console.error("Error fetching favorites:", err));
    }, [token]);

    // Logic to add or remove a course from the favorites database when the heart is clicked
    const toggleFavorite = async (e, course) => {
        // Prevents clicking the heart from accidentally triggering the Link to the details page
        e.preventDefault();
        e.stopPropagation();

        if (!token) return alert("Login first");

        // Checks if the course is already in the favorites list
        const isFav = favorites.some(
            (f) => String(f.id) === String(course.id)
        );

        try {
            if (isFav) {
                // If it's already a favorite, we send a delete request to remove it
                await axios.delete(
                    `http://localhost:5005/api/favorites/${course.id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setFavorites((prev) =>
                    prev.filter((f) => String(f.id) !== String(course.id))
                );
            } else {
                // If it's not a favorite, we send a post request to add it
                await axios.post(
                    "http://localhost:5005/api/favorites",
                    { course },
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setFavorites((prev) => [...prev, course]);
            }
        } catch (err) {
            console.error("Toggle error:", err);
        }
    };

    // Filters the course list based on the genre selected in the URL
    const filteredCourses = genreQuery
        ? courses.filter((c) => c.genre === genreQuery)
        : courses;

    return (
        <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto", fontFamily: "sans-serif" }}>
            <h1 style={{ marginBottom: "30px", fontSize: "2rem" }}>
                {genreQuery ? `${genreQuery} Courses` : "All Courses"}
            </h1>

            {/* Grid layout that maps through the filtered courses to display each one as a card */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "25px"
            }}>
                {filteredCourses.map((course) => {
                    // Determines if the current course in the loop is favorited to show the correct icon
                    const isFavorited = favorites.some(
                        (f) => String(f.id) === String(course.id)
                    );

                    return (
                        <Link
                            to={`/course/${course.id}`}
                            key={course.id}
                            style={{ textDecoration: "none", color: "inherit" }}
                        >
                            <div style={{
                                position: "relative",
                                borderRadius: "15px",
                                overflow: "hidden",
                                background: "#fff",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                transition: "transform 0.2s, boxShadow 0.2s",
                                height: "100%",
                                display: "flex",
                                flexDirection: "column"
                            }}
                                // Design to make the card lift up when hovered
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "translateY(-5px)";
                                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "translateY(0)";
                                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
                                }}
                            >
                                <img
                                    src={course.img}
                                    alt={course.title}
                                    style={{ width: "100%", height: "160px", objectFit: "cover" }}
                                />

                                <div style={{ padding: "15px", flexGrow: 1, paddingBottom: "50px" }}>
                                    <h3>{course.title}</h3>
                                    <p>{course.genre}</p>

                                    <div style={{
                                        marginTop: "15px",
                                        fontSize: "0.85rem",
                                        color: "#007bff",
                                        fontWeight: "bold"
                                    }}>
                                        View Details & Reviews →
                                    </div>

                                    {/* Button that switches between solid red heart and empty heart based on favorite status */}
                                    <button
                                        onClick={(e) => toggleFavorite(e, course)}
                                        style={{
                                            position: "absolute",
                                            bottom: "12px",
                                            right: "12px",
                                            border: "none",
                                            background: "none",
                                            fontSize: "24px",
                                            cursor: "pointer",
                                            zIndex: 10,
                                            display: "flex",
                                            alignItems: "center"
                                        }}
                                    >
                                        {isFavorited ? <FaHeart color="#ff4d4d" /> : <FaRegHeart color="#ccc" />}
                                    </button>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Message shown only if no courses match the selected genre */}
            {filteredCourses.length === 0 && (
                <p style={{ textAlign: "center", marginTop: "50px", color: "#777" }}>
                    No courses found for this category.
                </p>
            )}
        </div>
    );
}