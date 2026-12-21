export default function MenuItemCard({ item }) {
  const dietaryLabel =
    item.dietary === 'veg'
      ? { text: 'Veg', dotClass: 'bg-emerald-400' }
      : item.dietary === 'non-veg'
      ? { text: 'Non-Veg', dotClass: 'bg-red-400' }
      : { text: 'Veg / Non-Veg', dotClass: 'bg-[#FF4D00]' };

  return (
    <article className="relative isolate rounded-[28px] overflow-hidden min-h-[420px] sm:min-h-[450px] flex flex-col justify-between bg-[#4A3A31] shadow-card">
      {/* Full-bleed dish background photo */}
      {item.image && (
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Progressive blur-glass + warm gradient scrim for crisp text legibility (no black, full-card inset-0 to avoid seams) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 backdrop-blur-md pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 34%, rgba(0,0,0,0) 64%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 34%, rgba(0,0,0,0) 64%)',
          transform: 'translateZ(0)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#3A2B24]/90 via-[#4C3B32]/50 to-transparent pointer-events-none"
      />

      {/* Top badges: Dietary pill on left, legend icons on right */}
      <div className="relative z-10 flex items-center justify-between gap-2 p-4 sm:p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5A463B]/65 backdrop-blur-md border border-white/30 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-white shadow-sm">
          <span className={`w-2 h-2 rounded-full ${dietaryLabel.dotClass}`} />
          <span>{dietaryLabel.text}</span>
        </span>

        {(item.signature || item.spicy || item.seafood) && (
          <div className="flex items-center gap-1.5">
            {item.signature && (
              <span
                title="Signature"
                className="w-8 h-8 rounded-full bg-[#5A463B]/65 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-sm"
              >
                <img
                  src="/assets/icons/signature.png"
                  alt="Signature"
                  className="w-4 h-4 object-contain brightness-0 invert"
                />
              </span>
            )}
            {item.spicy && (
              <span
                title="Spicy"
                className="w-8 h-8 rounded-full bg-[#5A463B]/65 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-sm"
              >
                <img
                  src="/assets/icons/spicy.png"
                  alt="Spicy"
                  className="w-4 h-4 object-contain brightness-0 invert"
                />
              </span>
            )}
            {item.seafood && (
              <span
                title="Seafood Allergy"
                className="w-8 h-8 rounded-full bg-[#5A463B]/65 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-sm"
              >
                <img
                  src="/assets/icons/seafood.png"
                  alt="Seafood Allergy"
                  className="w-4 h-4 object-contain brightness-0 invert"
                />
              </span>
            )}
          </div>
        )}
      </div>

      {/* Bottom centered content & prominent price pill */}
      <div className="relative z-10 p-5 sm:p-6 pt-14 flex flex-col items-center text-center">
        <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white leading-[1.08] uppercase tracking-tight drop-shadow-sm">
          {item.name}
        </h3>
        <p className="font-mono text-xs font-bold text-[#FF6A2B] mt-1 tracking-wide">
          {item.chinese}
        </p>

        <p className="text-xs sm:text-sm text-white/90 leading-relaxed mt-2.5 max-w-xs">
          {item.description}
        </p>

        {item.pdfNote && (
          <p className="text-[11px] text-[#FF8A50] italic mt-1.5">{item.pdfNote}</p>
        )}

        {/* Prominent price pill */}
        <div className="mt-4 w-full rounded-full bg-white py-2.5 px-4 shadow-lg flex items-center justify-center">
          {item.variants ? (
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              {item.variants.map((v) => (
                <div key={v.label} className="inline-flex items-baseline gap-1 whitespace-nowrap">
                  <span className="text-[11px] font-mono font-semibold text-[#4A3A31]">
                    {v.label}
                  </span>
                  <span className="font-display text-sm sm:text-base font-extrabold text-[#FF4D00]">
                    HK${v.price}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <span className="font-display text-lg sm:text-xl font-extrabold text-[#FF4D00] tracking-tight whitespace-nowrap">
              HK${item.price}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
