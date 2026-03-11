import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function Navbar({ user, setUser }) {
  const navStyle = {
    padding: "15px 30px",
    background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100
  };

  const linkStyle = {
    color: "white",
    marginRight: "30px",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    transition: "color 0.3s ease, text-shadow 0.3s ease",
    cursor: "pointer",
    padding: "8px 12px",
    borderRadius: "4px"
  };

  const hoverStyle = {
    ...linkStyle,
    color: "#FFD700"
  };

  const handleHover = (e) => {
    e.currentTarget.style.color = "#FFD700";
    e.currentTarget.style.textShadow = "0 0 8px rgba(255, 215, 0, 0.5)";
  };

  const handleHoverOut = (e) => {
    e.currentTarget.style.color = "white";
    e.currentTarget.style.textShadow = "none";
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userEmail");
    setUser(null);
    setMenuOpen(false);
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(open => !open);
  const menuRef = useRef(null);

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav style={navStyle}>
      <div>
        <Link to="/" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleHoverOut}>Home</Link>
        {user ? (
          <>            
            {/* only drivers can create rides */}
            {user.role === "DRIVER" && (
              <Link to="/create-ride" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleHoverOut}>Create Ride</Link>
            )}
            {/* only drivers can see their rides */}
            {user.role === "DRIVER" && (
              <Link to="/my-rides" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleHoverOut}>My Rides</Link>
            )}
            {/* only riders can book rides */}
            {user.role === "RIDER" && (
              <Link to="/book-ride" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleHoverOut}>Book Ride</Link>
            )}
            {/* only riders can see bookings */}
            {user.role === "RIDER" && (
              <Link to="/bookings" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleHoverOut}>Bookings</Link>
            )}
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleHoverOut}>Login</Link>
            <Link to="/register" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleHoverOut}>Register</Link>
          </>
        )}
      </div>

      {user && (
        <div ref={menuRef} style={{ position: "relative" }}>
          <button
            onClick={toggleMenu}
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "24px",
              cursor: "pointer",
              padding: "4px"
            }}
            title="Profile"
          >
            👤
          </button>

          {menuOpen && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "120%",
                background: "white",
                color: "#333",
                border: "1px solid #ccc",
                borderRadius: "6px",
                width: "220px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                padding: "12px",
                zIndex: 200
              }}
            >
              <div style={{ marginBottom: "8px", fontWeight: "bold" }}>
                {user.name || "(no name)"}
              </div>
              <div style={{ fontSize: "12px", marginBottom: "6px" }}>
                📧 {user.email}
              </div>
              {user.mobileNumber && (
                <div style={{ fontSize: "12px", marginBottom: "6px" }}>
                  📞 {user.mobileNumber}
                </div>
              )}
              <Link
                to="/change-password"
                style={{
                  ...linkStyle,
                  display: "block",
                  fontSize: "12px",
                  marginBottom: "8px"
                }}
                onMouseEnter={handleHover}
                onMouseLeave={handleHoverOut}
                onClick={() => setMenuOpen(false)}
              >
                Change Password
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  width: "100%",
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  padding: "8px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "14px"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#c82333"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#dc3545"; }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;