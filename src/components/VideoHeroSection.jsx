import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HERO_HIGHLIGHTS = ['Chaat Corner', 'Charcoal Tandoor', 'Royal Curries', 'Dum Biryani'];

export default function VideoHeroSection() {
  return (
    <section
      aria-label="Urban Tadka Hero"
      className="relative w-full min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] overflow-hidden bg-[#141414] text-white flex flex-col justify-between"
    >
      {/* Full-width background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/assets/interior/dining-room-hero.jpg"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src="/assets/video/restaurant-montage.mov" type="video/quicktime" />
        <source src="/assets/video/restaurant-montage.mov" type="video/mp4" />
      </video>

      {/* Subtle top and bottom scrims for text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/70 pointer-events-none"
      />

      {/* Foreground Grid: Top-Left Headline + Bottom-Right Supporting Block */}
      <div className="relative z-10 max-w-[1480px] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-14 lg:pt-16 pb-6 sm:pb-8 flex-1 flex flex-col justify-between gap-8">
        {/* Top-Left: Short Impactful Headline & Essential Supporting Line */}
        <div className="max-w-md space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[0.95] text-white uppercase">
            URBAN <span className="text-[#FF4D00]">TADKA</span>
          </h1>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            Authentic Indian Flavours.
            <br />
            Tsim Sha Tsui, Hong Kong.
          </p>
        </div>

        {/* Bottom-Right: Minimal Supporting Text + Primary Link */}
        <div className="self-start sm:self-end text-left sm:text-right max-w-xs space-y-2">
          <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold leading-tight text-white uppercase">
            Crafted Fresh Daily
          </h2>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Street-style chaat, charcoal tandoor &amp; slow-simmered curries on Austin Road.
          </p>
          <div className="pt-1">
            <Link
              to="/book-table"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FF4D00] hover:text-white transition-colors"
            >
              <span>Book a Table</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom-Center Notched Bar Transitioning into Next Section */}
      <div className="relative z-10 flex justify-center px-3 sm:px-6">
        <div className="bg-[#FFF4E6] text-[#141414] rounded-t-2xl sm:rounded-t-3xl px-4 sm:px-8 py-3 shadow-lg flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-7 gap-y-1.5 max-w-full">
          {HERO_HIGHLIGHTS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#141414] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D00]" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
