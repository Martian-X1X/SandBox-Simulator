import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
// REMOVE: import "./SavePresetModal.css";

const SavePresetModal = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    if (isOpen) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim());
      setName("");
      onClose();
    }
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Give me a name</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          <input
            ref={inputRef}
            type="text"
            placeholder="Name it"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="modal-input"
          />
          <p className="modal-hint">
            By adding this effect as a preset you can reuse this anytime.
          </p>
        </div>
        <div className="modal-footer">
          <button className="modal-btn cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="modal-btn save"
            onClick={handleSave}
            disabled={!name.trim()}
          >
            Save Preset
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SavePresetModal;