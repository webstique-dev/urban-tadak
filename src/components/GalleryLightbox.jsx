import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onSelect }) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onSelect]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full rounded-3xl bg-white border border-[#141414]/10 text-[#141414] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative bg-black flex items-center justify-center max-h-[75vh]">
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[75vh] w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onSelect((activeIndex + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FFF4E6] border-t border-[#FF4D00]/15">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF4D00]">
              {current.category}
            </p>
            <h3 className="font-display text-lg font-bold text-[#141414]">{current.title}</h3>
            <p className="text-xs text-[#555555] mt-0.5">{current.caption}</p>
          </div>
          <span className="font-mono text-xs font-bold text-[#555555]">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
