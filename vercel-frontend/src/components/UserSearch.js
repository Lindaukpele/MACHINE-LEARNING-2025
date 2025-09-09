import React, { useState } from "react";

const API_BASE = process.env.REACT_APP_API_BASE || "https://adaanalytics-1.onrender.com/api";

function UserSearch() {
  const [column, setColumn] = useState("name");
  const [value, setValue] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 50;

  // Unified fetch
  const fetchData = async (type = "search", pageNumber = 1) => {
    setLoading(true);
    try {
      let url;
      if (type === "all") {
        url = `${API_BASE}/users/all?page=${pageNumber}&limit=${limit}`;
      } else {
        url = `${API_BASE}/users/search?column=${column}&value=${encodeURIComponent(value)}&page=${pageNumber}&limit=${limit}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      if (data.error) {
        alert(data.error);
        setUsers([]);
        setTotalRows(0);
        setTotalPages(0);
      } else {
        setUsers(data.users);
        setTotalRows(data.totalRows);
        setTotalPages(data.totalPages);
        setCurrentPage(pageNumber);
      }
    } catch (err) {
      console.error(err);
      alert("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    if (value.trim() === "") fetchData("all", newPage);
    else fetchData("search", newPage);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🔍 Search Users</h2>

      <div style={{ marginBottom: 10 }}>
        <select value={column} onChange={(e) => setColumn(e.target.value)}>
          <option value="name">Name</option>
          <option value="agency">Agency</option>
          <option value="location">Location</option>
          <option value="genres">Genres</option>
          <option value="website">Website</option>
        </select>

        <input
          type="text"
          placeholder={`Enter ${column}...`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          style={{ marginLeft: 10 }}
        />

        <button onClick={() => fetchData("search")} style={{ marginLeft: 10 }}>
          Search
        </button>

        <button onClick={() => fetchData("all")} style={{ marginLeft: 10 }}>
          Show All
        </button>
      </div>

      {loading && <p>Loading...</p>}

      {!loading && users.length > 0 && (
        <>
          <p>
            Found {totalRows} agents across {totalPages} pages. Page {currentPage}.
          </p>
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Agency</th>
                <th>Location</th>
                <th>Genres</th>
                <th>Website</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.agency}</td>
                  <td>{u.location}</td>
                  <td>{u.genres}</td>
                  <td>{u.website}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 10 }}>
            <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
              ◀ Previous
            </button>
            <span style={{ margin: "0 10px" }}>
              Page {currentPage} of {totalPages}
            </span>
            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
              Next ▶
            </button>
          </div>
        </>
      )}

      {!loading && users.length === 0 && <p>No results found</p>}
    </div>
  );
}

export default UserSearch;