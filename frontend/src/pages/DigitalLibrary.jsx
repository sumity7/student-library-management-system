import React, { useEffect, useState } from "react";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";
import { useToast } from "../components/Toast";

export default function DigitalLibrary() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const showToast = useToast();

  const load = async (q) => {
    setLoading(true);
    const res = await api.get("/books", { params: { search: q, digital: true } });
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

  const download = (book) => {
    showToast(`Downloading "${book.title}"...`, "success");
  };

  return (
    <StudentLayout title="Digital Library">
      <div className="card">
        <form onSubmit={onSearch} className="flex-between" style={{ marginBottom: 16, gap: 10 }}>
          <input
            placeholder="Search digital books..."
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
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
            {books.map((b) => (
              <div key={b._id} className="card" style={{ background: "var(--navy-850)" }}>
                <div style={{ fontWeight: 700, color: "var(--text-light)", fontSize: 13.5, marginBottom: 4 }}>{b.title}</div>
                <div className="muted" style={{ fontSize: 12, marginBottom: 2 }}>{b.author}</div>
                <div className="muted" style={{ fontSize: 11, marginBottom: 10 }}>{b.fileSize}</div>
                <button className="btn btn-outline btn-sm btn-block" onClick={() => download(b)}>⬇ Download</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
