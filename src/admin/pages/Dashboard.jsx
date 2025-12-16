import { useMemo, useState } from "react";
import { CalendarDays, CheckCircle, MessageCircle, Plus } from "lucide-react";
import { kpis, contacts, testimonials as seedTestimonials, events } from "../data/mockData";

export default function Dashboard() {
  const [localTestimonials, setLocalTestimonials] = useState(seedTestimonials);

  const pendingCount = useMemo(
    () => localTestimonials.filter((t) => t.status === "Pending").length,
    [localTestimonials]
  );

  const handleApprove = (id) => {
    setLocalTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "Approved" } : t))
    );
  };

  const handleBulkApprove = () => {
    setLocalTestimonials((prev) =>
      prev.map((t) => (t.status === "Pending" ? { ...t, status: "Approved" } : t))
    );
  };

  return (
    <div className="admin-grid">
      <section className="card kpi-grid">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="kpi-card">
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className={`kpi-delta ${kpi.tone}`}>{kpi.delta}</div>
          </div>
        ))}
      </section>

      <section className="card card-split">
        <div className="card-header">
          <div>
            <h3>Recent Contacts</h3>
            <p>Latest parent inquiries</p>
          </div>
          <button 
            type="button" 
            className="btn btn-primary btn-sm"
            onClick={() => window.location.href = '/admin/contacts'}
          >
            <Plus size={14} className="me-1" />
            View All
          </button>
        </div>
        <div className="table">
          <div className="table-head">
            <span>Parent</span>
            <span>Subject</span>
            <span>Priority</span>
            <span>Status</span>
            <span>Received</span>
          </div>
          {contacts.map((c) => (
            <div key={c.id} className="table-row">
              <span>{c.name}</span>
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
            </div>
          ))}
        </div>
      </section>

      <section className="card card-split">
        <div className="card-header">
          <div>
            <h3>Testimonials Queue</h3>
            <p>
              Review and approve parent feedback{" "}
              {pendingCount > 0 && (
                <span className="pill status-pending">
                  {pendingCount} pending
                </span>
              )}
            </p>
          </div>
          <button 
            type="button" 
            className="btn btn-outline-primary btn-sm"
            onClick={handleBulkApprove}
            disabled={pendingCount === 0}
          >
            <CheckCircle size={14} className="me-1" />
            Bulk Approve Pending
          </button>
        </div>
        <div className="testimonial-list">
          {localTestimonials.map((t) => (
            <div key={t.id} className="testimonial-item">
              <div>
                <div className="testimonial-title">{t.title}</div>
                <div className="testimonial-meta">
                  {t.parent} • {t.child} •{" "}
                  <span className="testimonial-stars">
                    {"★".repeat(t.rating).padEnd(5, "☆")}
                  </span>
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
                  <button
                    type="button"
                    className="btn btn-light btn-sm"
                    disabled={t.status === "Approved"}
                    onClick={() => handleApprove(t.id)}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => console.log("Edit testimonial", t.id)}
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card card-split">
        <div className="card-header">
          <div>
            <h3>Upcoming Events</h3>
            <p>Keep the calendar updated</p>
          </div>
          <button 
            type="button" 
            className="btn btn-primary btn-sm"
            onClick={() => window.location.href = '/admin/events'}
          >
            <CalendarDays size={14} className="me-1" />
            Manage Events
          </button>
        </div>
        <div className="event-list">
          {events.map((e) => (
            <div key={e.id} className="event-item">
              <div className="event-date">{e.date}</div>
              <div className="event-title">{e.title}</div>
              <span
                className={`pill status-${e.status
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {e.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="card feedback-card">
        <div className="card-header">
          <div>
            <h3>Quick Reply</h3>
            <p>Send a response to parents</p>
          </div>
        </div>
        <div className="feedback-body">
          <textarea
            rows="3"
            placeholder="Write a quick update or announcement..."
          />
          <div className="feedback-actions">
            <button 
              type="button" 
              className="btn btn-outline-secondary btn-sm"
              onClick={() => alert('Draft saved (mock)')}
            >
              <MessageCircle size={14} className="me-1" />
              Save Draft
            </button>
            <button 
              type="button" 
              className="btn btn-primary btn-sm"
              onClick={() => alert('Message sent (mock)')}
            >
              Send
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

