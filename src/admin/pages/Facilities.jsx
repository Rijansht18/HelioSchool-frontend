import { facilities } from "../data/mockData";

export default function Facilities() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Facilities</h3>
          <p>Manage school facilities (mock)</p>
        </div>
        <button className="btn btn-primary btn-sm">Add Facility</button>
      </div>

      <div className="card-grid">
        {facilities.map((f) => (
          <div key={f.id} className="card mini">
            <div className="stack-title">
              <i className={`bi ${f.icon} me-2`}></i>
              {f.name}
            </div>
            <p className="stack-sub mt-2">{f.description}</p>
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


