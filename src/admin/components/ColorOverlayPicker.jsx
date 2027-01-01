import React from "react";
import { hexToRgba, rgbaToHexAlpha, OVERLAY_PRESETS } from "../../utils/color";

/**
 * Props:
 *  value      - string "rgba(r, g, b, a)" (controlled)
 *  onChange   - (rgbaString) => void
 *  previewUrl - optional image URL to preview the overlay over
 *  error      - optional error string
 */
export default function ColorOverlayPicker({
  value,
  onChange,
  previewUrl,
  error,
}) {
  const { hex, alpha } = rgbaToHexAlpha(value);

  const update = (newHex, newAlpha) => {
    onChange(hexToRgba(newHex, newAlpha));
  };

  return (
    <div>
      <label className="form-label">Overlay Color</label>

      <div className="d-flex align-items-center gap-3 flex-wrap">
        {/* Native color picker */}
        <input
          type="color"
          className="form-control form-control-color"
          style={{ width: 48, height: 38 }}
          value={hex}
          onChange={(e) => update(e.target.value, alpha)}
          title="Pick overlay color"
        />

        {/* Presets */}
        <div className="d-flex gap-1">
          {OVERLAY_PRESETS.map((p) => {
            const selected =
              p.hex.toLowerCase() === hex.toLowerCase() &&
              Math.abs(p.alpha - alpha) < 0.01;
            return (
              <button
                key={p.label}
                type="button"
                title={`${p.label} (${Math.round(p.alpha * 100)}%)`}
                onClick={() => onChange(hexToRgba(p.hex, p.alpha))}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 6,
                  border: selected ? "2px solid #0d6efd" : "1px solid #ced4da",
                  background: hexToRgba(p.hex, p.alpha),
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            );
          })}
        </div>

        {/* Alpha slider */}
        <div
          className="d-flex align-items-center gap-2 flex-grow-1"
          style={{ minWidth: 200 }}
        >
          <span className="text-muted small">Opacity</span>
          <input
            type="range"
            className="form-range flex-grow-1"
            min="0"
            max="1"
            step="0.05"
            value={alpha}
            onChange={(e) => update(hex, parseFloat(e.target.value))}
          />
          <span
            className="small text-muted"
            style={{ width: 42, textAlign: "right" }}
          >
            {Math.round(alpha * 100)}%
          </span>
        </div>
      </div>

      {/* Live preview */}
      <div className="mt-2">
        <div
          className="position-relative rounded overflow-hidden border"
          style={{
            height: 90,
            backgroundImage: previewUrl
              ? `url(${previewUrl})`
              : "linear-gradient(135deg, #6ea8fe 0%, #a370f7 50%, #f59e0b 100%)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{ background: hexToRgba(hex, alpha) }}
          >
            <span className="text-white fw-semibold small">Text preview</span>
          </div>
        </div>
        <div className="small text-muted mt-1">{hexToRgba(hex, alpha)}</div>
      </div>

      {error && <div className="text-danger small mt-1">{error}</div>}
    </div>
  );
}