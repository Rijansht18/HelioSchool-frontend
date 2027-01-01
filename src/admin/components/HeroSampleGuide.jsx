import React, { useEffect } from "react";
import { API_BASE_URL } from "../../utils/hostURL";

const resolveImage = (img) => {
  if (!img) return "";
  return img.startsWith("http") ? img : `${API_BASE_URL}${img}`;
};

const CALLOUTS = [
  {
    n: 1,
    name: "Tagline",
    desc: "Small pill above the subtitle. Example: “Think | Do”.",
  },
  {
    n: 2,
    name: "Subtitle",
    desc: "Uppercase line above the main heading.",
  },
  {
    n: 3,
    name: "Title",
    desc: "Main bold headline in the center.",
  },
  {
    n: 4,
    name: "Description",
    desc: "Short line below the main title.",
  },
  {
    n: 5,
    name: "Image + Overlay",
    desc: "Background photo and color tint.",
  },
];

/**
 * One row of the hero preview.
 * [centered text block] --- line --- [numbered pill]
 * The pill is always vertically centered with the text block,
 * on every screen size.
 */
function HeroRow({ children, callout, isLast = false }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        marginBottom: isLast ? 0 : "clamp(6px, 1.2vw, 14px)",
        gap: "clamp(4px, 1vw, 10px)",
      }}
    >
      {/* Centered text element */}
      <div
        style={{
          flex: "1 1 auto",
          display: "flex",
          justifyContent: "center",
          minWidth: 0,
        }}
      >
        {children}
      </div>

      {/* Pointer line (always visible, shrinks on mobile) */}
      <div
        style={{
          flex: "0 0 clamp(10px, 4vw, 48px)",
          height: 1,
          background: "rgba(255,255,255,0.75)",
          borderRadius: 1,
        }}
      />

      {/* Numbered callout pill */}
      <div
        style={{
          flex: "0 0 auto",
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          background: "rgba(13, 110, 253, 0.95)",
          color: "#fff",
          padding: "clamp(2px, 0.4vw, 4px) clamp(6px, 1vw, 10px)",
          borderRadius: 999,
          fontSize: "clamp(9px, 1.2vw, 12px)",
          fontWeight: 600,
          lineHeight: 1.2,
          boxShadow: "0 3px 10px rgba(0,0,0,0.25)",
          whiteSpace: "nowrap",
          zIndex: 4,
        }}
      >
        {callout.n}. {callout.name}
      </div>
    </div>
  );
}

export default function HeroSampleGuide({ isOpen, onClose, slide }) {
  useEffect(() => {
    if (!isOpen) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const p = slide || {
    title: "THE BEST EDUCATION FOR YOUR CHILDREN",
    subtitle: "PERIOD 2026 - 2027",
    description: "SCHOOL ADMISSION",
    tagline: "Think | Do",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80",
    overlayColor: "rgba(0, 0, 0, 0.45)",
  };

  const img = resolveImage(p.image);

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1080,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 12,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          width: "100%",
          maxWidth: 1150,
          maxHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #e9ecef",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 12,
          }}
        >
          <div>
            <h5 className="fw-bold mb-0">Hero Slide Sample</h5>
            <p className="text-muted small mb-0">
              Same centered layout as the public home page. Each part is
              labeled.
            </p>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Close" />
        </div>

        {/* Scrollable body */}
        <div
          style={{
            padding: "18px 20px",
            overflowY: "auto",
            flex: "1 1 auto",
            minHeight: 0,
          }}
        >
          <div className="row g-4 align-items-start">
            {/* Preview column */}
            <div className="col-12 col-lg-7">
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  borderRadius: 12,
                  overflow: "hidden",
                  backgroundImage: `linear-gradient(${p.overlayColor}, ${p.overlayColor}), url(${img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Centered hero content + aligned callouts */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "clamp(10px, 2.5vw, 28px)",
                    color: "#fff",
                  }}
                >
                  {/* 1. Tagline */}
                  <HeroRow callout={CALLOUTS[0]}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        background: "rgba(255,255,255,0.18)",
                        padding:
                          "clamp(2px, 0.5vw, 4px) clamp(8px, 1.5vw, 12px)",
                        borderRadius: 999,
                        fontSize: "clamp(10px, 1.3vw, 13px)",
                        fontWeight: 600,
                        letterSpacing: 0.5,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.tagline}
                    </div>
                  </HeroRow>

                  {/* 2. Subtitle */}
                  <HeroRow callout={CALLOUTS[1]}>
                    <div
                      style={{
                        textTransform: "uppercase",
                        fontSize: "clamp(10px, 1.3vw, 14px)",
                        letterSpacing: 2,
                        color: "#e9ecef",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        maxWidth: "100%",
                      }}
                    >
                      {p.subtitle}
                    </div>
                  </HeroRow>

                  {/* 3. Title */}
                  <HeroRow callout={CALLOUTS[2]}>
                    <h1
                      style={{
                        fontWeight: 800,
                        lineHeight: 1.08,
                        fontSize: "clamp(16px, 2.8vw, 40px)",
                        margin: 0,
                        textAlign: "center",
                        maxWidth: "100%",
                      }}
                    >
                      {p.title}
                    </h1>
                  </HeroRow>

                  {/* 4. Description */}
                  <HeroRow callout={CALLOUTS[3]}>
                    <div
                      style={{
                        textTransform: "uppercase",
                        fontSize: "clamp(11px, 1.4vw, 16px)",
                        letterSpacing: 1.5,
                        color: "#ced4da",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        maxWidth: "100%",
                      }}
                    >
                      {p.description}
                    </div>
                  </HeroRow>

                  {/* 5. Image + Overlay */}
                  <HeroRow callout={CALLOUTS[4]} isLast>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        background: "rgba(0,0,0,0.35)",
                        border: "1px solid rgba(255,255,255,0.35)",
                        padding:
                          "clamp(2px, 0.5vw, 4px) clamp(8px, 1.5vw, 12px)",
                        borderRadius: 8,
                        fontSize: "clamp(10px, 1.3vw, 13px)",
                        color: "#fff",
                        whiteSpace: "nowrap",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          width: 12,
                          height: 12,
                          borderRadius: 3,
                          background: p.overlayColor,
                          border: "1px solid rgba(255,255,255,0.6)",
                        }}
                      />
                      <span>{p.overlayColor}</span>
                    </div>
                  </HeroRow>
                </div>
              </div>

              <p className="text-muted small mt-2 mb-0">
                Text is centered exactly like the public hero. Callout pills
                stay aligned to each line on every screen size.
              </p>
            </div>

            {/* Right legend column */}
            <div className="col-12 col-lg-5">
              <h6 className="fw-bold mb-3">What each field controls</h6>

              <div className="d-flex flex-column gap-2">
                {CALLOUTS.map((c) => (
                  <div
                    key={c.n}
                    className="d-flex gap-3 p-3 rounded"
                    style={{
                      background: "#f8f9fa",
                      border: "1px solid #eef0f2",
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        background: "#0d6efd",
                        color: "#fff",
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {c.n}
                    </div>
                    <div>
                      <div className="fw-semibold small">{c.name}</div>
                      <div className="text-muted" style={{ fontSize: 13 }}>
                        {c.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="alert alert-info mt-3 mb-0 small">
                <div className="fw-semibold mb-1">
                  <i className="bi bi-lightbulb me-1"></i> Tips
                </div>
                <ul className="mb-0 ps-3">
                  <li>Use 16:9 landscape images (1600×900 or larger).</li>
                  <li>Darker overlay makes white text easier to read.</li>
                  <li>Keep the title short so it fits on mobile.</li>
                  <li>Reorder slides with ↑ ↓ in the list.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "12px 20px",
            borderTop: "1px solid #e9ecef",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button className="btn btn-primary" onClick={onClose}>
            Got it, back to editing
          </button>
        </div>
      </div>
    </div>
  );
}