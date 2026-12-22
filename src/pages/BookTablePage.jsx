import { useState } from 'react';
import { CheckCircle2, ArrowRight, ArrowUpRight } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';
import UtPage from '../components/page/UtPage';
import PageHero from '../components/page/PageHero';
import Field, { errorProps } from '../components/page/Field';

const TIME_SLOTS = [
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

const todayISO = () => new Date().toISOString().split('T')[0];

export default function BookTablePage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: todayISO(),
    time: '7:00 PM',
    people: '2',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.date) next.date = 'Please choose a reservation date.';
    const guests = Number(form.people);
    if (!guests || guests < 1 || guests > 40) {
      next.people = 'Please enter between 1 and 40 guests.';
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

  const whatsappBookingHref = `${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello Urban Tadka, I would like to book a table for ${form.people} on ${form.date} at ${form.time}. Name: ${form.name || 'Guest'}.`
  )}`;

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <UtPage>
      <PageHero
        kicker="Reservations"
        title={
          <>
            Book your <span className="text-ut-clay">table</span>
          </>
        }
        lead="We will confirm your reservation within 24 hours via Email."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Booking form */}
          <div className="lg:col-span-7 lg:order-2 bg-ut-paper-deep p-6 sm:p-10">
            {submitted ? (
              <div role="status">
                <CheckCircle2 className="w-10 h-10 text-ut-leaf" />
                <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.6rem)]">Reservation request sent</h2>
                <p className="mt-3 leading-relaxed text-ut-ink/75">
                  Thank you, <strong>{form.name}</strong>. We have logged your table request and will confirm via email at{' '}
                  <strong>{form.email}</strong> within 24 hours.
                </p>
                <dl className="mt-6 divide-y divide-ut-ink/10 border-y border-ut-ink/10">
                  {[
                    ['Date', form.date],
                    ['Time', form.time],
                    ['Party size', `${form.people} guests`],
                    ['Phone', form.phone],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-3">
                      <dt className="text-ut-smoke">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={whatsappBookingHref} target="_blank" rel="noreferrer" className="ut-btn ut-btn-ink">
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Also send via WhatsApp</span>
                  </a>
                  <button type="button" onClick={() => setSubmitted(false)} className="ut-btn ut-btn-line-dark">
                    <span>Modify reservation</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
                <Field id="book-name" label="Your name *" error={errors.name} className="sm:col-span-2">
                  <input id="book-name" name="name" type="text" autoComplete="name" value={form.name} onChange={set('name')} className="ut-input" {...errorProps('book-name', errors.name)} />
                </Field>
                <Field id="book-phone" label="Your phone *" error={errors.phone}>
                  <input id="book-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} className="ut-input" {...errorProps('book-phone', errors.phone)} />
                </Field>
                <Field id="book-email" label="Your email *" error={errors.email}>
                  <input id="book-email" name="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} className="ut-input" {...errorProps('book-email', errors.email)} />
                </Field>
                <Field id="book-date" label="Date *" error={errors.date}>
                  <input id="book-date" name="date" type="date" value={form.date} onChange={set('date')} className="ut-input" {...errorProps('book-date', errors.date)} />
                </Field>
                <Field id="book-time" label="Time *" select>
                  <select id="book-time" name="time" value={form.time} onChange={set('time')} className="ut-input">
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="book-people" label="Number of people *" error={errors.people} className="sm:col-span-2">
                  <input id="book-people" name="people" type="number" min="1" max="40" inputMode="numeric" value={form.people} onChange={set('people')} className="ut-input" {...errorProps('book-people', errors.people)} />
                </Field>
                <Field id="book-message" label="Your message" className="sm:col-span-2">
                  <textarea
                    id="book-message"
                    name="message"
                    rows="3"
                    value={form.message}
                    onChange={set('message')}
                    placeholder="Special occasion, dietary notes, or seating preference..."
                    className="ut-input"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <button type="submit" className="ut-btn ut-btn-clay">
                    <span>Book a table</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Details */}
          <aside className="lg:col-span-5 lg:order-1 lg:sticky lg:top-32 space-y-10">
            <div data-fade>
              <h2 className="ut-label">Opening hours</h2>
              <dl className="mt-3 divide-y divide-ut-ink/10 border-y border-ut-ink/10 text-[1.05rem]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold">Lunch</dt>
                  <dd>{RESTAURANT_INFO.hours.lunch}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold">Dinner</dt>
                  <dd>{RESTAURANT_INFO.hours.dinner}</dd>
                </div>
              </dl>
            </div>

            <div data-fade className="space-y-4 text-[1.02rem]">
              <a href={RESTAURANT_INFO.mapsUrl} target="_blank" rel="noreferrer" className="group block leading-relaxed hover:text-ut-clay transition-colors">
                {RESTAURANT_INFO.address}
                <span className="mt-1 flex items-center gap-1 text-[0.9rem] font-semibold text-ut-clay">
                  Get directions <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
              <p>
                <span className="block text-[0.85rem] text-ut-smoke">Restaurant</span>
                <a href={RESTAURANT_INFO.restaurantPhoneHref} className="ut-link font-semibold">
                  {RESTAURANT_INFO.restaurantPhone}
                </a>
              </p>
            </div>

            <div data-fade>
              <a href={whatsappBookingHref} target="_blank" rel="noreferrer" className="ut-btn ut-btn-ink w-full">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Instant WhatsApp booking</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </UtPage>
  );
}
