import ResponsiveImage from '../home/ResponsiveImage';

/**
 * Opening band for the inner pages: dark, with an editorial headline and an optional
 * arch-framed photograph that hangs over into the section below.
 */
export default function PageHero({ kicker, title, chinese, lead, image, children }) {
  return (
    <section className="ut-grain relative z-10 bg-ut-ink text-ut-paper">
      <div
        className={`relative mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 lg:pt-24 ${
          image ? 'pb-0 lg:pb-20' : 'pb-14 sm:pb-20'
        } grid gap-10 lg:grid-cols-12 lg:items-end`}
      >
        <div className={image ? 'lg:col-span-7' : 'lg:col-span-10'}>
          <p data-fade className="ut-kicker text-ut-turmeric">
            {kicker}
          </p>
          <h1 data-split className="ut-display mt-5 text-[clamp(2.7rem,11vw,4.2rem)] sm:text-[clamp(3.6rem,8vw,6.4rem)]">
            {title}
          </h1>
          {chinese && (
            <p data-fade className="mt-4 tracking-[0.35em] text-ut-turmeric/90">
              {chinese}
            </p>
          )}
          {lead && (
            <p data-fade className="mt-6 max-w-xl text-[1.05rem] sm:text-[1.12rem] leading-relaxed text-ut-paper/75">
              {lead}
            </p>
          )}
          {children && (
            <div data-fade className="mt-8">
              {children}
            </div>
          )}
        </div>

        {image && (
          <div className="lg:col-span-5 relative">
            <div
              data-clip="up"
              className="ut-arch relative mx-auto aspect-[4/5] w-[78%] max-w-[420px] translate-y-12 sm:w-[60%] lg:w-full lg:translate-y-36 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]"
            >
              <ResponsiveImage
                src={image.src}
                alt={image.alt}
                priority
                sizes="(min-width: 1024px) 420px, 70vw"
                className="absolute inset-0 block"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
