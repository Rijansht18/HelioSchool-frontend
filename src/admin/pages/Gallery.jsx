import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Dialog from "../../components/Common/Dialog";
import {
  getAllGallery,
  createGallery,
  createBulkGallery,
  deleteGallery,
} from "../services/galleryApi";
import { addHelioPhotosToGallery } from "../utils/addHelioPhotos";

const categories = [
  "All",
  "Academic",
  "Sports",
  "Events",
  "Campus",
  "Cultural",
  "Other",
];
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.denishshrestha01.com.np";

export default function Gallery() {
  const [galleryList, setGalleryList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "Academic",
    description: "",
    classLevel: "",
    image: null,
    imagePreview: null,
  });
  const [bulkFiles, setBulkFiles] = useState([]);
  const [bulkCategory, setBulkCategory] = useState("Academic");
  const [bulkClassLevel, setBulkClassLevel] = useState("");
  const [bulkDescription, setBulkDescription] = useState("");
  const [imageError, setImageError] = useState("");
  const [bulkError, setBulkError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [addingHelioPhotos, setAddingHelioPhotos] = useState(false);

  // Load gallery data
  const loadGallery = async () => {
    try {
      setLoading(true);
      const response = await getAllGallery();
      if (response.success) {
        setGalleryList(response.data || []);
      }
    } catch (error) {
      console.error("Failed to load gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  const filtered =
    category === "All"
      ? galleryList
      : galleryList.filter((g) => g.category === category);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setImageError("Please select a valid image file");
        return;
      }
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

  const handleBulkFileChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = [];
    const errors = [];

    files.forEach((file, index) => {
      if (!file.type.startsWith("image/")) {
        errors.push(`File ${index + 1} (${file.name}) is not a valid image`);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        errors.push(`File ${index + 1} (${file.name}) exceeds 5MB limit`);
        return;
      }
      validFiles.push(file);
    });

    if (errors.length > 0) {
      setBulkError(errors.join(", "));
    } else {
      setBulkError("");
    }

    setBulkFiles(validFiles);
  };

  const handleAdd = () => {
    setFormData({
      title: "",
      category: "Academic",
      description: "",
      classLevel: "",
      image: null,
      imagePreview: null,
    });
    setImageError("");
    setShowModal(true);
  };

  const handleBulkAdd = () => {
    setBulkFiles([]);
    setBulkCategory("Academic");
    setBulkClassLevel("");
    setBulkDescription("");
    setBulkError("");
    setShowBulkModal(true);
  };

  const handleDelete = async (id, title) => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>
            Are you sure you want to delete <strong>{title}</strong>?
          </p>
          <div className="d-flex gap-2 mt-2">
            <button
              className="btn btn-danger btn-sm"
              onClick={async () => {
                try {
                  await deleteGallery(id);
                  await loadGallery();
                  toast.success(`${title} deleted successfully`);
                } catch (error) {
                  console.error("Failed to delete gallery item:", error);
                  toast.error("Failed to delete image. Please try again.");
                }
                closeToast();
              }}
            >
              Delete
            </button>
            <button className="btn btn-secondary btn-sm" onClick={closeToast}>
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        position: "top-center",
        autoClose: false,
        closeOnClick: false,
        draggable: false,
        closeButton: false,
      },
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image) {
      setImageError("Please select an image");
      return;
    }

    try {
      setSubmitting(true);
      const submitData = new FormData();
      submitData.append("title", formData.title);
      submitData.append("category", formData.category);
      submitData.append("description", formData.description);
      submitData.append("classLevel", formData.classLevel);
      submitData.append("image", formData.image);

      await createGallery(submitData);
      toast.success("Photo uploaded successfully!");
      setShowModal(false);
      setFormData({
        title: "",
        category: "Academic",
        description: "",
        image: null,
        imagePreview: null,
      });
      setImageError("");
      await loadGallery(); // Reload gallery
    } catch (error) {
      console.error("Failed to create gallery item:", error);
      toast.error("Failed to upload image. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleBulkSubmit = async (e) => {
    e.preventDefault();
    if (bulkFiles.length === 0) {
      setBulkError("Please select at least one image");
      return;
    }

    try {
      setSubmitting(true);
      const submitData = new FormData();
      submitData.append("category", bulkCategory);
      submitData.append("classLevel", bulkClassLevel);
      submitData.append("description", bulkDescription);

      bulkFiles.forEach((file) => {
        submitData.append("image", file);
      });

      await createBulkGallery(submitData);
      toast.success(`${bulkFiles.length} photos uploaded successfully!`);
      setShowBulkModal(false);
      setBulkFiles([]);
      setBulkCategory("Academic");
      setBulkClassLevel("");
      setBulkDescription("");
      setBulkError("");
      await loadGallery(); // Reload gallery
    } catch (error) {
      console.error("Failed to bulk upload:", error);
      toast.error("Failed to upload images. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddHelioPhotos = async () => {
    toast(
      ({ closeToast }) => (
        <div>
          <p>
            This will add 19 sample photos from the Helio collection to your
            gallery. Continue?
          </p>
          <div className="d-flex gap-2 mt-2">
            <button
              className="btn btn-primary btn-sm"
              onClick={async () => {
                try {
                  setAddingHelioPhotos(true);
                  const results = await addHelioPhotosToGallery(createGallery);
                  const successful = results.filter((r) => r.success).length;
                  const failed = results.filter((r) => !r.success).length;

                  toast.success(
                    `Added ${successful} photos successfully. ${
                      failed > 0 ? `${failed} failed.` : ""
                    }`,
                  );
                  await loadGallery();
                } catch (error) {
                  console.error("Failed to add Helio photos:", error);
                  toast.error("Failed to add Helio photos. Please try again.");
                } finally {
                  setAddingHelioPhotos(false);
                }
                closeToast();
              }}
            >
              Add Photos
            </button>
            <button className="btn btn-secondary btn-sm" onClick={closeToast}>
              Cancel
            </button>
          </div>
        </div>
      ),
      {
        position: "top-center",
        autoClose: false,
        closeOnClick: false,
        draggable: false,
        closeButton: false,
      },
    );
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
      case "Cultural":
        return "badge bg-purple-subtle text-purple";
      default:
        return "badge bg-secondary-subtle text-secondary";
    }
  };

  if (loading) {
    return (
      <div className="p-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading gallery...</p>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .gallery-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          height: 100%;
        }
        .gallery-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .gallery-card .delete-btn {
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .gallery-card:hover .delete-btn {
          opacity: 1;
        }
        .gallery-image {
          height: 200px;
          object-fit: cover;
        }
        .gallery-description {
          font-size: 0.875rem;
          color: #6c757d;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .category-section {
          margin-bottom: 2rem;
        }
        .category-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #e9ecef;
        }
      `}</style>
      <div className="p-4">
        {/* Page Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="fs-2 fw-bold mb-1">Gallery</h1>
            <p className="text-muted mb-0">
              Manage media assets with categories and descriptions
            </p>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-success"
              onClick={handleAddHelioPhotos}
              disabled={addingHelioPhotos}
            >
              {addingHelioPhotos ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>
                  Adding Photos...
                </>
              ) : (
                <>
                  <i className="bi bi-images me-2"></i>
                  Add Helio Photos
                </>
              )}
            </button>
            <button className="btn btn-outline-primary" onClick={handleBulkAdd}>
              <i className="bi bi-cloud-upload me-2"></i>
              Bulk Upload
            </button>
            <button className="btn btn-primary" onClick={handleAdd}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Photo
            </button>
          </div>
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
                  {cat}{" "}
                  {cat !== "All" &&
                    `(${galleryList.filter((g) => g.category === cat).length})`}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Gallery Grid by Category */}
        {category === "All" ? (
          categories
            .filter((c) => c !== "All")
            .map((cat) => {
              const categoryItems = galleryList.filter(
                (g) => g.category === cat,
              );
              if (categoryItems.length === 0) return null;

              return (
                <div key={cat} className="category-section">
                  <div className="category-header">
                    <h4 className="mb-0">{cat}</h4>
                    <span className={getCategoryBadgeClass(cat)}>
                      {categoryItems.length}{" "}
                      {categoryItems.length === 1 ? "photo" : "photos"}
                    </span>
                  </div>
                  <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-3">
                    {categoryItems.map((item) => (
                      <div key={item._id} className="col">
                        <div className="card border gallery-card position-relative">
                          <img
                            src={
                              item.image
                                ? `${API_BASE_URL}${item.image}`
                                : "/images/hero/hero-1.jpg"
                            }
                            alt={item.title}
                            className="card-img-top gallery-image"
                          />
                          <button
                            className="btn btn-danger rounded-circle p-2 position-absolute top-0 end-0 m-2 delete-btn"
                            onClick={() => handleDelete(item._id, item.title)}
                            style={{ width: "36px", height: "36px" }}
                          >
                            <i className="bi bi-x"></i>
                          </button>
                          <div className="card-body p-3">
                            <h6 className="card-title mb-2">{item.title}</h6>
                            {item.description && (
                              <p className="gallery-description mb-2">
                                {item.description}
                              </p>
                            )}
                            <span
                              className={getCategoryBadgeClass(item.category)}
                            >
                              {item.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
        ) : (
          <div className="row row-cols-1 row-cols-md-3 row-cols-lg-4 g-3">
            {filtered.map((item) => (
              <div key={item._id} className="col">
                <div className="card border gallery-card position-relative">
                  <img
                    src={
                      item.image
                        ? `${API_BASE_URL}${item.image}`
                        : "/images/hero/hero-1.jpg"
                    }
                    alt={item.title}
                    className="card-img-top gallery-image"
                  />
                  <button
                    className="btn btn-danger rounded-circle p-2 position-absolute top-0 end-0 m-2 delete-btn"
                    onClick={() => handleDelete(item._id, item.title)}
                    style={{ width: "36px", height: "36px" }}
                  >
                    <i className="bi bi-x"></i>
                  </button>
                  <div className="card-body p-3">
                    <h6 className="card-title mb-2">{item.title}</h6>
                    {item.description && (
                      <p className="gallery-description mb-2">
                        {item.description}
                      </p>
                    )}
                    <span className={getCategoryBadgeClass(item.category)}>
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-images fs-1 text-muted mb-3"></i>
            <h5>No photos found</h5>
            <p className="text-muted">Get started by adding your first photo</p>
          </div>
        )}

        {/* Single Upload Dialog */}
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
          title="Add Photo"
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
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Uploading...
                  </>
                ) : (
                  <>
                    <i className="bi bi-upload me-2"></i>
                    Upload Photo
                  </>
                )}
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
              <label className="form-label">Title *</label>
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
              <label className="form-label">Category *</label>
              <select
                className="form-select"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                required
              >
                <option value="Academic">Academic</option>
                <option value="Sports">Sports</option>
                <option value="Events">Events</option>
                <option value="Campus">Campus</option>
                <option value="Cultural">Cultural</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Class Level</label>
              <select
                className="form-select"
                value={formData.classLevel}
                onChange={(e) =>
                  setFormData({ ...formData, classLevel: e.target.value })
                }
              >
                <option value="">Select Class (Optional)</option>
                <option value="Playgroup">Playgroup</option>
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="Class 1">Class 1</option>
                <option value="Class 2">Class 2</option>
                <option value="Class 3">Class 3</option>
                <option value="Class 4">Class 4</option>
                <option value="Class 5">Class 5</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="3"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Add a description for this photo..."
              ></textarea>
            </div>
          </form>
        </Dialog>

        {/* Bulk Upload Dialog */}
        <Dialog
          isOpen={showBulkModal}
          onClose={() => {
            setShowBulkModal(false);
            setBulkFiles([]);
            setBulkCategory("Academic");
            setBulkDescription("");
            setBulkError("");
          }}
          title="Bulk Upload Photos"
          footer={
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowBulkModal(false);
                  setBulkFiles([]);
                  setBulkCategory("Academic");
                  setBulkDescription("");
                  setBulkError("");
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                form="bulk-gallery-form"
                className="btn btn-primary"
                disabled={bulkFiles.length === 0 || submitting}
              >
                {submitting ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Uploading...
                  </>
                ) : (
                  <>
                    <i className="bi bi-cloud-upload me-2"></i>
                    Upload {bulkFiles.length > 0 ? `${bulkFiles.length} ` : ""}
                    Photo{bulkFiles.length !== 1 ? "s" : ""}
                  </>
                )}
              </button>
            </>
          }
        >
          <form id="bulk-gallery-form" onSubmit={handleBulkSubmit}>
            <div className="mb-3">
              <label className="form-label">Select Multiple Images *</label>
              <input
                type="file"
                className={`form-control ${bulkError ? "is-invalid" : ""}`}
                accept="image/*"
                multiple
                onChange={handleBulkFileChange}
                required
              />
              {bulkError && <div className="invalid-feedback">{bulkError}</div>}
              <small className="text-muted">
                Supported formats: JPG, PNG, GIF. Max size per file: 5MB. You
                can select multiple files.
              </small>
              {bulkFiles.length > 0 && (
                <div className="mt-3">
                  <p className="mb-2">
                    <strong>{bulkFiles.length}</strong> file
                    {bulkFiles.length !== 1 ? "s" : ""} selected:
                  </p>
                  <ul className="list-group">
                    {bulkFiles.map((file, index) => (
                      <li
                        key={index}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        <span>{file.name}</span>
                        <span className="badge bg-secondary">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="mb-3">
              <label className="form-label">Category *</label>
              <select
                className="form-select"
                value={bulkCategory}
                onChange={(e) => setBulkCategory(e.target.value)}
                required
              >
                <option value="Academic">Academic</option>
                <option value="Sports">Sports</option>
                <option value="Events">Events</option>
                <option value="Campus">Campus</option>
                <option value="Cultural">Cultural</option>
                <option value="Other">Other</option>
              </select>
              <small className="text-muted">
                All selected photos will be added to this category
              </small>
            </div>
            <div className="mb-3">
              <label className="form-label">Class Level</label>
              <select
                className="form-select"
                value={bulkClassLevel}
                onChange={(e) => setBulkClassLevel(e.target.value)}
              >
                <option value="">Select Class (Optional)</option>
                <option value="Playgroup">Playgroup</option>
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="Class 1">Class 1</option>
                <option value="Class 2">Class 2</option>
                <option value="Class 3">Class 3</option>
                <option value="Class 4">Class 4</option>
                <option value="Class 5">Class 5</option>
              </select>
              <small className="text-muted">
                All selected photos will be assigned to this class
              </small>
            </div>
            <div className="mb-3">
              <label className="form-label">Description (Optional)</label>
              <textarea
                className="form-control"
                rows="3"
                value={bulkDescription}
                onChange={(e) => setBulkDescription(e.target.value)}
                placeholder="Add a description that will be applied to all photos..."
              ></textarea>
              <small className="text-muted">
                This description will be applied to all selected photos
              </small>
            </div>
          </form>
        </Dialog>
      </div>
    </>
  );
}
