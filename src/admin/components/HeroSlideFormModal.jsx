import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { heroSlideSchema } from "../../schemas/heroSlide.schema";
import ColorOverlayPicker from "./ColorOverlayPicker";
import { API_BASE_URL } from "../../utils/hostURL";

const resolveImage = (img) => {
  if (!img) return "";
  return img.startsWith("http") ? img : `${API_BASE_URL}${img}`;
};

const EMPTY = {
  title: "",
  subtitle: "",
  description: "",
  tagline: "",
  image: "",
  overlayColor: "rgba(0, 0, 0, 0.4)",
  order: 0,
  isActive: true,
};

export default function HeroSlideFormModal({
  isOpen,
  onClose,
  slide, // null = create, object = edit
  defaultOrder = 0,
  onSubmit,
  onUpload,
  uploadPending,
  serverError,
  onOpenSample,
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(heroSlideSchema),
    defaultValues: EMPTY,
  });

  // Reset the form whenever the modal opens or the target slide changes
  useEffect(() => {
    if (!isOpen) return;
    if (slide) {
      reset({
        title: slide.title,
        subtitle: slide.subtitle,
        description: slide.description,
        tagline: slide.tagline,
        image: slide.image,
        overlayColor: slide.overlayColor,
        order: slide.order,
        isActive: slide.isActive,
      });
    } else {
      reset({ ...EMPTY, order: defaultOrder });
    }
  }, [isOpen, slide, defaultOrder, reset]);

  // Lock body scroll + Escape
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const imagePreview = watch("image");
  const overlay = watch("overlayColor");

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await onUpload(file);
    if (url) setValue("image", url, { shouldValidate: true });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1070,
        background: "rgba(0,0,0,0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          width: "100%",
          maxWidth: 820,
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 24px",
            borderBottom: "1px solid #e9ecef",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
          }}
        >
          <div>
            <h5 className="fw-bold mb-0">
              {slide ? "Edit Slide" : "Add Slide"}
            </h5>
            <p className="text-muted small mb-0">
              Fill the fields below. Use “See Sample” to preview.
            </p>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Close" />
        </div>

        {/* Body */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          style={{
            display: "flex",
            flexDirection: "column",
            flex: "1 1 auto",
            minHeight: 0,
          }}
        >
          <div
            style={{
              padding: "20px 24px",
              overflowY: "auto",
              flex: "1 1 auto",
            }}
          >
            {serverError && (
              <div className="alert alert-danger py-2 small">{serverError}</div>
            )}

            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Title <span className="text-danger">*</span>
                </label>
                <input
                  className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  {...register("title")}
                  placeholder="THE BEST EDUCATION FOR YOUR CHILDREN"
                />
                {errors.title && (
                  <div className="invalid-feedback">{errors.title.message}</div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">
                  Subtitle <span className="text-danger">*</span>
                </label>
                <input
                  className={`form-control ${errors.subtitle ? "is-invalid" : ""}`}
                  {...register("subtitle")}
                  placeholder="PERIOD 2026 - 2027"
                />
                {errors.subtitle && (
                  <div className="invalid-feedback">
                    {errors.subtitle.message}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">
                  Description <span className="text-danger">*</span>
                </label>
                <input
                  className={`form-control ${errors.description ? "is-invalid" : ""}`}
                  {...register("description")}
                  placeholder="SCHOOL ADMISSION"
                />
                {errors.description && (
                  <div className="invalid-feedback">
                    {errors.description.message}
                  </div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">
                  Tagline <span className="text-danger">*</span>
                </label>
                <input
                  className={`form-control ${errors.tagline ? "is-invalid" : ""}`}
                  {...register("tagline")}
                  placeholder="Think | Do"
                />
                {errors.tagline && (
                  <div className="invalid-feedback">
                    {errors.tagline.message}
                  </div>
                )}
              </div>

              <div className="col-12">
                <ColorOverlayPicker
                  value={overlay}
                  onChange={(rgba) =>
                    setValue("overlayColor", rgba, { shouldValidate: true })
                  }
                  previewUrl={
                    imagePreview ? resolveImage(imagePreview) : undefined
                  }
                  error={errors.overlayColor?.message}
                />
              </div>

              <div className="col-12 col-md-4">
                <label className="form-label">Order</label>
                <input
                  type="number"
                  className={`form-control ${errors.order ? "is-invalid" : ""}`}
                  {...register("order")}
                />
                {errors.order && (
                  <div className="invalid-feedback">{errors.order.message}</div>
                )}
              </div>

              <div className="col-12 col-md-8 d-flex align-items-end">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="isActive"
                    {...register("isActive")}
                  />
                  <label className="form-check-label" htmlFor="isActive">
                    Active (visible on the public site)
                  </label>
                </div>
              </div>

              <div className="col-12">
                <label className="form-label">
                  Image <span className="text-danger">*</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleFile}
                />
                {uploadPending && (
                  <div className="text-muted small mt-1">Uploading...</div>
                )}
                {errors.image && (
                  <div className="text-danger small mt-1">
                    {errors.image.message}
                  </div>
                )}

                {imagePreview && (
                  <div
                    className="mt-3 rounded overflow-hidden"
                    style={{
                      width: "100%",
                      maxWidth: 360,
                      aspectRatio: "16 / 9",
                      backgroundImage: `linear-gradient(${overlay}, ${overlay}), url(${resolveImage(imagePreview)})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      border: "1px solid #dee2e6",
                    }}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              padding: "14px 24px",
              borderTop: "1px solid #e9ecef",
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onOpenSample}
            >
              <i className="bi bi-eye me-1"></i> See Sample
            </button>
            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting || uploadPending}
              >
                {isSubmitting ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}