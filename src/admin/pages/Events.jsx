import { events } from "../data/mockData";

export default function Events() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Events</h3>
          <p>Keep the school calendar organized</p>
        </div>
        <button className="btn btn-primary btn-sm">Create Event</button>
      </div>

      <div className="event-grid">
        {events.map((e) => (
          <div key={e.id} className="event-card">
            <div className="event-date">{e.date}</div>
            <div className="event-title">{e.title}</div>
            <span className={`pill status-${e.status.toLowerCase()}`}>
              {e.status}
            </span>
            <div className="btn-group mt-2">
              <button className="btn btn-outline-primary btn-sm">Edit</button>
              <button className="btn btn-light btn-sm">Publish</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

