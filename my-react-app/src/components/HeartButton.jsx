import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";

// Component recieves the course's ID and user ID 
export default function FavoriteButton({ courseId, userId }) {
    const [isFavorited, setIsFavorited] = useState(false);

    // When the heart icon is clicked and the course is already favorited, it removes it from a favorite course
    const toggleFavorite = async () => {
        try {

            if (isFavorited) {
                await axios.delete(`/api/favorites/${courseId}`, {
                    data: { userId }
                });
            } else {
                // Otherwise when the icon is clicked, the course card is added to favorite page.
                await axios.post("/api/favorites", {
                    userId,
                    courseId
                });
            }

            setIsFavorited(!isFavorited);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <button onClick={toggleFavorite}>
            {/* Determines favorite state*/}
            {isFavorited ? (
                <FaHeart color="red" />
            ) : (
                <FaRegHeart />
            )}
        </button>
    );
}