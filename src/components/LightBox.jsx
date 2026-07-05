import { useEffect } from "react";

export default function Lightbox({ photos, activeIndex, onClose, onNavigate }) {
    useEffect(() => {
        if (activeIndex === null) return;
        function handleKey(e) {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") onNavigate((activeIndex + 1) % photos.length);
            if (e.key === "ArrowLeft") onNavigate((activeIndex - 1 + photos.length) % photos.length);
        }
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [activeIndex, photos.length, onClose, onNavigate]);

    if (activeIndex === null) return null;

    return (
        <div className="lightbox-backdrop" onClick={onClose}>
            <button className="lightbox-close" onClick={onClose}>✕</button>

            {photos.length > 1 && (
                <button
                    className="lightbox-nav lightbox-prev"
                    onClick={(e) => { e.stopPropagation(); onNavigate((activeIndex - 1 + photos.length) % photos.length); }}
                >
                    ‹
                </button>
            )}

            <img
                src={photos[activeIndex]}
                className="lightbox-image"
                onClick={(e) => e.stopPropagation()}
            />

            {photos.length > 1 && (
                <button
                    className="lightbox-nav lightbox-next"
                    onClick={(e) => { e.stopPropagation(); onNavigate((activeIndex + 1) % photos.length); }}
                >
                    ›
                </button>
            )}

            {photos.length > 1 && (
                <div className="lightbox-counter">
                    {activeIndex + 1} / {photos.length}
                </div>
            )}
        </div>
    );
}