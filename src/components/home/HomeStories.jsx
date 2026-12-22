import ResponsiveImage from './ResponsiveImage';
import { STORIES } from '../../data/homeContent';

// The live site publishes these titles and opening lines, but no article pages yet,
// so the stories are shown as editorial teasers without "read more" links.
export default function HomeStories() {
  const [lead, ...rest] = STORIES.items;

  return (
    <section aria-labelledby="stories-title" data-stack className="relative bg-ut-paper-deep text-ut-ink">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-36">
        <div className="grid lg:grid-cols-12 gap-x-8 gap-y-6 items-end">
          <div className="lg:col-span-6">
            <p data-fade className="ut-kicker text-ut-clay">
              {STORIES.eyebrow}
            </p>
            <h2 id="stories-title" data-split className="ut-display mt-5 text-[clamp(3rem,12.5vw,4.6rem)] lg:text-[clamp(4.2rem,6.4vw,7rem)]">
              From our <em className="text-ut-clay">journal</em>
            </h2>
          </div>
          <p data-fade className="lg:col-span-5 lg:col-start-8 text-[1rem] leading-relaxed text-ut-ink/70">
            {STORIES.intro}
          </p>
        </div>

        <div className="mt-14 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-12">
          {/* Lead story */}
          <article className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden" data-clip="up">
              <div data-parallax="10" className="absolute inset-x-0 -top-[6%] -bottom-[6%]">
                <ResponsiveImage
                  src={lead.image.src}
                  alt={lead.image.alt}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="absolute inset-0 block"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="mt-7 grid sm:grid-cols-[auto_1fr] gap-x-8 gap-y-3" data-fade>
              <span className="ut-serif-italic text-ut-clay text-[1.1rem]">No. 01</span>
              <div>
                <h3 className="font-serif text-[1.9rem] sm:text-[2.4rem] leading-[1.08] tracking-[-0.025em] max-w-[22ch]">
                  {lead.title}
                </h3>
                <p className="mt-4 text-[1rem] leading-relaxed text-ut-ink/70 max-w-xl">{lead.lead}</p>
              </div>
            </div>
          </article>

          {/* Secondary stories */}
          <div className="lg:col-span-5 flex flex-col" data-stagger>
            {rest.map((story, idx) => (
              <article
                key={story.title}
                data-fade
                className="grid grid-cols-[minmax(0,1fr)_7.5rem] sm:grid-cols-[minmax(0,1fr)_11rem] gap-5 sm:gap-7 py-8 first:pt-0 lg:first:pt-0 border-b border-ut-ink/15 last:border-b-0"
              >
                <div>
                  <span className="ut-serif-italic text-ut-clay">No. 0{idx + 2}</span>
                  <h3 className="mt-2 font-serif text-[1.35rem] sm:text-[1.65rem] leading-[1.12] tracking-[-0.02em]">
                    {story.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-relaxed text-ut-ink/65">{story.lead}</p>
                </div>
                <div className="ut-arch relative aspect-[3/4] overflow-hidden">
                  <ResponsiveImage
                    src={story.image.src}
                    alt={story.image.alt}
                    sizes="(min-width: 640px) 176px, 120px"
                    className="absolute inset-0 block"
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
