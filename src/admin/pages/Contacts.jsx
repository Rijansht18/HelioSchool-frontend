import { contacts } from "../data/mockData";

export default function Contacts() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Contacts</h3>
          <p>Manage parent inquiries and follow-ups</p>
        </div>
        <div className="filter-bar">
          <select className="form-select">
            <option>All priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <select className="form-select">
            <option>All statuses</option>
            <option>New</option>
            <option>In Review</option>
            <option>Closed</option>
          </select>
        </div>
      </div>
      <div className="table">
        <div className="table-head">
          <span>Parent</span>
          <span>Subject</span>
          <span>Priority</span>
          <span>Status</span>
          <span>Received</span>
          <span>Actions</span>
        </div>
        {contacts.map((c) => (
          <div key={c.id} className="table-row">
            <span>
              <div className="user-stack">
                <div className="avatar sm">{c.name[0]}</div>
                <div>
                  <div className="stack-title">{c.name}</div>
                  <div className="stack-sub">{c.email}</div>
                </div>
              </div>
            </span>
            <span>{c.subject}</span>
            <span>
              <span className={`pill priority-${c.priority.toLowerCase()}`}>
                {c.priority}
              </span>
            </span>
            <span>
              <span
                className={`pill status-${c.status
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {c.status}
              </span>
            </span>
            <span>{c.receivedAt}</span>
            <span className="table-actions">
              <button className="btn btn-light btn-sm">Assign</button>
              <button className="btn btn-outline-primary btn-sm">Reply</button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

