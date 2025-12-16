import { faqs } from "../data/mockData";

export default function FAQs() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>FAQs</h3>
          <p>Manage frequently asked questions (mock)</p>
        </div>
        <button className="btn btn-primary btn-sm">Add FAQ</button>
      </div>

      <div className="table">
        <div className="table-head">
          <span>Question</span>
          <span>Category</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {faqs.map((f) => (
          <div key={f.id} className="table-row">
            <span>
              <div className="stack-title">{f.question}</div>
              <div className="stack-sub">{f.answer}</div>
            </span>
            <span>
              <span className="pill priority-low">{f.category}</span>
            </span>
            <span>
              <span
                className={`pill status-${f.status.toLowerCase()}`}
              >
                {f.status}
              </span>
            </span>
            <span className="table-actions">
              <button className="btn btn-outline-primary btn-sm">Edit</button>
              <button className="btn btn-light btn-sm">Delete</button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


