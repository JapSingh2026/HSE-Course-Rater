import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ setIsAuthenticated }) {
    const navigate = useNavigate();

    // This is the core logic of the logout function when a user clicks the logout button
    // The user is no longer logged in or authenticated and the user is redirected to login page
    const handleLogout = () => {
        localStorage.removeItem("token");
        setIsAuthenticated(false);
        navigate("/login");
    };
// Returns navbar 
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 20px',
            backgroundColor: '#0b3d91',
            color: 'white',
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            borderRadius: '0 0 10px 10px'
        }}>
            <div style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
                HSE Course Rater
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
                <Link to="/favorites" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Favorites</Link>
                <Link to="/courses" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Courses</Link>
                <button
                    onClick={handleLogout}
                    style={{
                        padding: '6px 12px',
                        backgroundColor: 'grey',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: '500'
                    }}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}
