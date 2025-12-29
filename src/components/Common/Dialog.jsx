import React from "react";
import "./Dialog.css";

/**
 * Reusable Dialog/Modal Component
 * 
 * @param {boolean} isOpen - Controls dialog visibility
 * @param {function} onClose - Callback when dialog should close
 * @param {string} title - Dialog title
 * @param {ReactNode} children - Dialog body content
 * @param {ReactNode} footer - Optional footer content (buttons, etc.)
 * @param {string} size - Dialog size: 'sm', 'md', 'lg', 'xl' (default: 'md')
 * @param {boolean} closeOnBackdrop - Close dialog when clicking backdrop (default: true)
 * @param {boolean} showCloseButton - Show close button in header (default: true)
 * @param {string} className - Additional CSS classes
 */
const Dialog = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
  closeOnBackdrop = true,
  showCloseButton = true,
  className = "",
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleDialogClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      className={`dialog-overlay ${className}`}
      onClick={handleBackdropClick}
    >
      <div
        className={`dialog-content dialog-${size}`}
        onClick={handleDialogClick}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="dialog-header">
            {title && <h5 className="dialog-title">{title}</h5>}
            {showCloseButton && (
              <button
                type="button"
                className="dialog-close-btn"
                onClick={onClose}
                aria-label="Close"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="dialog-body">{children}</div>

        {/* Footer */}
        {footer && <div className="dialog-footer">{footer}</div>}
      </div>
    </div>
  );
};

export default Dialog;











