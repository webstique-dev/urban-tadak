import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  X,
} from 'lucide-react';
import {
  PILLARS,
  FEATURED_CATEGORIES,
  GALLERY_ITEMS,
  TESTIMONIALS,
  CULINARY_STORIES,
} from '../data/restaurant';
import { MENU_CATEGORIES } from '../data/menuData';
import SectionHeading from '../components/SectionHeading';
import MenuItemCard from '../components/MenuItemCard';
import GalleryLightbox from '../components/GalleryLightbox';
import Reveal from '../components/Reveal';
import MarqueeBanner from '../components/MarqueeBanner';
import VideoHeroSection from '../components/VideoHeroSection';
import CircularDishShowcase from '../components/CircularDishShowcase';
import { useParallax } from '../hooks/useParallax';

const LINEUP_TABS = [
  { id: 'signature', label: 'Signature' },
  { id: 'chaat-corner', label: 'Chaat Corner' },
  { id: 'starters', label: 'Starters' },
  { id: 'tandoori', label: 'Tandoori' },
  { id: 'non-veg-curries', label: 'Curries' },
  { id: 'dessert', label: 'Dessert' },
];

export default function HomePage() {
  const [lineupTab, setLineupTab] = useState('signature');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeStory, setActiveStory] = useState(null);

  const craftParallaxRef = useParallax(-0.05);

  const lineupItems = useMemo(() => {
    if (lineupTab === 'signature') {
      return MENU_CATEGORIES.flatMap((cat) => cat.items.filter((i) => i.signature)).slice(0, 6);
    }
    const found = MENU_CATEGORIES.find((cat) => cat.id === lineupTab);
    return found ? found.items.slice(0, 6) : [];
  }, [lineupTab]);

  const previewGallery = GALLERY_ITEMS.slice(0, 4);
  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* 1. Minimal Full-Width Video Hero */}
      <VideoHeroSection />

      {/* Skewed Infinite Marquee Banner (compact, below hero) */}
      <MarqueeBanner />

      {/* 2. Interactive Circular Dish Selector */}
      <CircularDishShowcase />

      {/* 2. Interactive Menu Lineup */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Our Specials"
              title="THE MENU LINEUP"
              subtitle="Explore chef signatures, street-style chaats, tandoori classics, and slow-cooked curries. All prices in HKD."
              className="mb-8"
            />
          </Reveal>

          {/* Interactive Category Pills */}
          <Reveal direction="left" delay={60}>
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {LINEUP_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLineupTab(tab.id)}
                  className={`rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all ${
                    lineupTab === tab.id
                      ? 'bg-[#FF4D00] text-white shadow-sm'
                      : 'bg-[#FFF4E6] text-[#141414] border border-[#FF4D00]/20 hover:border-[#FF4D00]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lineupItems.map((item, idx) => (
              <Reveal key={item.id} direction="up" delay={(idx % 3) * 80}>
                <MenuItemCard item={item} />
              </Reveal>
            ))}
          </div>

          <Reveal direction="up" delay={100} className="mt-12 text-center">
            <Link to="/menu" className="btn-dark">
              <span>View Complete Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Three Featured Course Showcase */}
      <section className="py-16 bg-[#FFF4E6] border-y border-[#FF4D00]/15">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_CATEGORIES.map((cat, idx) => (
              <Reveal
                key={cat.id}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                delay={idx * 90}
              >
                <Link
                  to={`/menu?category=${cat.id === 'main-course' ? 'non-veg-curries' : cat.id}`}
                  className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#FFF4E6] border border-[#FF4D00]/15 block shadow-card"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-mono text-xs font-bold text-[#FF4D00] tracking-widest">
                      {cat.chinese}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight mt-0.5 uppercase">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-2 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Craft & Pillars Floating Composition Section */}
      <section className="relative py-20 sm:py-24 bg-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#FF4D00]/10 blur-[140px]"
        />

        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy & CTA */}
            <Reveal direction="left" className="lg:col-span-4 space-y-5 text-center lg:text-left">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00]">
                Why Urban Tadka
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05] text-[#141414] uppercase">
                CRAFTED FRESH ON AUSTIN ROAD
              </h2>
              <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
                Our culinary masters bring over two decades of experience, roasting whole spices
                daily and baking tandoori breads fresh to order.
              </p>
              <div className="pt-2">
                <Link to="/about-us" className="btn-primary">
                  Read Our Story
                </Link>
              </div>
            </Reveal>

            {/* Center Floating Transparent Bowl Composition */}
            <Reveal direction="scale" delay={80} className="lg:col-span-4 flex justify-center">
              <div
                ref={craftParallaxRef}
                className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-[#FF4D00]/20 blur-2xl"
                />
                <img
                  src="/assets/floating/biryani-bowl.png"
                  alt="Signature Dum Biryani at Urban Tadka"
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_24px_40px_rgba(255,77,0,0.25)] animate-float-slow"
                />
                <img
                  src="/assets/floating/dal-bowl.png"
                  alt="Slow-simmered Dal"
                  className="hidden sm:block absolute -left-8 -bottom-2 z-20 w-24 h-24 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] animate-float-reverse"
                />
                <img
                  src="/assets/floating/rasmalai-bowl.png"
                  alt="Saffron Rasmalai"
                  className="hidden sm:block absolute -right-6 top-2 z-20 w-20 h-20 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.7)] animate-float-slow"
                />
              </div>
            </Reveal>

            {/* Right Four Pillars */}
            <Reveal direction="right" delay={140} className="lg:col-span-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl bg-[#FFF4E6] text-[#141414] border border-[#FF4D00]/20 p-4 shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FF4D00]/15 border border-[#FF4D00]/30 flex items-center justify-center shrink-0">
                      <img
                        src={pillar.icon}
                        alt=""
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#141414]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#555555] leading-relaxed mt-1">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Photo Gallery Mosaic */}
      <section className="py-16 bg-[#FFF4E6] border-y border-[#FF4D00]/15">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Visual Atmosphere"
              title="INSIDE URBAN TADKA"
              className="mb-10"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <Reveal direction="left" className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setLightboxIdx(0)}
                className="w-full relative aspect-[4/3] lg:aspect-auto lg:h-full rounded-3xl overflow-hidden group text-left shadow-card border border-white/10"
              >
                <img
                  src={previewGallery[0].src}
                  alt={previewGallery[0].title}
                  className="w-full h-full object-cover"
                />
              </button>
            </Reveal>

            <Reveal direction="right" delay={100} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden text-left shadow-card border border-white/10"
              >
                <img
                  src={previewGallery[1].src}
                  alt={previewGallery[1].title}
                  className="w-full h-full object-cover"
                />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx(2)}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden text-left shadow-card border border-white/10"
              >
                <img
                  src={previewGallery[2].src}
                  alt={previewGallery[2].title}
                  className="w-full h-full object-cover"
                />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx(3)}
                className="sm:col-span-2 relative aspect-[16/9] rounded-3xl overflow-hidden text-left shadow-card border border-white/10"
              >
                <img
                  src={previewGallery[3].src}
                  alt={previewGallery[3].title}
                  className="w-full h-full object-cover"
                />
              </button>
            </Reveal>
          </div>

          <Reveal direction="up" delay={80} className="mt-10 text-center">
            <Link to="/gallery" className="btn-outline">
              Open Full Gallery
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6. Culinary Journal */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal direction="up">
            <SectionHeading
              eyebrow="Articles & Stories"
              title="CULINARY JOURNAL"
              subtitle="Discover the flavours, spice blends, and stories behind our dishes."
              className="mb-12"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CULINARY_STORIES.map((story, idx) => (
              <Reveal key={story.id} direction="up" delay={idx * 90}>
                <article className="bg-white text-[#141414] rounded-3xl border border-black/10 overflow-hidden shadow-card flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden bg-[#FAF6EE]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
                      {story.category}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#141414] leading-snug mb-2">
                      {story.title}
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed mb-5 flex-1">
                      {story.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveStory(story)}
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FF4D00] hover:text-[#CC3D00] transition-colors self-start"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Guest Testimonials */}
      <section className="py-16 sm:py-20 bg-[#FFF4E6] border-t border-[#FF4D00]/15">
        <Reveal direction="scale" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-4">
            Guest Reviews
          </p>

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="p-2.5 rounded-full bg-white border border-black/10 text-[#141414] hover:bg-[#FF4D00] hover:text-white transition-colors shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <blockquote className="font-display text-lg sm:text-2xl font-medium text-[#141414] leading-relaxed">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>

            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="p-2.5 rounded-full bg-white border border-black/10 text-[#141414] hover:bg-[#FF4D00] hover:text-white transition-colors shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-1 mt-6">
            {[...Array(5)].map((_, idx) => (
              <Star key={idx} className="w-4 h-4 fill-[#FF4D00] text-[#FF4D00]" />
            ))}
          </div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mt-2">
            {activeTestimonial.author}
          </p>
        </Reveal>
      </section>

      <GalleryLightbox
        items={previewGallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={setLightboxIdx}
      />

      {/* Story Modal */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStory.title}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="bg-white text-[#141414] rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9]">
              <img
                src={activeStory.image}
                alt={activeStory.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close article"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00]">
                {activeStory.category}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#141414]">{activeStory.title}</h3>
              <p className="text-sm text-[#555555] leading-relaxed">{activeStory.excerpt}</p>
              <p className="text-sm text-[#141414]/85 leading-relaxed">{activeStory.content}</p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link to="/menu" className="btn-primary">
                  Explore Menu
                </Link>
                <Link
                  to="/book-table"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141414]/25 bg-transparent px-6 py-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#141414] transition-all duration-200 hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black"
                >
                  Book a Table
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
