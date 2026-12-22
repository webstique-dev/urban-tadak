import { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurant';
import UtPage from '../components/page/UtPage';
import PageHero from '../components/page/PageHero';
import ResponsiveImage from '../components/home/ResponsiveImage';
import HomeLightbox from '../components/home/HomeLightbox';

const CATEGORIES = ['All', 'Exterior', 'Ambience', 'Starters', 'Curries', 'Desserts', 'Catering'];

// Varied proportions give the masonry columns an editorial rhythm
const SHAPES = ['aspect-[4/5]', 'aspect-[3/2]', 'aspect-square', 'aspect-[3/4]', 'aspect-[5/4]', 'aspect-[4/5] ut-arch'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <UtPage className="min-h-[75vh]">
      <PageHero
        kicker="Visual atmosphere"
        title={
          <>
            Photo <span className="text-ut-clay">gallery</span>
          </>
        }
        lead="A glimpse into our Austin Road dining room, vibrant Indian street food, sizzling tandoori platters, and handcrafted desserts."
      />

      <section className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        {/* Category filter: a scrollable row of underlined tabs */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto ut-slider mb-10 sm:mb-14">
          <div role="group" aria-label="Filter photos by category" className="flex gap-6 sm:gap-8 border-b border-ut-ink/15 min-w-max">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`relative pb-3 text-[1rem] font-semibold transition-colors ${
                    active ? 'text-ut-ink' : 'text-ut-ink/50 hover:text-ut-ink'
                  }`}
                >
                  {cat}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-px h-[2px] bg-ut-clay origin-left transition-transform duration-500 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <p className="mb-6 text-[0.9rem] text-ut-smoke" aria-live="polite">
          {visibleItems.length} {visibleItems.length === 1 ? 'photograph' : 'photographs'}
        </p>

        <div className="columns-1 min-[480px]:columns-2 lg:columns-3 gap-4 sm:gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open photo: ${item.title}`}
              className="group ut-zoom relative mb-4 sm:mb-6 block w-full break-inside-avoid text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ut-clay"
            >
              <div className={`relative overflow-hidden bg-ut-paper-deep ${SHAPES[idx % SHAPES.length]}`}>
                <ResponsiveImage
                  src={item.src}
                  alt={item.title}
                  sizes="(min-width: 1024px) 460px, (min-width: 480px) 50vw, 100vw"
                  className="absolute inset-0 block"
                  imgClassName="h-full w-full object-cover"
                />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ut-paper/90 text-ut-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Plus className="w-4 h-4" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h2 className="text-[1.2rem] leading-tight">{item.title}</h2>
                <span className="shrink-0 text-[0.78rem] uppercase tracking-[0.14em] text-ut-clay">{item.category}</span>
              </div>
              <p className="mt-1 text-[0.92rem] text-ut-smoke">{item.caption}</p>
            </button>
          ))}
        </div>
      </section>

      <HomeLightbox
        items={visibleItems}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />
    </UtPage>
  );
}
