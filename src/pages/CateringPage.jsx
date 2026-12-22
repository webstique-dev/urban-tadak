import { useState, useRef } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import UtPage from '../components/page/UtPage';
import PageHero from '../components/page/PageHero';
import Field, { errorProps } from '../components/page/Field';
import ResponsiveImage from '../components/home/ResponsiveImage';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  eventType: 'Corporate Catering',
  date: '',
  guests: '30',
  message: '',
};

const SERVICES = [
  {
    kicker: 'Catering services',
    title: 'Full-Service Indian Catering',
    body: 'Bring the authentic flavours of Urban Tadka to your special events. Our catering services are ideal for corporate events, weddings, family gatherings, and celebrations across Hong Kong. We offer customised Indian menus and attentive service.',
    eventType: 'Corporate Catering',
    image: { src: '/assets/catering/catering-buffet.jpg', alt: 'Urban Tadka copper chafing dish buffet catering' },
  },
  {
    kicker: 'Private parties',
    title: 'Celebrate at Urban Tadka',
    body: "Celebrate life's special moments at Urban Tadka. Whether it's a birthday, anniversary, engagement, or private get-together, our warm ambience, fresh tandoori dishes, and attentive hospitality create a memorable experience.",
    eventType: 'Private Party',
    image: { src: '/assets/catering/private-dining.jpg', alt: 'Private party dining setup at Urban Tadka' },
  },
];

export default function CateringPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const jumpToEnquiry = (eventType) => {
    setForm((prev) => ({ ...prev, eventType }));
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.';
    if (!form.date) next.date = 'Please select an event date.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <UtPage>
      <PageHero
        kicker="Events & celebrations"
        title={
          <>
            Catering &amp; private <span className="text-ut-clay">parties</span>
          </>
        }
        lead="Customised Indian menus and attentive hospitality for weddings, corporate events, and private gatherings in Hong Kong."
      />

      {/* Two services in alternating, overlapping compositions */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 space-y-24 sm:space-y-32">
          {SERVICES.map((service, idx) => {
            const flip = idx % 2 === 1;
            return (
              <article key={service.title} className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                  <div data-clip={flip ? 'left' : 'right'} className="relative aspect-[4/3] overflow-hidden">
                    <div data-parallax="10" className="absolute -inset-y-[6%] inset-x-0">
                      <ResponsiveImage
                        src={service.image.src}
                        alt={service.image.alt}
                        sizes="(min-width: 1024px) 800px, 100vw"
                        className="block h-full w-full"
                        imgClassName="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={`relative lg:col-span-5 bg-ut-paper lg:p-12 ${
                    flip ? 'lg:order-1 lg:-mr-24 lg:pl-0' : 'lg:-ml-24 lg:pr-0'
                  } lg:z-10`}
                >
                  <p data-fade className="ut-kicker text-ut-clay">
                    {service.kicker}
                  </p>
                  <h2 data-split className="mt-5 text-[clamp(2rem,5vw,3.3rem)]">
                    {service.title}
                  </h2>
                  <p data-fade className="mt-5 text-[1.05rem] leading-relaxed text-ut-ink/80">
                    {service.body}
                  </p>
                  <div data-fade className="mt-8">
                    <button
                      type="button"
                      onClick={() => jumpToEnquiry(service.eventType)}
                      className={`ut-btn ${flip ? 'ut-btn-ink' : 'ut-btn-clay'}`}
                    >
                      <span>Enquire now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Enquiry form */}
      <section ref={formRef} className="scroll-mt-24 bg-ut-paper-deep py-20 sm:py-28">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-fade className="ut-kicker text-ut-clay">
              Plan your event
            </p>
            <h2 data-split className="mt-5 text-[clamp(2rem,5vw,3.3rem)]">
              Catering &amp; event enquiry
            </h2>
            <p data-fade className="mt-5 leading-relaxed text-ut-ink/75">
              Reach us directly at{' '}
              <a href={RESTAURANT_INFO.restaurantPhoneHref} className="font-semibold text-ut-ink ut-link">
                {RESTAURANT_INFO.restaurantPhone}
              </a>{' '}
              or submit your event details below.
            </p>
          </div>

          <div className="lg:col-span-8 lg:col-start-5">
            {submitted ? (
              <div className="bg-ut-paper p-8 sm:p-12" role="status">
                <CheckCircle2 className="w-10 h-10 text-ut-leaf" />
                <h3 className="mt-5 text-[2rem]">Enquiry received</h3>
                <p className="mt-3 leading-relaxed text-ut-ink/75">
                  Thank you, <strong>{form.name}</strong>. Our events manager will contact you at{' '}
                  <strong>{form.email}</strong> regarding your <strong>{form.eventType}</strong> for {form.guests} guests on{' '}
                  {form.date}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                  className="ut-btn ut-btn-clay mt-7"
                >
                  <span>Send another enquiry</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="bg-ut-paper p-6 sm:p-10 grid gap-6 sm:grid-cols-2">
                <Field id="cat-name" label="Your name *" error={errors.name}>
                  <input id="cat-name" type="text" autoComplete="name" value={form.name} onChange={set('name')} className="ut-input" {...errorProps('cat-name', errors.name)} />
                </Field>
                <Field id="cat-phone" label="Your phone *" error={errors.phone}>
                  <input id="cat-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className="ut-input" {...errorProps('cat-phone', errors.phone)} />
                </Field>
                <Field id="cat-email" label="Your email *" error={errors.email}>
                  <input id="cat-email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className="ut-input" {...errorProps('cat-email', errors.email)} />
                </Field>
                <Field id="cat-type" label="Event type" select>
                  <select id="cat-type" value={form.eventType} onChange={set('eventType')} className="ut-input">
                    <option>Corporate Catering</option>
                    <option>Private Party</option>
                    <option>Wedding / Reception</option>
                    <option>Family Gathering</option>
                  </select>
                </Field>
                <Field id="cat-date" label="Event date *" error={errors.date}>
                  <input id="cat-date" type="date" value={form.date} onChange={set('date')} className="ut-input" {...errorProps('cat-date', errors.date)} />
                </Field>
                <Field id="cat-guests" label="Estimated guests">
                  <input id="cat-guests" type="number" min="5" inputMode="numeric" value={form.guests} onChange={set('guests')} className="ut-input" />
                </Field>
                <Field id="cat-message" label="Menu preferences / notes" className="sm:col-span-2">
                  <textarea
                    id="cat-message"
                    rows="4"
                    value={form.message}
                    onChange={set('message')}
                    placeholder="Tell us about vegetarian/non-vegetarian preferences, venue, or timing..."
                    className="ut-input"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <button type="submit" className="ut-btn ut-btn-clay">
                    <span>Submit catering enquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </UtPage>
  );
}
