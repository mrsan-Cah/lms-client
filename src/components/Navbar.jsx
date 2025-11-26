import React, { useContext } from "react";
import { FaUserCircle, FaBook, FaSignOutAlt } from "react-icons/fa";
import { StudentAuthContext } from "../context/StudentAuthContext";

export default function Navbar() {
  const { studentData, logout } = useContext(StudentAuthContext);

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 30px",
    backgroundColor: "#4f46e5",
    color: "white",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  };

  const linkContainerStyle = {
    display: "flex",
    gap: "25px",
    alignItems: "center",
  };

  const linkStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
    fontWeight: "500",
    fontSize: "16px",
    padding: "6px 10px",
    borderRadius: "6px",
    transition: "all 0.2s",
  };

  const logoutStyle = {
    ...linkStyle,
    backgroundColor: "#e11d48", // red background
    color: "white",
    fontWeight: 600,
  };

  const linkHover = (e) => {
    e.target.style.backgroundColor = "rgba(255,255,255,0.2)";
  };

  const linkLeave = (e) => {
    e.target.style.backgroundColor = "transparent";
  };

  return (
    <nav style={navStyle}>
      <h2 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <FaUserCircle />
        {studentData?.name || "Student Dashboard"}
      </h2>

      <div style={linkContainerStyle}>
        <div
          style={linkStyle}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          <FaUserCircle /> Info
        </div>

        <div
          style={linkStyle}
          onMouseEnter={linkHover}
          onMouseLeave={linkLeave}
        >
          <FaBook /> Notes
        </div>

        <div style={logoutStyle} onClick={logout}>
          <FaSignOutAlt /> Logout
        </div>
      </div>
    </nav>
  );
}
