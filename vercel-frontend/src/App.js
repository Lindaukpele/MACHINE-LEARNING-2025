import React from "react";
import UserSearch from "./components/UserSearch";

export default function App() {
  return (
    <div style={{ maxWidth: 900, margin: "24px auto", fontFamily: "Arial" }}>
      <h1>🚀 Ada Analytics Literary Agent</h1>
      <p>
        Search and filter the users database by any column: Name, Agency, Location, Genres, or Website.
      </p>
      <UserSearch />
    </div>
  );
}