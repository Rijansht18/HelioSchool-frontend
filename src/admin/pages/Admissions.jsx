import { useMemo, useState } from "react";
import { admissions } from "../data/mockData";

const statusOptions = ["All", "Pending", "Approved", "Rejected", "Waitlisted"];

export default function Admissions() {
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return admissions.filter((a) => {
      const matchesStatus = status === "All" || a.status === status;
      const matchesQuery =
        !query ||
        a.student.toLowerCase().includes(query.toLowerCase()) ||
        a.parent.toLowerCase().includes(query.toLowerCase()) ||
        a.email.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [status, query]);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Admissions</h3>
          <p>Review applications with mock data</p>
        </div>
        <div className="filter-bar">
          <input
            className="form-control"
            placeholder="Search student or parent"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {statusOptions.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="table">
        <div className="table-head">
          <span>Student</span>
          <span>Grade</span>
          <span>Parent</span>
          <span>Status</span>
          <span>Submitted</span>
          <span>Actions</span>
        </div>
        {filtered.map((a) => (
          <div key={a.id} className="table-row">
            <span>
              <div className="user-stack">
                <div className="avatar sm">{a.student[0]}</div>
                <div>
                  <div className="stack-title">{a.student}</div>
                  <div className="stack-sub">{a.email}</div>
                </div>
              </div>
            </span>
            <span>{a.grade}</span>
            <span>{a.parent}</span>
            <span>
              <span
                className={`pill status-${a.status.toLowerCase()}`}
              >
                {a.status}
              </span>
            </span>
            <span>{a.submitted}</span>
            <span className="table-actions">
              <button className="btn btn-light btn-sm">View</button>
              <button className="btn btn-outline-primary btn-sm">Update</button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


