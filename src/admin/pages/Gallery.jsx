import { useMemo, useState } from "react";
import { gallery } from "../data/mockData";

const categories = ["All", "Academic", "Sports", "Events", "Campus"];

export default function Gallery() {
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    if (category === "All") return gallery;
    return gallery.filter((g) => g.category === category);
  }, [category]);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3>Gallery</h3>
          <p>Manage media assets (mock)</p>
        </div>
        <div className="filter-bar">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button className="btn btn-primary btn-sm">Upload</button>
        </div>
      </div>

      <div className="card-grid">
        {filtered.map((item) => (
          <div key={item.id} className="card mini">
            <div className="stack-title">{item.title}</div>
            <div className="stack-sub">{item.category}</div>
            <p className="stack-sub">{item.description}</p>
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


