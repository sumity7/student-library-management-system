import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api/client";
import { useToast } from "../../components/Toast";

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const showToast = useToast();

  const load = async () => {
    const res = await api.get("/admin/students");
    setStudents(res.data.students);
  };

  useEffect(() => {
    load();
  }, []);

  const updateMembership = async (id, membership) => {
    await api.put(`/admin/students/${id}`, { membership, membershipActive: membership !== "Free" });
    showToast("Membership updated");
    load();
  };

  const remove = async (id) => {
    if (!confirm("Remove this student?")) return;
    await api.delete(`/admin/students/${id}`);
    load();
  };

  return (
    <AdminLayout title="Manage Students">
      <div className="card">
        <div className="card-title">{students.length} Registered Students</div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Membership</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s._id}>
                  <td>{s.fullName}</td>
                  <td>{s.email}</td>
                  <td>{s.course || "—"}</td>
                  <td>
                    <select
                      value={s.membership}
                      onChange={(e) => updateMembership(s._id, e.target.value)}
                      style={{ background: "var(--navy-850)", color: "var(--text-light)", border: "1px solid var(--border-soft)", borderRadius: 6, padding: "4px 8px", fontSize: 12 }}
                    >
                      <option value="Free">Free</option>
                      <option value="Standard">Standard</option>
                      <option value="Premium">Premium</option>
                    </select>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => remove(s._id)}>🗑️</button>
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
