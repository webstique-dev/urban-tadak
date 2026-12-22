import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import HomeLightbox from './HomeLightbox';
import { GALLERY } from '../../data/homeContent';

// Desktop composition: three offset columns with varied proportions
const COLUMNS = [
  { className: 'w-[38%]', items: [[0, 'aspect-[4/5]'], [3, 'aspect-[3/2]'], [7, 'aspect-[5/4]']] },
  { className: 'w-[27%] mt-[14%]', items: [[1, 'aspect-[3/4]'], [4, 'aspect-square']] },
  { className: 'w-[35%] mt-[5%]', items: [[2, 'aspect-[4/3]'], [5, 'aspect-[4/5] ut-arch'], [6, 'aspect-[3/2]']] },
];

const MOBILE_ASPECTS = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-[1/1]'];

function Tile({ item, index, aspect, onOpen, sizes }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Open photo: ${item.title}`}
      className={`ut-zoom group relative block w-full overflow-hidden bg-ut-paper-deep text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ut-clay focus-visible:ring-offset-4 ${aspect}`}
    >
      <ResponsiveImage
        src={item.src}
        alt={item.caption}
        sizes={sizes}
        className="absolute inset-0 block"
        imgClassName="h-full w-full object-cover"
        draggable={false}
      />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 bg-gradient-to-t from-ut-ink/75 to-transparent text-ut-paper translate-y-0 lg:translate-y-full lg:group-hover:translate-y-0 lg:group-focus-visible:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]">
        <span className="font-serif text-[1.15rem] leading-tight">{item.title}</span>
        <span className="h-9 w-9 shrink-0 flex items-center justify-center rounded-full bg-ut-paper text-ut-ink">
          <Plus className="h-4 w-4" />
        </span>
      </span>
    </button>
  );
}

export default function HomeGallery() {
  const [open, setOpen] = useState(null);

  return (
    <section aria-labelledby="gallery-title" className="ut-grain relative bg-ut-paper text-ut-ink overflow-hidden">
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-fade className="ut-kicker text-ut-clay">
              Visual atmosphere
            </p>
            <h2 id="gallery-title" data-split className="ut-display mt-5 text-[clamp(3rem,12.5vw,4.6rem)] lg:text-[clamp(4.2rem,6.4vw,7rem)]">
              Photo <em className="text-ut-clay">Gallery</em>
            </h2>
          </div>
          <Link data-fade to="/gallery" className="ut-link text-[0.95rem] font-semibold">
            Open the full gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Desktop and tablet: offset columns */}
        <div className="hidden md:flex gap-5 lg:gap-7 mt-16 lg:mt-20 items-start">
          {COLUMNS.map((col, cIdx) => (
            <div key={cIdx} className={`flex flex-col gap-5 lg:gap-7 ${col.className}`} data-stagger>
              {col.items.map(([idx, aspect]) => (
                <div key={idx} data-fade>
                  <div data-clip="up">
                    <Tile
                      item={GALLERY[idx]}
                      index={idx}
                      aspect={aspect}
                      onOpen={setOpen}
                      sizes="(min-width: 1600px) 600px, 38vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: swipeable strip */}
      <div className="md:hidden -mt-8 pb-20">
        <div className="ut-slider flex items-end gap-4 overflow-x-auto snap-x snap-mandatory px-4 [scroll-padding-inline:1rem]">
          {GALLERY.map((item, idx) => (
            <div key={item.src} className={`snap-start shrink-0 ${idx % 2 ? 'w-[62vw]' : 'w-[74vw]'}`}>
              <Tile
                item={item}
                index={idx}
                aspect={MOBILE_ASPECTS[idx % MOBILE_ASPECTS.length]}
                onOpen={setOpen}
                sizes="74vw"
              />
            </div>
          ))}
          <span aria-hidden="true" className="shrink-0 w-px" />
        </div>
        <p className="px-4 mt-4 text-[0.8rem] text-ut-ink/50">Swipe to see more · tap a photo to enlarge</p>
      </div>

      <HomeLightbox items={GALLERY} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </section>
  );
}
