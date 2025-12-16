import { testimonials } from "../data/mockData";

export default function Testimonials() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Testimonials</h3>
          <p>Review, approve, or edit parent feedback</p>
        </div>
        <div className="filter-bar">
          <select className="form-select">
            <option>All statuses</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </div>
      </div>

      <div className="testimonial-list stacked">
        {testimonials.map((t) => (
          <div key={t.id} className="testimonial-item wide">
            <div>
              <div className="testimonial-title">{t.title}</div>
              <div className="testimonial-meta">
                {t.parent} • {t.child} • {"★".repeat(t.rating).padEnd(5, "☆")}
              </div>
            </div>
            <div className="testimonial-actions">
              <span
                className={`pill status-${t.status
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {t.status}
              </span>
              <div className="btn-group">
                <button className="btn btn-primary btn-sm">Approve</button>
                <button className="btn btn-outline-secondary btn-sm">
                  Edit
                </button>
                <button className="btn btn-light btn-sm">Reject</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

