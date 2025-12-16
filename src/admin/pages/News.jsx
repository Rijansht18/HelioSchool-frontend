import { news } from "../data/mockData";

export default function News() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>News</h3>
          <p>Publish announcements (mock)</p>
        </div>
        <button className="btn btn-primary btn-sm">New Article</button>
      </div>

      <div className="table">
        <div className="table-head">
          <span>Title</span>
          <span>Author</span>
          <span>Status</span>
          <span>Date</span>
          <span>Actions</span>
        </div>
        {news.map((n) => (
          <div key={n.id} className="table-row">
            <span>
              <div className="stack-title">{n.title}</div>
              <div className="stack-sub">{n.excerpt}</div>
            </span>
            <span>{n.author}</span>
            <span>
              <span className={`pill status-${n.status.toLowerCase()}`}>
                {n.status}
              </span>
            </span>
            <span>{n.date}</span>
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


