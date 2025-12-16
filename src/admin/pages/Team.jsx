import { team } from "../data/mockData";

export default function Team() {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Team</h3>
          <p>Manage staff profiles (mock)</p>
        </div>
        <button className="btn btn-primary btn-sm">Add Member</button>
      </div>

      <div className="card-grid">
        {team.map((member) => (
          <div key={member.id} className="card mini">
            <div className="user-stack">
              <div className="avatar">{member.avatar}</div>
              <div>
                <div className="stack-title">{member.name}</div>
                <div className="stack-sub">{member.role}</div>
              </div>
            </div>
            <p className="stack-sub mt-2">{member.bio}</p>
            <div className="stack-sub">{member.email}</div>
            <div className="stack-sub">{member.phone}</div>
            <div className="btn-group mt-2">
              <button className="btn btn-outline-primary btn-sm">Edit</button>
              <button className="btn btn-light btn-sm">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


