const ROW_ONE_TEXT =
  'URBAN TADKA • AUTHENTIC INDIAN FLAVOURS • TSIM SHA TSUI • ';
const ROW_TWO_TEXT =
  'CHAAT CORNER • CHARCOAL TANDOOR • ROYAL CURRIES • BIRYANI • ';

export default function MarqueeBanner() {
  return (
    <section
      aria-label="Urban Tadka culinary highlights"
      className="w-full overflow-hidden bg-[#FFF4E6] border-y border-[#FF4D00]/20 -skew-y-2 py-4 sm:py-5 my-4 select-none"
    >
      {/* Row 1: #FF4D00, Archivo Black */}
      <div className="overflow-hidden whitespace-nowrap">
        <div className="animate-marquee font-archivo text-[6.5vw] sm:text-[5vw] lg:text-[4.5vw] leading-[0.95] tracking-tight uppercase text-[#FF4D00]">
          <span className="pr-4">{ROW_ONE_TEXT}</span>
          <span className="pr-4" aria-hidden="true">
            {ROW_ONE_TEXT}
          </span>
        </div>
      </div>

      {/* Row 2: Ink 80% opacity, reverse scroll */}
      <div className="overflow-hidden whitespace-nowrap mt-1.5 sm:mt-2">
        <div className="animate-marquee-reverse font-archivo text-[6.5vw] sm:text-[5vw] lg:text-[4.5vw] leading-[0.95] tracking-tight uppercase text-[#141414]/80">
          <span className="pr-4">{ROW_TWO_TEXT}</span>
          <span className="pr-4" aria-hidden="true">
            {ROW_TWO_TEXT}
          </span>
        </div>
      </div>
    </section>
  );
}
