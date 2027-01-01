// Convert hex (#rrggbb) + alpha (0..1) -> "rgba(r, g, b, a)"
export const hexToRgba = (hex, alpha = 1) => {
  if (!hex) return `rgba(0, 0, 0, ${alpha})`;
  let h = hex.replace("#", "").trim();
  if (h.length === 3) {
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const a = Math.min(1, Math.max(0, Number(alpha)));
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

// Parse "rgba(r, g, b, a)" or "rgb(r, g, b)" -> { hex, alpha }
export const rgbaToHexAlpha = (rgba) => {
  const fallback = { hex: "#000000", alpha: 0.4 };
  if (!rgba || typeof rgba !== "string") return fallback;

  const m = rgba.match(
    /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})(?:\s*,\s*([0-9.]+))?\s*\)/i,
  );
  if (!m) return fallback;

  const r = Math.min(255, parseInt(m[1], 10));
  const g = Math.min(255, parseInt(m[2], 10));
  const b = Math.min(255, parseInt(m[3], 10));
  const a = m[4] !== undefined ? Math.min(1, Math.max(0, parseFloat(m[4]))) : 1;

  const toHex = (n) => n.toString(16).padStart(2, "0");
  return { hex: `#${toHex(r)}${toHex(g)}${toHex(b)}`, alpha: a };
};

// Presets for quick selection
export const OVERLAY_PRESETS = [
  { label: "Dark", hex: "#000000", alpha: 0.4 },
  { label: "Navy", hex: "#001e3c", alpha: 0.5 },
  { label: "Maroon", hex: "#3c001e", alpha: 0.5 },
  { label: "Forest", hex: "#1e3c00", alpha: 0.5 },
  { label: "Slate", hex: "#1f2937", alpha: 0.55 },
  { label: "Light", hex: "#ffffff", alpha: 0.35 },
];