import { useState, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import Reveal from '../components/Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  eventType: 'Corporate Catering',
  date: '',
  guests: '30',
  message: '',
};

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

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-[#FFF4E6] text-[#141414] border-b border-[#FF4D00]/15 text-center px-4">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
          Events &amp; Celebrations
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          CATERING &amp; PRIVATE PARTIES
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3 max-w-xl mx-auto">
          Customised Indian menus and attentive hospitality for weddings, corporate events, and
          private gatherings in Hong Kong.
        </p>
      </section>

      {/* Alternating Service Cards */}
      <section className="bg-white py-16 space-y-12">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Catering Services */}
          <Reveal>
            <div className="bg-white text-[#141414] rounded-3xl border border-black/10 overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
                  Catering Services
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141414] mb-4">
                  Full-Service Indian Catering
                </h2>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed mb-7">
                  Bring the authentic flavours of Urban Tadka to your special events. Our catering
                  services are ideal for corporate events, weddings, family gatherings, and
                  celebrations across Hong Kong. We offer customised Indian menus and attentive
                  service.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry('Corporate Catering')}
                    className="btn-primary"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[280px] sm:min-h-[380px]">
                <img
                  src="/assets/catering/catering-buffet.jpg"
                  alt="Urban Tadka copper chafing dish buffet catering"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Private Parties */}
          <Reveal>
            <div className="bg-white text-[#141414] rounded-3xl border border-black/10 overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 order-2 lg:order-1 min-h-[280px] sm:min-h-[380px]">
                <img
                  src="/assets/catering/private-dining.jpg"
                  alt="Private party dining setup at Urban Tadka"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 p-8 sm:p-12 flex flex-col justify-center">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
                  Private Parties
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141414] mb-4">
                  Celebrate at Urban Tadka
                </h2>
                <p className="text-sm sm:text-base text-[#555555] leading-relaxed mb-7">
                  Celebrate life&apos;s special moments at Urban Tadka. Whether it&apos;s a birthday,
                  anniversary, engagement, or private get-together, our warm ambience, fresh
                  tandoori dishes, and attentive hospitality create a memorable experience.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => jumpToEnquiry('Private Party')}
                    className="btn-dark"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enquiry Form */}
      <section ref={formRef} className="py-16 bg-[#FFF4E6] border-t border-[#FF4D00]/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FF4D00] mb-2">
              Plan Your Event
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141414]">
              Catering &amp; Event Enquiry
            </h2>
            <p className="text-sm text-[#555555] mt-2">
              Reach us directly at {RESTAURANT_INFO.restaurantPhone} or submit your event details
              below.
            </p>
          </div>

          {submitted ? (
            <div className="bg-white text-[#141414] rounded-2xl border border-emerald-500/40 p-8 text-center space-y-3 shadow-card">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <h3 className="font-display text-2xl font-bold text-[#141414]">Enquiry Received</h3>
              <p className="text-sm text-[#555555]">
                Thank you, <strong>{form.name}</strong>. Our events manager will contact you at{' '}
                <strong>{form.email}</strong> regarding your{' '}
                <strong>{form.eventType}</strong> for {form.guests} guests on {form.date}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  setSubmitted(false);
                }}
                className="btn-primary mt-2"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white text-[#141414] rounded-2xl border border-black/10 p-6 sm:p-10 space-y-5 shadow-card"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:light] focus:outline-none focus:border-[#FF4D00]"
                  />
                  {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Your Phone *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:light] focus:outline-none focus:border-[#FF4D00]"
                  />
                  {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:light] focus:outline-none focus:border-[#FF4D00]"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Event Type
                  </label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] focus:outline-none focus:border-[#FF4D00]"
                  >
                    <option>Corporate Catering</option>
                    <option>Private Party</option>
                    <option>Wedding / Reception</option>
                    <option>Family Gathering</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:light] focus:outline-none focus:border-[#FF4D00]"
                  />
                  {errors.date && <p className="text-xs text-red-700 mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                    Estimated Guests
                  </label>
                  <input
                    type="number"
                    min="5"
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:light] focus:outline-none focus:border-[#FF4D00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Menu Preferences / Notes
                </label>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about vegetarian/non-vegetarian preferences, venue, or timing..."
                  className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:light] focus:outline-none focus:border-[#FF4D00]"
                />
              </div>

              <button type="submit" className="btn-primary">
                Submit Catering Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
