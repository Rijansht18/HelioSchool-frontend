import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RichTextEditor from "../components/RichTextEditor";
import { createNews } from "../services/newsApi";
import { useAuth } from "../auth/AuthContext";

export default function NewsAdd() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    author: user?.fullName || "Admin",
    status: "draft",
    content: "",
    image: null,
    imagePreview: null,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrors({ ...errors, image: "Please select a valid image file" });
        return;
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, image: "Image size must be less than 5MB" });
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          image: file,
          imagePreview: reader.result,
        });
        setErrors({ ...errors, image: "" });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    // Validation
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.excerpt.trim()) newErrors.excerpt = "Excerpt is required";
    // Check if content has actual text (not just HTML tags)
    const contentText = formData.content.replace(/<[^>]*>/g, '').trim();
    if (!contentText) newErrors.content = "Content is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    // Call API to create news article
    try {
      const response = await createNews(formData, formData.image);
      
      if (response.success) {
        // Navigate back to news list
        navigate("/admin/news");
      } else {
        setErrors({ submit: response.error || "Failed to save article. Please try again." });
      }
    } catch (error) {
      console.error("Create news error:", error);
      
      // Handle validation errors
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else {
        setErrors({
          submit: error.response?.data?.error || "Failed to save article. Please try again.",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4">
      <div className="mb-4">
        <button
          className="btn btn-outline-secondary mb-3"
          onClick={() => navigate("/admin/news")}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to News
        </button>
        <h1 className="fs-2 fw-bold mb-1">Add New Article</h1>
        <p className="text-muted mb-0">Create and publish a new news article</p>
      </div>

      <div className="card border shadow-sm">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-lg-8">
                <div className="mb-4">
                  <label className="form-label fw-semibold">Title *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.title ? "is-invalid" : ""}`}
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="Enter article title"
                    required
                  />
                  {errors.title && (
                    <div className="invalid-feedback">{errors.title}</div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Excerpt *</label>
                  <textarea
                    className={`form-control ${errors.excerpt ? "is-invalid" : ""}`}
                    rows="3"
                    value={formData.excerpt}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt: e.target.value })
                    }
                    placeholder="Enter a brief excerpt (will be shown in the news list)"
                    required
                  />
                  {errors.excerpt && (
                    <div className="invalid-feedback">{errors.excerpt}</div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Content *</label>
                  <RichTextEditor
                    value={formData.content}
                    onChange={(content) => setFormData({ ...formData, content })}
                    placeholder="Write your article content here..."
                  />
                  {errors.content && (
                    <div className="text-danger small mt-1">{errors.content}</div>
                  )}
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Featured Image</label>
                  <input
                    type="file"
                    className={`form-control ${errors.image ? "is-invalid" : ""}`}
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                  {errors.image && (
                    <div className="invalid-feedback">{errors.image}</div>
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
              </div>

              <div className="col-lg-4">
                <div className="card border bg-light">
                  <div className="card-body">
                    <h5 className="card-title mb-3">Publish Settings</h5>

                    <div className="mb-3">
                      <label className="form-label fw-semibold">Author *</label>
                      <input
                        type="text"
                        className={`form-control ${errors.author ? "is-invalid" : ""}`}
                        value={formData.author}
                        onChange={(e) =>
                          setFormData({ ...formData, author: e.target.value })
                        }
                        required
                      />
                      {errors.author && (
                        <div className="invalid-feedback">{errors.author}</div>
                      )}
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-semibold">Status</label>
                      <select
                        className="form-select"
                        value={formData.status}
                        onChange={(e) =>
                          setFormData({ ...formData, status: e.target.value })
                        }
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                        <option value="archived">Archived</option>
                      </select>
                      <small className="text-muted">
                        {formData.status === "published" &&
                          "Published articles require title, excerpt, content, and featured image"}
                      </small>
                    </div>

                    <div className="d-grid gap-2 mt-4">
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span
                              className="spinner-border spinner-border-sm me-2"
                              role="status"
                              aria-hidden="true"
                            ></span>
                            Saving...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-check-circle me-2"></i>
                            {formData.status === "Published"
                              ? "Publish Article"
                              : "Save as Draft"}
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => navigate("/admin/news")}
                        disabled={isSubmitting}
                      >
                        Cancel
                      </button>
                    </div>

                    {errors.submit && (
                      <div className="alert alert-danger mt-3" role="alert">
                        {errors.submit}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

