//CourseDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { courses } from "../data";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";
import axios from "axios";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function CourseDetails() {
    // Grabs the ID from the URL (/course/1) to identify which course to show
    const { id } = useParams();
    const course = courses.find((c) => String(c.id) === id);

    const [reviews, setReviews] = useState([]);
    const [isFavorited, setIsFavorited] = useState(false);
    const token = localStorage.getItem("token");

    // Pulls reviews from LocalStorage using a unique key for this specific course ID
    useEffect(() => {
        const storageKey = `reviews_course_${id}`;
        const savedReviews = JSON.parse(localStorage.getItem(storageKey)) || [];
        setReviews(savedReviews);
    }, [id]);

    // Updates state and saves the new review back to LocalStorage
    const handleNewReview = (newReview) => {
        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem(`reviews_course_${id}`, JSON.stringify(updatedReviews));
    };

    // Asks the backend for the user's favorites list to see if this course is already liked
    useEffect(() => {
        if (!token || !course) return;

        axios.get("http://localhost:5005/api/favorites", {
            headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
            const exists = res.data.some((f) => String(f.id) === String(course.id));
            setIsFavorited(exists);
        })
        .catch((err) => console.error("Error checking favorite status", err));
    }, [course, token]);

    // Sends a POST to add or a DELETE to remove the course from the database favorites
    const toggleFavorite = async () => {
        if (!token) return alert("Login required");

        try {
            if (isFavorited) {
                await axios.delete(`http://localhost:5005/api/favorites/${course.id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                await axios.post("http://localhost:5005/api/favorites", { course }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            setIsFavorited((prev) => !prev);
        } catch (err) {
            console.error("Favorite toggle failed", err);
        }
    };

    if (!course) return <h2 style={{ padding: "20px" }}>Course not found</h2>;

    return (
        <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px", fontFamily: "sans-serif", backgroundColor: "#fff", borderRadius: "12px", boxShadow: "0 6px 20px rgba(0,0,0,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                <h1 style={{ fontSize: "2rem", margin: 0 }}>{course.title}</h1>
                <button onClick={toggleFavorite} style={{ fontSize: "30px", border: "none", background: "none", cursor: "pointer" }}>
                    {isFavorited ? <FaHeart color="#ff4d4d" /> : <FaRegHeart color="#aaa" />}
                </button>
            </div>

            <p><strong>Genre:</strong> {course.genre}</p>
            <img src={course.img} alt={course.title} style={{ width: "100%", height: "350px", objectFit: "cover", borderRadius: "12px", marginBottom: "25px" }} />

            <div style={{ backgroundColor: "#f9f9f9", padding: "20px", borderRadius: "10px", borderLeft: "6px solid #007bff", marginBottom: "30px" }}>
                <h3 style={{ marginTop: 0, color: "#007bff" }}>Course Description</h3>
                <p>{course.description}</p>
            </div>

            <div style={{ marginBottom: "30px" }}>
                <h3 style={{ color: "#007bff", marginBottom: "10px" }}>Reviews</h3>
                <ReviewForm onAddReview={handleNewReview} />
                <ReviewList reviews={reviews} />
            </div>
        </div>
    );
}