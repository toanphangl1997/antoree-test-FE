import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.scss";

interface NavbarProps {
  isLoggedIn: boolean;
  name?: string;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isLoggedIn, name, onLogout }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">English Learning</div>
      <div className="links">
        <Link to="/">Home</Link>
        {isLoggedIn ? (
          <>
            <Link to="/bookmarks">Bookmarks</Link>
            <span className="username">Hi, {name || "User"}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
