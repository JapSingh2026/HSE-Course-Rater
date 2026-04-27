// Favorites.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaTrashAlt } from "react-icons/fa";

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    // Tracks the ID of a course while it is being deleted to show a "Removing..." state
    const [deletingId, setDeletingId] = useState(null);

    const token = localStorage.getItem("token");

    // Automatically fetches the list of favorited courses from the server when the page opens
    useEffect(() => {
        if (!token) return;

        axios
            .get("http://localhost:5005/api/favorites", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                setFavorites(Array.isArray(res.data) ? res.data : []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching favorites:", err);
                setLoading(false);
            });
    }, [token]);

    // Core logic to remove a course from the favorites database
    const removeFavorite = async (e, courseId) => {
        // Prevents the browser from following the course link when clicking the trash icon
        e.preventDefault();
        e.stopPropagation();

        setDeletingId(courseId);

        try {
            // Sends a delete request to the server for this specific course ID
            await axios.delete(
                `http://localhost:5005/api/favorites/${courseId}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            // Updates the UI by filtering out the deleted course from the list
            setFavorites((prev) =>
                prev.filter((f) => String(f.id) !== String(courseId))
            );
        } catch (err) {
            console.error("Delete Error:", err);
            alert("Could not remove favorite. Make sure your server is running.");
        } finally {
            // Resets the deleting state so the button returns to normal if needed
            setDeletingId(null);
        }
    };

    // Displays a simple message while the favorite data is still being downloaded
    if (loading) {
        return (
            <div style={{ padding: "50px", textAlign: "center", fontFamily: "sans-serif" }}>
                <h3>Loading your favorites...</h3>
            </div>
        );
    }

    return (
        <div
            style={{
                padding: "40px 20px",
                maxWidth: "1200px",
                margin: "0 auto",
                fontFamily: "sans-serif",
            }}
        >
            <h1
                style={{
                    marginBottom: "30px",
                    borderBottom: "2px solid #eee",
                    paddingBottom: "10px",
                }}
            >
                My Favorites
            </h1>

            {/* Shows a link to the courses page if the favorites list is empty */}
            {favorites.length === 0 ? (
                <div style={{ textAlign: "center", marginTop: "50px" }}>
                    <p style={{ fontSize: "1.2rem", color: "#666" }}>
                        You haven't added any favorites yet.
                    </p>
                    <Link
                        to="/courses"
                        style={{
                            color: "#007bff",
                            fontWeight: "bold",
                            textDecoration: "none",
                        }}
                    >
                        Browse All Courses →
                    </Link>
                </div>
            ) : (
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fill, minmax(280px, 1fr))",
                        gap: "25px",
                    }}
                >
                    {favorites.map((course) => (
                        <div
                            key={course.id}
                            style={{
                                position: "relative",
                                borderRadius: "15px",
                                overflow: "hidden",
                                backgroundColor: "#fff",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                transition: "all 0.3s ease",
                                height: "100%",
                                display: "flex",
                                flexDirection: "column",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = "translateY(-5px)";
                                e.currentTarget.style.boxShadow =
                                    "0 8px 20px rgba(0,0,0,0.15)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow =
                                    "0 4px 12px rgba(0,0,0,0.1)";
                            }}
                        >
                            {/* Wraps course info in a link to the specific details page */}
                            <Link
                                to={`/course/${course.id}`}
                                style={{
                                    textDecoration: "none",
                                    color: "inherit",
                                    flexGrow: 1,
                                }}
                            >
                                <img
                                    src={course.img}
                                    alt={course.title}
                                    style={{
                                        width: "100%",
                                        height: "160px",
                                        objectFit: "cover",
                                    }}
                                />

                                <div style={{ padding: "20px" }}>
                                    <h3 style={{ fontSize: "1.2rem", margin: "0 0 8px 0", color: "#333" }}>
                                        {course.title}
                                    </h3>
                                    <p style={{ fontSize: "0.9rem", color: "#666" }}>
                                        {course.genre}
                                    </p>
                                </div>
                            </Link>

                            {/* Remove button that triggers the delete function and changes text while processing */}
                            <button
                                onClick={(e) => removeFavorite(e, course.id)}
                                disabled={deletingId === course.id}
                                style={{
                                    position: "absolute",
                                    bottom: "15px",
                                    right: "15px",
                                    backgroundColor: "#fff1f1",
                                    color: "#ff4d4d",
                                    border: "1px solid #ffcccc",
                                    padding: "8px 15px",
                                    borderRadius: "8px",
                                    cursor: deletingId === course.id ? "not-allowed" : "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    fontWeight: "bold",
                                    fontSize: "0.85rem",
                                    opacity: deletingId === course.id ? 0.5 : 1,
                                    zIndex: 10,
                                }}
                            >
                                <FaTrashAlt />
                                {deletingId === course.id ? "Removing..." : "Remove"}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}