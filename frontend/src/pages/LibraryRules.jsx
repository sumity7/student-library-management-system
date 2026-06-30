import React from "react";
import StudentLayout from "../components/StudentLayout";

const rules = [
  "Maintain silence in the library.",
  "No mobile phone usage.",
  "Keep your place clean.",
  "Return books on time.",
  "Do not damage library property.",
  "Follow library staff instructions.",
  "Food and drinks are not allowed.",
];

export default function LibraryRules() {
  return (
    <StudentLayout title="Library Rules">
      <div className="card" style={{ maxWidth: 560 }}>
        <div className="card-title">🛡️ Please Follow These Rules</div>
        {rules.map((r, i) => (
          <div key={i} style={{ display: "flex", gap: 10, padding: "10px 0", borderBottom: i < rules.length - 1 ? "1px solid var(--border-soft)" : "none" }}>
            <span style={{ color: "var(--amber-400)" }}>★</span>
            <span style={{ color: "var(--text-light)", fontSize: 13.5 }}>{r}</span>
          </div>
        ))}
      </div>
    </StudentLayout>
  );
}
