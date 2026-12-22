import { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import { gsap, prefersReducedMotion } from '../../lib/motion';

/** Full-screen photo viewer with keyboard, button and swipe navigation. */
export default function HomeLightbox({ items, index, onClose, onChange }) {
  const open = index !== null;
  const rootRef = useRef(null);
  const imageRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const swipe = useRef(null);
  const swiped = useRef(false);

  const go = (dir) => onChange((index + dir + items.length) % items.length);

  useEffect(() => {
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        // Keep focus inside the dialog
        const focusables = rootRef.current?.querySelectorAll('button');
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      lastFocus.current?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index]);

  useLayoutEffect(() => {
    if (!open || prefersReducedMotion() || !imageRef.current) return;
    gsap.fromTo(
      imageRef.current,
      { autoAlpha: 0, scale: 0.97 },
      { autoAlpha: 1, scale: 1, duration: 0.6, ease: 'expo.out' }
    );
  }, [open, index]);

  if (!open) return null;
  const item = items[index];

  const onPointerDown = (e) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    if (!swipe.current) return;
    const dx = e.clientX - swipe.current.x;
    const dy = e.clientY - swipe.current.y;
    swipe.current = null;
    swiped.current = Math.abs(dx) > 10 || Math.abs(dy) > 10;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, photo ${index + 1} of ${items.length}`}
      className="ut fixed inset-0 z-[80] bg-ut-ink/97 text-ut-paper flex flex-col"
      style={{ backgroundColor: 'rgba(27,20,17,0.97)' }}
    >
      <div className="flex items-center justify-between px-4 sm:px-8 h-16 sm:h-20 shrink-0">
        <p className="text-[0.82rem] tabular-nums text-ut-paper/60">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="h-11 w-11 flex items-center justify-center rounded-full border border-ut-paper/25 hover:bg-ut-paper hover:text-ut-ink transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-20 touch-pan-y"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onClick={(e) => {
          // A swipe ends with a click; only a plain tap on the backdrop closes the viewer
          if (swiped.current) {
            swiped.current = false;
            return;
          }
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div ref={imageRef} key={item.src} className="h-full w-full flex items-center justify-center pointer-events-none">
          <ResponsiveImage
            src={item.src}
            alt={item.caption}
            priority
            sizes="(min-width: 1024px) 80vw, 100vw"
            className="contents"
            imgClassName="max-h-full max-w-full w-auto h-auto object-contain select-none"
            draggable={false}
          />
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full border border-ut-paper/25 hover:bg-ut-paper hover:text-ut-ink transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next photo"
          className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full border border-ut-paper/25 hover:bg-ut-paper hover:text-ut-ink transition-colors"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      <div className="shrink-0 px-4 sm:px-8 py-5 sm:py-6 flex items-end justify-between gap-6">
        <div>
          <p className="font-serif text-[1.4rem] sm:text-[1.7rem] leading-tight">{item.title}</p>
          <p className="mt-1 text-[0.88rem] text-ut-paper/60">{item.caption}</p>
        </div>
        <div className="flex sm:hidden gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="h-11 w-11 flex items-center justify-center rounded-full border border-ut-paper/25"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photo"
            className="h-11 w-11 flex items-center justify-center rounded-full border border-ut-paper/25"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
