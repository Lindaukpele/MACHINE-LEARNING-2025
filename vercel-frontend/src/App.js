import React from "react";
import UserSearch from "./components/UserSearch";

export default function App() {
  const containerStyle = {
    maxWidth: 900,
    margin: "24px auto",
    fontFamily: "Arial, sans-serif",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  };

  const headerStyle = {
    color: "#02081bff", // dark blue
    textAlign: "center",
    marginBottom: "12px",
  };

  const paragraphStyle = {
    textAlign: "center",
    color: "#555",
    marginBottom: "20px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}> Ada Analytics Literary Agent</h1>
      <p style={paragraphStyle}>
        Search and filter the database by Name, Agency, Location, Genres, or Website.
      </p>
      <UserSearch />
    </div>
  );
}