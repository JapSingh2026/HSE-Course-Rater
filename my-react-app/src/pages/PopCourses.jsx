import React from "react";
import { Link } from "react-router-dom";

export default function PopCourses({ courses }) {
    return (
        // Uses CSS Grid to create a responsive row of cards that wrap automatically
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "25px",
            width: "100%"
        }}>
            {/* Maps through the courses array passed as a prop to create each card */}
            {courses.map((course) => (
                <Link
                    to={`/course/${course.id}`}
                    key={course.id}
                    style={{ textDecoration: "none", color: "inherit" }}
                >
                    <div style={{
                        backgroundColor: "#fff",
                        borderRadius: "15px",
                        overflow: "hidden",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        transition: "all 0.3s ease",
                        cursor: "pointer",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column"
                    }}
                        // Adds a "lift" effect and deeper shadow when the user hovers over a card
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-8px)";
                            e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)";
                        }}
                        // Resets the card position and shadow when the mouse leaves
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
                        {/* Displays the course title and genre inside the card padding */}
                        <div style={{ padding: "20px", flexGrow: 1 }}>
                            <h4 style={{ margin: "0 0 8px 0", fontSize: "1.2rem" }}>{course.title}</h4>
                            <p style={{ margin: 0, fontSize: "0.9rem", color: "#666" }}>{course.genre}</p>
                            <div style={{ marginTop: "20px", color: "#007bff", fontWeight: "bold", fontSize: "0.85rem" }}>
                                View Details & Reviews →
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}