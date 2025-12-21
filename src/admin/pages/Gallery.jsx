import { useState } from "react";
import Dialog from "../../components/Common/Dialog";

const categories = ["All", "Academic", "Sports", "Events", "Campus"];

export default function Gallery() {
  const [galleryList, setGalleryList] = useState([]);
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "Academic",
    description: "",
    image: null,
    imagePreview: null,
  });
  const [imageError, setImageError] = useState("");

  const filtered = category === "All" 
    ? galleryList 
    : galleryList.filter((g) => g.category === category);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setImageError("Please select a valid image file");
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setImageError("Image size must be less than 5MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: file,
          imagePreview: reader.result,
        });
        setImageError("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = () => {
    setFormData({
      title: "",
      category: "Academic",
      description: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this image?")) {
      setGalleryList(galleryList.filter((g) => g.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: galleryList.length + 1,
      title: formData.title,
      category: formData.category,
      description: formData.description,
      image: formData.imagePreview || "/images/hero/hero-1.jpg",
    };
    setGalleryList([...galleryList, newItem]);
    setShowModal(false);
    setFormData({
      title: "",
      category: "Academic",
      description: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
  };

  const getCategoryBadgeClass = (cat) => {
    switch (cat) {
      case "Academic":
        return "badge bg-primary-subtle text-primary";
      case "Sports":
        return "badge bg-success-subtle text-success";
      case "Events":
        return "badge bg-warning-subtle text-warning";
      case "Campus":
        return "badge bg-info-subtle text-info";
      default:
        return "badge bg-secondary-subtle text-secondary";
    }
  };

  return (
    <>
      <style>{`
        .gallery-card {
          transition: transform 0.3s ease;
          position: relative;
        }
        .gallery-card:hover {
          transform: scale(1.05);
        }
        .gallery-card .delete-btn {
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .gallery-card:hover .delete-btn {
          opacity: 1;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Gallery</h1>
            <p className="text-muted mb-0">Manage media assets</p>
          </div>
          <button className="btn btn-primary" onClick={handleAdd}>
            <i className="bi bi-plus-circle me-2"></i>
            Upload Image
          </button>
        </div>

        {/* Category Filter */}
        <div className="mb-4">
          <ul className="nav nav-tabs">
            {categories.map((cat) => (
              <li key={cat} className="nav-item">
                <button
                  className={`nav-link ${category === cat ? "active" : ""}`}
                  onClick={() => setCategory(cat)}
                  type="button"
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Gallery Grid */}
        <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-3">
          {filtered.map((item) => (
            <div key={item.id} className="col">
              <div className="card border gallery-card position-relative">
                <img
                  src={item.image || "/images/hero/hero-1.jpg"}
                  alt={item.title}
                  className="card-img-top"
                  style={{ height: "192px", objectFit: "cover" }}
                />
                <button
                  className="btn btn-danger rounded-circle p-2 position-absolute top-0 end-0 m-2 delete-btn"
                  onClick={() => handleDelete(item.id)}
                  style={{ width: "36px", height: "36px" }}
                >
                  <i className="bi bi-x"></i>
                </button>
                <div className="card-body p-2">
                  <h6 className="card-title mb-1">{item.title}</h6>
                  <span className={getCategoryBadgeClass(item.category)}>
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upload Dialog */}
        <Dialog
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setFormData({
              title: "",
              category: "Academic",
              description: "",
              image: null,
              imagePreview: null,
            });
            setImageError("");
          }}
          title="Upload Image"
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowModal(false);
                  setFormData({
                    title: "",
                    category: "Academic",
                    description: "",
                    image: null,
                    imagePreview: null,
                  });
                  setImageError("");
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="gallery-form"
                className="btn btn-primary"
              >
                <i className="bi bi-upload me-2"></i>
                Upload Image
              </button>
            </>
          }
        >
          <form id="gallery-form" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Image *</label>
              <input
                type="file"
                className={`form-control ${imageError ? "is-invalid" : ""}`}
                accept="image/*"
                onChange={handleImageChange}
                required
              />
              {imageError && (
                <div className="invalid-feedback">{imageError}</div>
              )}
              <small className="text-muted">
                Supported formats: JPG, PNG, GIF. Max size: 5MB
              </small>
              {formData.imagePreview && (
                <div className="mt-3">
                  <img
                    src={formData.imagePreview}
                    alt="Preview"
                    className="img-fluid rounded"
                    style={{ maxHeight: "300px", maxWidth: "100%" }}
                  />
                </div>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
              >
                <option value="Academic">Academic</option>
                <option value="Sports">Sports</option>
                <option value="Events">Events</option>
                <option value="Campus">Campus</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="2"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              ></textarea>
            </div>
          </form>
        </Dialog>
      </div>
    </>
  );
}
