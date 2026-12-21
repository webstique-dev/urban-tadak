import { useState } from 'react';
import { CheckCircle2, Phone, MapPin, Clock } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';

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

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-[#FFF4E6] text-[#141414] border-b border-[#FF4D00]/15 text-center px-4">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#FF4D00] mb-2">
          Reservations
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          BOOK YOUR TABLE
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3 max-w-xl mx-auto">
          We will confirm your reservation within 24 hours via Email.
        </p>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info Card */}
          <div className="lg:col-span-5 bg-white text-[#141414] rounded-3xl border border-black/10 p-7 sm:p-8 shadow-card space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-saffron-dark mb-3">
                Opening Hours
              </p>
              <div className="flex items-start gap-2.5 text-sm text-[#555555]">
                <Clock className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <p>
                    <strong className="text-[#141414]">Lunch:</strong> {RESTAURANT_INFO.hours.lunch}
                  </p>
                  <p>
                    <strong className="text-[#141414]">Dinner:</strong> {RESTAURANT_INFO.hours.dinner}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-ink/10 space-y-3 text-sm text-[#555555]">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 hover:text-[#FF4D00] transition-colors"
              >
                <MapPin className="w-4 h-4 text-saffron shrink-0 mt-1" />
                <span>{RESTAURANT_INFO.address}</span>
              </a>
              <a
                href={RESTAURANT_INFO.restaurantPhoneHref}
                className="flex items-center gap-2.5 hover:text-[#FF4D00] transition-colors"
              >
                <Phone className="w-4 h-4 text-saffron shrink-0" />
                <span>Restaurant: {RESTAURANT_INFO.restaurantPhone}</span>
              </a>
            </div>

            <div className="pt-2">
              <a
                href={whatsappBookingHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-[#4E9F3D] hover:bg-[#3f8531] text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Instant WhatsApp Booking</span>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white text-[#141414] rounded-3xl border border-black/10 p-7 sm:p-10 shadow-card">
            {submitted ? (
              <div className="space-y-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-700" />
                <h2 className="font-display text-3xl font-bold text-[#141414]">
                  Reservation Request Sent
                </h2>
                <p className="text-sm text-[#555555] leading-relaxed">
                  Thank you, <strong>{form.name}</strong>. We have logged your table request and
                  will confirm via email at <strong>{form.email}</strong> within 24 hours.
                </p>
                <div className="bg-[#FAF6EE] rounded-2xl text-[#141414] border border-ink/10 p-4 text-sm space-y-1.5">
                  <p>
                    <span className="text-[#555555]">Date:</span> <strong>{form.date}</strong>
                  </p>
                  <p>
                    <span className="text-[#555555]">Time:</span> <strong>{form.time}</strong>
                  </p>
                  <p>
                    <span className="text-[#555555]">Party Size:</span>{' '}
                    <strong>{form.people} guests</strong>
                  </p>
                  <p>
                    <span className="text-[#555555]">Phone:</span> <strong>{form.phone}</strong>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappBookingHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4E9F3D] text-white px-5 py-3 text-xs font-semibold uppercase tracking-wider"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Also Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141414]/25 bg-transparent px-6 py-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#141414] transition-all duration-200 hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black"
                  >
                    Modify Reservation
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="book-name"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="book-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-phone"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    >
                      Your Phone *
                    </label>
                    <input
                      id="book-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                    />
                    {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="book-email"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    >
                      Your Email *
                    </label>
                    <input
                      id="book-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                    />
                    {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    >
                      Date *
                    </label>
                    <input
                      id="book-date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                    />
                    {errors.date && <p className="text-xs text-red-700 mt-1">{errors.date}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="book-time"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    >
                      Time *
                    </label>
                    <select
                      id="book-time"
                      name="time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] focus:outline-none focus:border-[#FF4D00]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-people"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                  >
                    Number of People *
                  </label>
                  <input
                    id="book-people"
                    name="people"
                    type="number"
                    min="1"
                    max="40"
                    value={form.people}
                    onChange={(e) => setForm({ ...form, people: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                  />
                  {errors.people && <p className="text-xs text-red-700 mt-1">{errors.people}</p>}
                </div>

                <div>
                  <label
                    htmlFor="book-message"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="book-message"
                    name="message"
                    rows="3"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Special occasion, dietary notes, or seating preference..."
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                  />
                </div>

                <button type="submit" className="btn-primary">
                  Book A Table
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
