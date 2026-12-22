import ResponsiveImage from './home/ResponsiveImage';

const DIETARY = {
  veg: { text: 'Vegetarian', color: '#2F7D3A' },
  'non-veg': { text: 'Non-vegetarian', color: '#9B2C1F' },
  both: { text: 'Veg or non-veg', color: '#D9531E' },
};

/** Indian-style dietary mark: a coloured square with a dot */
function DietMark({ dietary }) {
  const d = DIETARY[dietary] || DIETARY.both;
  return (
    <span title={d.text} className="inline-flex items-center gap-1.5 text-[0.78rem] text-ut-smoke">
      <span
        aria-hidden="true"
        className="grid h-3.5 w-3.5 place-items-center border"
        style={{ borderColor: d.color }}
      >
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: d.color }} />
      </span>
      {d.text}
    </span>
  );
}

const ICONS = [
  { key: 'signature', label: 'Signature', src: '/assets/icons/signature.png' },
  { key: 'spicy', label: 'Spicy', src: '/assets/icons/spicy.png' },
  { key: 'seafood', label: 'Seafood allergy', src: '/assets/icons/seafood.png' },
];

export default function MenuItemCard({ item }) {
  const icons = ICONS.filter((i) => item[i.key]);

  return (
    <article className="group flex h-full flex-col">
      <div className="ut-zoom relative aspect-[4/3] overflow-hidden bg-ut-paper-deep">
        {item.image && (
          <ResponsiveImage
            src={item.image}
            alt={item.name}
            sizes="(min-width: 1536px) 340px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw"
            className="absolute inset-0 block"
            imgClassName="h-full w-full object-cover"
          />
        )}
        {icons.length > 0 && (
          <ul className="absolute left-3 top-3 flex gap-1.5">
            {icons.map((i) => (
              <li
                key={i.key}
                title={i.label}
                className="grid h-8 w-8 place-items-center rounded-full bg-ut-paper/90 backdrop-blur-sm"
              >
                <img src={i.src} alt={i.label} width="16" height="16" className="h-4 w-4 object-contain" />
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[1.3rem] leading-tight">{item.name}</h3>
          {!item.variants && (
            <span className="shrink-0 pt-0.5 text-[1.15rem] font-bold text-ut-clay">HK${item.price}</span>
          )}
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[0.9rem] tracking-[0.08em] text-ut-clay-deep">{item.chinese}</span>
          <DietMark dietary={item.dietary} />
        </div>
        <p className="mt-3 text-[0.96rem] leading-relaxed text-ut-ink/75">{item.description}</p>
        {item.pdfNote && <p className="mt-1.5 text-[0.85rem] text-ut-clay-deep">{item.pdfNote}</p>}

        {item.variants && (
          <dl className="mt-4 divide-y divide-ut-ink/10 border-y border-ut-ink/10 text-[0.95rem]">
            {item.variants.map((v) => (
              <div key={v.label} className="flex items-baseline justify-between py-2">
                <dt className="text-ut-ink/75">{v.label}</dt>
                <dd className="font-bold text-ut-clay">HK${v.price}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
