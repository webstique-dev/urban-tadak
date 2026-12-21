export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  as: HeadingTag = 'h2',
  light = false,
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto';
  const barAlign = align === 'left' ? '' : 'mx-auto';

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <p
          className={`text-xs font-bold uppercase tracking-[0.22em] mb-2 ${
            light ? 'text-saffron-light' : 'text-saffron-dark'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={`font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] uppercase ${
          light ? 'text-white' : 'text-[#141414]'
        }`}
      >
        {title}
      </HeadingTag>
      <div className={`w-12 h-1 rounded-full bg-saffron mt-4 mb-4 ${barAlign}`} />
      {subtitle && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            light ? 'text-white/80' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
