import { useState } from "react";
import {
  useAllHeroSlides,
  useCreateHeroSlide,
  useUpdateHeroSlide,
  useDeleteHeroSlide,
  useReorderHeroSlides,
  useUploadHeroImage,
} from "../../hooks/useHeroSlides";
import { API_BASE_URL } from "../../utils/hostURL";
import HeroSlideFormModal from "../components/HeroSlideFormModal";
import HeroSampleGuide from "../components/HeroSampleGuide";

const resolveImage = (img) => {
  if (!img) return "";
  return img.startsWith("http") ? img : `${API_BASE_URL}${img}`;
};

export default function HeroSlidesAdmin() {
  const { data, isLoading, isError, error } = useAllHeroSlides();
  const createMut = useCreateHeroSlide();
  const updateMut = useUpdateHeroSlide();
  const deleteMut = useDeleteHeroSlide();
  const reorderMut = useReorderHeroSlides();
  const uploadMut = useUploadHeroImage();

  const [editingSlide, setEditingSlide] = useState(null); // null = create
  const [formOpen, setFormOpen] = useState(false);
  const [sampleOpen, setSampleOpen] = useState(false);
  const [sampleSlide, setSampleSlide] = useState(null);
  const [serverError, setServerError] = useState("");

  const slides = data?.data || [];

  const openCreate = () => {
    setEditingSlide(null);
    setServerError("");
    setFormOpen(true);
  };
  const openEdit = (slide) => {
    setEditingSlide(slide);
    setServerError("");
    setFormOpen(true);
  };
  const closeForm = () => {
    setFormOpen(false);
    setEditingSlide(null);
    setServerError("");
  };

  const handleUpload = async (file) => {
    try {
      const res = await uploadMut.mutateAsync(file);
      return res.data.image;
    } catch (err) {
      setServerError(err?.response?.data?.error || "Image upload failed");
      return null;
    }
  };

  const handleSubmit = async (values) => {
    setServerError("");
    try {
      if (editingSlide) {
        await updateMut.mutateAsync({ id: editingSlide._id, payload: values });
      } else {
        await createMut.mutateAsync(values);
      }
      closeForm();
    } catch (err) {
      setServerError(
        err?.response?.data?.error ||
          err?.response?.data?.errors?.[0]?.msg ||
          "Save failed",
      );
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this slide?")) return;
    try {
      await deleteMut.mutateAsync(id);
    } catch (err) {
      alert(err?.response?.data?.error || "Delete failed");
    }
  };

  const moveSlide = async (index, direction) => {
    const next = [...slides];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    const order = next.map((s, i) => ({ id: s._id, order: i }));
    try {
      await reorderMut.mutateAsync(order);
    } catch (err) {
      alert(err?.response?.data?.error || "Reorder failed");
    }
  };

  if (isLoading) {
    return (
      <div className="p-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  if (isError) {
    return (
      <div className="p-4 text-danger">
        Error: {error?.message || "Failed to load"}
      </div>
    );
  }

  return (
    <div className="p-4">
      {/* Header */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="mb-0">Hero Slides</h2>
          <p className="text-muted small mb-0">
            Manage the slides shown at the top of your home page.
          </p>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-secondary"
            onClick={() => {
              setSampleSlide(null);
              setSampleOpen(true);
            }}
          >
            <i className="bi bi-eye me-1"></i> See Sample
          </button>
          <button className="btn btn-primary" onClick={openCreate}>
            <i className="bi bi-plus-lg me-1"></i> Add Slide
          </button>
        </div>
      </div>

      {/* Table / empty state */}
      {slides.length === 0 ? (
        <div className="text-center py-5 border rounded bg-light">
          <i className="bi bi-images display-4 text-muted"></i>
          <h5 className="mt-3">No hero slides yet</h5>
          <p className="text-muted mb-3">
            Add your first slide to get started.
          </p>
          <button className="btn btn-primary" onClick={openCreate}>
            <i className="bi bi-plus-lg me-1"></i> Add Slide
          </button>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th style={{ width: 60 }}>Order</th>
                <th style={{ width: 120 }}>Preview</th>
                <th>Title</th>
                <th className="d-none d-lg-table-cell">Subtitle</th>
                <th className="d-none d-lg-table-cell">Tagline</th>
                <th>Status</th>
                <th style={{ width: 200 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {slides.map((slide, index) => (
                <tr key={slide._id}>
                  <td>{slide.order}</td>
                  <td>
                    <img
                      src={resolveImage(slide.image)}
                      alt={slide.title}
                      style={{
                        width: 100,
                        height: 56,
                        objectFit: "cover",
                        borderRadius: 6,
                      }}
                    />
                  </td>
                  <td className="fw-medium">{slide.title}</td>
                  <td className="d-none d-lg-table-cell">{slide.subtitle}</td>
                  <td className="d-none d-lg-table-cell">{slide.tagline}</td>
                  <td>
                    <span
                      className={`badge ${slide.isActive ? "bg-success" : "bg-secondary"}`}
                    >
                      {slide.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => moveSlide(index, -1)}
                        disabled={index === 0}
                        title="Move up"
                      >
                        <i className="bi bi-arrow-up"></i>
                      </button>
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => moveSlide(index, 1)}
                        disabled={index === slides.length - 1}
                        title="Move down"
                      >
                        <i className="bi bi-arrow-down"></i>
                      </button>
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => openEdit(slide)}
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        className="btn btn-outline-danger"
                        onClick={() => onDelete(slide._id)}
                        title="Delete"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <HeroSlideFormModal
        isOpen={formOpen}
        onClose={closeForm}
        slide={editingSlide}
        defaultOrder={slides.length}
        onSubmit={handleSubmit}
        onUpload={handleUpload}
        uploadPending={uploadMut.isPending}
        serverError={serverError}
        onOpenSample={() => {
          // Show a live preview of whatever the form currently holds,
          // falling back to a generic sample if the form is empty.
          setSampleSlide(null);
          setSampleOpen(true);
        }}
      />

      <HeroSampleGuide
        isOpen={sampleOpen}
        onClose={() => setSampleOpen(false)}
        slide={sampleSlide}
      />
    </div>
  );
}