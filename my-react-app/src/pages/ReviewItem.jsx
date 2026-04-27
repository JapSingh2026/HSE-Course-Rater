import React from "react";

export default function ReviewItem({ review }) {
    // 1. Map out the Star Ratings from the 'ratings' object
    const starRatings = [
        { label: "Content", val: review.ratings?.content },
        { label: "Instructor", val: review.ratings?.instructor },
        { label: "Materials", val: review.ratings?.materials },
        { label: "Engagement", val: review.ratings?.engagement },
        { label: "Clarity", val: review.ratings?.clarity },
        { label: "Organization", val: review.ratings?.organization },
        { label: "Difficulty", val: review.ratings?.difficulty },
        { label: "Overall", val: review.ratings?.overall },
    ];

    // 2. Map out the Dropdown selections from the 'dropdowns' object
    const courseDetails = [
        { label: "Course Level", val: review.dropdowns?.courseLevel },
        { label: "Recommended", val: review.dropdowns?.recommend },
        { label: "Workload", val: review.dropdowns?.workload },
        { label: "Pace", val: review.dropdowns?.pace },
        { label: "Support", val: review.dropdowns?.support },
    ];

    const renderStars = (count) => {
        const num = parseInt(count) || 0;
        return (
            <span style={{ color: "#ffc107", letterSpacing: "2px" }}>
                {"★".repeat(num)}{"☆".repeat(5 - num)}
            </span>
        );
    };

    return (
        <div style={{
            border: "1px solid #e0e0e0",
            padding: "20px",
            borderRadius: "12px",
            backgroundColor: '#fff',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
            marginBottom: "10px"
        }}>
            {/* Header: Teacher Name */}
            <div style={{ marginBottom: "15px", borderBottom: "2px solid #f5f5f5", paddingBottom: "10px" }}>
                <h3 style={{ margin: 0, color: "#2c3e50", fontSize: "1.2rem" }}>
                    Teacher: <span style={{ fontWeight: "400" }}>{review.teacherName}</span>
                </h3>
            </div>

            {/* Section 1: Star Ratings Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '15px',
                marginBottom: "20px"
            }}>
                {starRatings.map((rating) => (
                    <div key={rating.label} style={{ fontSize: '14px', color: "#555" }}>
                        <div style={{ fontWeight: "600", marginBottom: "2px" }}>{rating.label}</div>
                        {renderStars(rating.val)}
                    </div>
                ))}
            </div>

            {/* Section 2: Course Logistics (Dropdown Info) */}
            <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                padding: "15px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px",
                border: "1px solid #efefef"
            }}>
                {courseDetails.map((detail) => (
                    <div key={detail.label} style={{
                        fontSize: '12px',
                        padding: "5px 10px",
                        backgroundColor: "#fff",
                        border: "1px solid #ddd",
                        borderRadius: "20px",
                        color: "#666"
                    }}>
                        <strong style={{ color: "#333" }}>{detail.label}:</strong> {detail.val}
                    </div>
                ))}
            </div>
        </div>
    );
}