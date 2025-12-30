import { useState, useRef, useEffect } from "react";

export default function RichTextEditor({ value = "", onChange, placeholder = "Write your content here..." }) {
  const editorRef = useRef(null);
  const [content, setContent] = useState(value);

  useEffect(() => {
    if (editorRef.current && value !== content) {
      editorRef.current.innerHTML = value || "";
      setContent(value || "");
    }
  }, [value]);

  const handleInput = (e) => {
    const newContent = e.target.innerHTML;
    setContent(newContent);
    if (onChange) {
      onChange(newContent);
    }
  };

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleInput({ target: editorRef.current });
  };

  const insertHTML = (html) => {
    document.execCommand("insertHTML", false, html);
    editorRef.current?.focus();
    handleInput({ target: editorRef.current });
  };

  return (
    <div className="rich-text-editor border rounded">
      <style>{`
        .rich-text-editor {
          background: white;
        }
        .rich-text-toolbar {
          border-bottom: 1px solid #dee2e6;
          padding: 8px;
          background: #f8f9fa;
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          border-radius: 0.375rem 0.375rem 0 0;
        }
        .rich-text-toolbar button {
          border: 1px solid #dee2e6;
          background: white;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }
        .rich-text-toolbar button:hover {
          background: #e9ecef;
        }
        .rich-text-toolbar button.active {
          background: #0d6efd;
          color: white;
          border-color: #0d6efd;
        }
        .rich-text-content {
          min-height: 300px;
          padding: 12px;
          outline: none;
          overflow-y: auto;
        }
        .rich-text-content:empty:before {
          content: attr(data-placeholder);
          color: #6c757d;
        }
        .rich-text-content p {
          margin: 0 0 8px 0;
        }
        .rich-text-content ul, .rich-text-content ol {
          margin: 8px 0;
          padding-left: 24px;
        }
      `}</style>
      <div className="rich-text-toolbar">
        <button
          type="button"
          onClick={() => execCommand("bold")}
          title="Bold"
        >
          <i className="bi bi-type-bold"></i>
        </button>
        <button
          type="button"
          onClick={() => execCommand("italic")}
          title="Italic"
        >
          <i className="bi bi-type-italic"></i>
        </button>
        <button
          type="button"
          onClick={() => execCommand("underline")}
          title="Underline"
        >
          <i className="bi bi-type-underline"></i>
        </button>
        <div className="vr"></div>
        <button
          type="button"
          onClick={() => execCommand("formatBlock", "<h2>")}
          title="Heading"
        >
          <i className="bi bi-type-h1"></i>
        </button>
        <button
          type="button"
          onClick={() => execCommand("formatBlock", "<h3>")}
          title="Subheading"
        >
          <i className="bi bi-type-h2"></i>
        </button>
        <div className="vr"></div>
        <button
          type="button"
          onClick={() => execCommand("insertUnorderedList")}
          title="Bullet List"
        >
          <i className="bi bi-list-ul"></i>
        </button>
        <button
          type="button"
          onClick={() => execCommand("insertOrderedList")}
          title="Numbered List"
        >
          <i className="bi bi-list-ol"></i>
        </button>
        <div className="vr"></div>
        <button
          type="button"
          onClick={() => {
            const url = prompt("Enter URL:");
            if (url) {
              const text = window.getSelection().toString() || url;
              insertHTML(`<a href="${url}" target="_blank">${text}</a>`);
            }
          }}
          title="Insert Link"
        >
          <i className="bi bi-link"></i>
        </button>
        <div className="vr"></div>
        <button
          type="button"
          onClick={() => execCommand("justifyLeft")}
          title="Align Left"
        >
          <i className="bi bi-text-left"></i>
        </button>
        <button
          type="button"
          onClick={() => execCommand("justifyCenter")}
          title="Align Center"
        >
          <i className="bi bi-text-center"></i>
        </button>
        <button
          type="button"
          onClick={() => execCommand("justifyRight")}
          title="Align Right"
        >
          <i className="bi bi-text-right"></i>
        </button>
        <div className="vr"></div>
        <button
          type="button"
          onClick={() => execCommand("removeFormat")}
          title="Remove Formatting"
        >
          <i className="bi bi-eraser"></i>
        </button>
      </div>
      <div
        ref={editorRef}
        className="rich-text-content"
        contentEditable
        data-placeholder={placeholder}
        onInput={handleInput}
        style={{ minHeight: "300px" }}
      />
    </div>
  );
}

