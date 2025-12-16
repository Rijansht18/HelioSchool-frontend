import { programs } from "../data/mockData";

export default function Programs() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Programs</h3>
          <p>Manage academic programs (mock)</p>
        </div>
        <button className="btn btn-primary btn-sm">Add Program</button>
      </div>

      <div className="card-grid">
        {programs.map((p) => (
          <div key={p.id} className="card mini">
            <div className="stack-title">{p.name}</div>
            <div className="stack-sub">{p.duration}</div>
            <div className="pill priority-medium mt-2">{p.eligibility}</div>
            <p className="stack-sub mt-2">{p.description}</p>
            <div className="btn-group mt-2">
              <button className="btn btn-outline-primary btn-sm">Edit</button>
              <button className="btn btn-light btn-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


