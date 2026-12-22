import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight, ArrowRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';
import UtPage from '../components/page/UtPage';
import PageHero from '../components/page/PageHero';
import Field, { errorProps } from '../components/page/Field';
import ResponsiveImage from '../components/home/ResponsiveImage';

const INITIAL_CONTACT = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      next.message = 'Please enter your message.';
    }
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
        kicker="Visit & contact"
        title={
          <>
            Find us in <span className="text-ut-clay">Tsim Sha Tsui</span>
          </>
        }
        lead="01/F, Surson Commercial Building, 140-142 Austin Road, Kowloon, Hong Kong."
        image={{
          src: '/assets/outside/outside-storefront.jpg',
          alt: 'Urban Tadka restaurant exterior on Austin Road, Tsim Sha Tsui',
        }}
      />

      {/* Details */}
      <section className="pt-24 sm:pt-28 lg:pt-36 pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-10">
          <dl data-stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-[62%] border-t border-ut-ink/15 pt-10">
            <div data-fade>
              <dt className="ut-label">Where</dt>
              <dd>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group text-[1.05rem] leading-relaxed hover:text-ut-clay transition-colors"
                >
                  {RESTAURANT_INFO.address}
                  <span className="mt-2 flex items-center gap-1 text-[0.9rem] font-semibold text-ut-clay">
                    Get directions <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </dd>
            </div>
            <div data-fade>
              <dt className="ut-label">When</dt>
              <dd className="space-y-2 text-[1.05rem]">
                <p>
                  <span className="font-semibold">Lunch</span>
                  <br />
                  {RESTAURANT_INFO.hours.lunch}
                </p>
                <p>
                  <span className="font-semibold">Dinner</span>
                  <br />
                  {RESTAURANT_INFO.hours.dinner}
                </p>
              </dd>
            </div>
            <div data-fade>
              <dt className="ut-label">Phone</dt>
              <dd className="space-y-2 text-[1.05rem]">
                <p>
                  <span className="block text-[0.85rem] text-ut-smoke">Restaurant</span>
                  <a href={RESTAURANT_INFO.restaurantPhoneHref} className="ut-link font-semibold">
                    {RESTAURANT_INFO.restaurantPhone}
                  </a>
                </p>
                <p>
                  <span className="block text-[0.85rem] text-ut-smoke">Manager</span>
                  <a href={RESTAURANT_INFO.managerPhoneHref} className="ut-link font-semibold">
                    {RESTAURANT_INFO.managerPhoneDisplay}
                  </a>
                </p>
              </dd>
            </div>
          </dl>

          <div data-fade className="mt-10 flex flex-wrap gap-3">
            <a href={RESTAURANT_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="ut-btn ut-btn-ink">
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp us</span>
            </a>
            <Link to="/book-table" className="ut-btn ut-btn-line-dark">
              <span>Book a table</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Get in touch */}
      <section className="bg-ut-paper-deep">
        <div className="mx-auto max-w-[1480px] grid lg:grid-cols-12">
          <div className="relative lg:col-span-5 min-h-[320px] sm:min-h-[420px] overflow-hidden">
            <div data-clip="up" className="absolute inset-0">
              <ResponsiveImage
                src="/assets/gallery/gallery-rasmalai.jpg"
                alt="Classic Rasmalai dessert at Urban Tadka"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="absolute inset-0 block"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 px-4 sm:px-10 lg:px-16 py-16 sm:py-20">
            <div className="max-w-xl">
              <h2 data-split className="text-[clamp(2.2rem,5vw,3.4rem)]">
                Get in touch
              </h2>
              <p data-fade className="mt-3 text-ut-ink/75">
                Fill out the contact form below or call us directly for enquiries.
              </p>

              {submitted ? (
                <div className="mt-8 bg-ut-paper p-8" role="status">
                  <CheckCircle2 className="w-10 h-10 text-ut-leaf" />
                  <h3 className="mt-5 text-[1.8rem]">Message sent</h3>
                  <p className="mt-3 leading-relaxed text-ut-ink/75">
                    Thank you, <strong>{form.name}</strong>. We have received your message and will reply to{' '}
                    <strong>{form.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_CONTACT);
                      setSubmitted(false);
                    }}
                    className="ut-btn ut-btn-clay mt-7"
                  >
                    <span>Send another message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field id="contact-name" label="Your name *" error={errors.name}>
                    <input id="contact-name" name="name" type="text" autoComplete="name" value={form.name} onChange={set('name')} className="ut-input" {...errorProps('contact-name', errors.name)} />
                  </Field>
                  <Field id="contact-phone" label="Your phone">
                    <input id="contact-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className="ut-input" />
                  </Field>
                  <Field id="contact-email" label="Your email *" error={errors.email} className="sm:col-span-2">
                    <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className="ut-input" {...errorProps('contact-email', errors.email)} />
                  </Field>
                  <Field id="contact-message" label="Your message *" error={errors.message} className="sm:col-span-2">
                    <textarea id="contact-message" name="message" rows="4" value={form.message} onChange={set('message')} className="ut-input" {...errorProps('contact-message', errors.message)} />
                  </Field>
                  <div className="sm:col-span-2">
                    <button type="submit" className="ut-btn ut-btn-clay">
                      <span>Submit</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </UtPage>
  );
}
