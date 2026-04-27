// ReviewList.jsx
import React from "react";
import ReviewItem from "./ReviewItem";

export default function ReviewList({ reviews }) {
    return (
        <div style={{ marginTop: "40px" }}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
                borderBottom: "2px solid #333",
                paddingBottom: "10px"
            }}>
                <h2 style={{ margin: 0 }}>Student Feedback</h2>
                
                {/* Displays the total number of reviews and handles singular/plural text */}
                <span style={{
                    backgroundColor: "#333",
                    color: "#fff",
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "14px"
                }}>
                    {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
                </span>
            </div>

            {/* Displays a placeholder message if the reviews array is empty */}
            {reviews.length === 0 ? (
                <div style={{
                    textAlign: "center",
                    padding: "40px",
                    border: "2px dashed #ddd",
                    borderRadius: "12px",
                    color: "#888",
                    backgroundColor: "#fafafa"
                }}>
                    <p style={{ margin: 0, fontSize: "1.1rem" }}>No reviews yet.</p>
                    <p style={{ fontSize: "0.9rem" }}>Be the first to share your experience!</p>
                </div>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    {/* Reverses the array so that the newest reviews are displayed at the top */}
                    {[...reviews].reverse().map((review) => (
                        <ReviewItem
                            key={review.id || review.createdAt || Math.random()}
                            review={review}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}