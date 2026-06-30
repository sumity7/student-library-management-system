import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api/client";
import { useToast } from "../../components/Toast";

const emptyForm = { title: "", author: "", category: "", quantity: 1, isDigital: false, fileSize: "" };

export default function AdminBooks() {
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const showToast = useToast();

  const load = async () => {
    const res = await api.get("/books");
    setBooks(res.data.books);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/books/${editingId}`, form);
        showToast("Book updated");
      } else {
        await api.post("/books", form);
        showToast("Book added");
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || "Failed", "error");
    }
  };

  const edit = (b) => {
    setForm({ title: b.title, author: b.author, category: b.category, quantity: b.quantity, isDigital: b.isDigital, fileSize: b.fileSize });
    setEditingId(b._id);
    setShowForm(true);
  };

  const remove = async (id) => {
    if (!confirm("Delete this book?")) return;
    await api.delete(`/books/${id}`);
    load();
  };

  return (
    <AdminLayout title="Manage Books">
      <div className="flex-between mb-12">
        <p className="muted">{books.length} books in catalog</p>
        <button className="btn btn-primary" onClick={() => { setForm(emptyForm); setEditingId(null); setShowForm(!showForm); }}>
          + Add Book
        </button>
      </div>

      {showForm && (
        <div className="card mb-12">
          <div className="card-title">{editingId ? "Edit Book" : "Add New Book"}</div>
          <form onSubmit={submit}>
            <div className="field-row">
              <div className="field">
                <label>Title</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="field">
                <label>Author</label>
                <input required value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Category</label>
                <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
              </div>
              <div className="field">
                <label>Quantity</label>
                <input type="number" min="0" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Digital File Size (optional)</label>
                <input value={form.fileSize} onChange={(e) => setForm({ ...form, fileSize: e.target.value })} placeholder="e.g. 3.5 MB" />
              </div>
              <div className="field">
                <label>Available in Digital Library</label>
                <select value={form.isDigital ? "yes" : "no"} onChange={(e) => setForm({ ...form, isDigital: e.target.value === "yes" })}>
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                </select>
              </div>
            </div>
            <button className="btn btn-primary">{editingId ? "Update Book" : "Add Book"}</button>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b._id}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.category}</td>
                  <td>{b.quantity}</td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => edit(b)}>✏️</button>
                    <button className="btn btn-danger btn-sm" style={{ marginLeft: 6 }} onClick={() => remove(b._id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
