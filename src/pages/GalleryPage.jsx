import { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../data/restaurant';
import GalleryLightbox from '../components/GalleryLightbox';

const CATEGORIES = ['All', 'Exterior', 'Ambience', 'Starters', 'Curries', 'Desserts', 'Catering'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-[#FFF4E6] text-[#141414] border-b border-[#FF4D00]/15 text-center px-4">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
          Visual Atmosphere
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          PHOTO GALLERY
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3 max-w-xl mx-auto">
          A glimpse into our Austin Road dining room, vibrant Indian street food, sizzling
          tandoori platters, and handcrafted desserts.
        </p>
      </section>

      <div className="bg-white max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setLightboxIdx(null);
              }}
              className={`rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider border transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#FF4D00] text-white border-[#FF4D00]'
                  : 'bg-[#FFF4E6] text-[#141414] border-[#FF4D00]/20 hover:border-[#FF4D00]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#FFF4E6] border border-[#141414]/10 text-left shadow-card focus:outline-none focus:ring-2 focus:ring-[#FF4D00]"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-saffron-light">
                  {item.category}
                </p>
                <h2 className="font-display text-xl font-bold mt-0.5">{item.title}</h2>
                <p className="text-xs text-white/80 mt-1 line-clamp-2">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />
    </div>
  );
}
