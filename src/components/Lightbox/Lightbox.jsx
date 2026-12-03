import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";

import lenis from "../../lib/lenis";

import "./Lightbox.css";

// `detailed` keeps text-heavy images large enough to read, with panning on small screens
function Lightbox({ src, alt, detailed = false, onClose }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    lenis.stop();
    window.addEventListener("keydown", onKey);

    return () => {
      lenis.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <button type="button" className="lightboxClose" aria-label="Close" autoFocus onClick={onClose}>
        <FaTimes />
      </button>
      <div
        className={`lightboxBody ${detailed ? "isDetailed" : ""}`}
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
      >
        <img src={src} alt={alt} />
      </div>
    </div>,
    document.body
  );
}

export default Lightbox;
