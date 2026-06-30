import React, { useEffect, useState } from "react";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async (q) => {
    setLoading(true);
    const res = await api.get("/books", { params: { search: q } });
    setBooks(res.data.books);
    setLoading(false);
  };

  useEffect(() => {
    load("");
  }, []);

  const onSearch = (e) => {
    e.preventDefault();
    load(search);
  };

  return (
    <StudentLayout title="All Books">
      <div className="card">
        <form onSubmit={onSearch} className="flex-between" style={{ marginBottom: 16, gap: 10 }}>
          <input
            placeholder="Search books by title, author or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              background: "var(--navy-850)",
              border: "1px solid var(--border-soft)",
              borderRadius: 8,
              padding: "11px 13px",
              color: "var(--text-light)",
            }}
          />
          <button className="btn btn-primary">Search</button>
        </form>

        {loading ? (
          <p className="muted">Loading...</p>
        ) : books.length === 0 ? (
          <div className="empty-state">No books found.</div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Author</th>
                  <th>Category</th>
                  <th>Available</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b) => (
                  <tr key={b._id}>
                    <td>{b.title}</td>
                    <td>{b.author}</td>
                    <td>{b.category}</td>
                    <td>
                      <span className={`badge ${b.available ? "badge-success" : "badge-danger"}`}>
                        {b.available ? "Yes" : "No"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
