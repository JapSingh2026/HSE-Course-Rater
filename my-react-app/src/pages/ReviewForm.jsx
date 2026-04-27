<<<<<<< HEAD
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { courses } from "../data";

export default function ReviewForm() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get the ID from the URL (e.g., /review?id=2520)
    const query = new URLSearchParams(location.search);
    const courseId = query.get("id");
    
    // Find the specific course object from our data
    const selectedCourse = courses.find(c => c.id.toString() === courseId);

    const [ratings, setRatings] = useState({ content: "", instructor: "", materials: "", overall: "" });

    const handleChange = (e) => setRatings({ ...ratings, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const existingReviews = JSON.parse(localStorage.getItem("reviews")) || [];
        
        // Save the review with the specific courseId
        const newReview = { ...ratings, courseId: courseId, courseTitle: selectedCourse.title };
        localStorage.setItem("reviews", JSON.stringify([newReview, ...existingReviews]));

        // Navigate to the reviews page for THIS specific course
        navigate(`/reviews?id=${courseId}`);
    };

    if (!selectedCourse) return <p>Course not found.</p>;

    return (
        <div className="review-form-page">
            <h2>Review for {selectedCourse.title}</h2>
            <form onSubmit={handleSubmit}>
                {["content", "instructor", "materials", "overall"].map((category) => (
                    <div className="question" key={category}>
                        <label>Rate the {category}:</label>
                        <div className="stars">
                            {[5, 4, 3, 2, 1].map((num) => (
                                <React.Fragment key={num}>
                                    <input type="radio" id={`${category}${num}`} name={category} value={num} onChange={handleChange} required />
                                    <label htmlFor={`${category}${num}`}>&#9733;</label>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                ))}
                <button type="submit">Submit Review</button>
=======
// ReviewForm.jsx
import React, { useState } from "react";

export default function ReviewForm({ onAddReview }) {
    // State to store the teacher's name
    const [teacherName, setTeacherName] = useState("");

    // State to store all the star-based ratings in one object
    const [ratings, setRatings] = useState({
        content: "",
        instructor: "",
        materials: "",
        overall: "",
        engagement: "",
        difficulty: "",
        clarity: "",
        organization: "",
    });

    // State to store all the dropdown selection data
    const [dropdowns, setDropdowns] = useState({
        courseLevel: "",
        recommend: "",
        workload: "",
        pace: "",
        support: "",
    });

    // Updates the ratings object when a star is clicked
    const handleRatingChange = (e) => {
        const { name, value } = e.target;
        setRatings((prev) => ({ ...prev, [name]: value }));
    };

    // Updates the dropdowns object when a selection is made
    const handleDropdownChange = (e) => {
        const { name, value } = e.target;
        setDropdowns((prev) => ({ ...prev, [name]: value }));
    };

    // Validates the inputs and sends the data to the parent component
    const handleSubmit = (e) => {
        e.preventDefault();

        // Check if teacher name is missing
        if (!teacherName.trim()) {
            alert("Please enter the teacher's name!");
            return;
        }

        // Check if any star ratings were left blank
        if (Object.values(ratings).some((val) => !val)) {
            alert("Please answer all rating questions!");
            return;
        }

        // Check if any dropdowns were left unselected
        if (Object.values(dropdowns).some((val) => !val)) {
            alert("Please answer all dropdown questions!");
            return;
        }

        // Sends the complete review data back to CourseDetails.jsx
        onAddReview({ teacherName, ratings, dropdowns });

        // Resets the form fields back to empty after successful submission
        setTeacherName("");
        setRatings({
            content: "", instructor: "", materials: "", overall: "",
            engagement: "", difficulty: "", clarity: "", organization: "",
        });
        setDropdowns({
            courseLevel: "", recommend: "", workload: "", pace: "", support: "",
        });
    };

    // Helper component to render the star icons for rating questions
    const StarInput = ({ name, question, currentValue }) => (
        <div style={{ marginBottom: "18px" }}>
            <p><strong>{question}</strong></p>
            <div style={{ display: "flex", flexDirection: "row-reverse", justifyContent: "flex-end", gap: "5px" }}>
                {[5, 4, 3, 2, 1].map((num) => (
                    <React.Fragment key={num}>
                        <input
                            type="radio"
                            id={`${name}${num}`}
                            name={name}
                            value={num}
                            onChange={handleRatingChange}
                            checked={currentValue === String(num)}
                            style={{ display: "none" }}
                        />
                        <label
                            htmlFor={`${name}${num}`}
                            style={{ fontSize: "28px", color: currentValue >= num ? "#ffc107" : "#ccc", cursor: "pointer" }}
                        >
                            ★
                        </label>
                    </React.Fragment>
                ))}
            </div>
        </div>
    );

    // Helper component to render the dropdown menus
    const Dropdown = ({ name, question, options, value }) => (
        <div style={{ marginBottom: "18px" }}>
            <p><strong>{question}</strong></p>
            <select name={name} value={value} onChange={handleDropdownChange} style={{ width: "100%", padding: "8px", marginTop: "5px" }}>
                <option value="">Select an option</option>
                {options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
        </div>
    );

    return (
        <div style={{ display: "flex", justifyContent: "center", backgroundColor: "#f5f5f5" }}>
            <form onSubmit={handleSubmit} style={{ border: "1px solid #ddd", padding: "24px", borderRadius: "10px", width: "100%", maxWidth: "500px", backgroundColor: "#ffffff" }}>
                <h3 style={{ textAlign: "center" }}>Course Review</h3>

                {/* Input for the teacher's name */}
                <div style={{ marginBottom: "18px" }}>
                    <p><strong>What is your teacher's name?</strong></p>
                    <input
                        type="text"
                        value={teacherName}
                        onChange={(e) => setTeacherName(e.target.value)}
                        placeholder="Enter teacher's name"
                        style={{ width: "100%", padding: "10px", marginTop: "5px" }}
                    />
                </div>

                {/* All rating and dropdown components */}
                <StarInput name="content" currentValue={ratings.content} question="How would you rate the quality of the content?" />
                <StarInput name="instructor" currentValue={ratings.instructor} question="How effective was the instructor?" />
                
                <Dropdown name="courseLevel" value={dropdowns.courseLevel} question="Course level?" options={["Beginner", "Intermediate", "Advanced"]} />
                <Dropdown name="recommend" value={dropdowns.recommend} question="Would you recommend it?" options={["Yes", "No", "Maybe"]} />

                <button type="submit" style={{ width: "100%", padding: "12px", backgroundColor: "#28a745", color: "white", cursor: "pointer" }}>
                    Submit Review
                </button>
>>>>>>> 2b50b35 (first commit)
            </form>
        </div>
    );
}