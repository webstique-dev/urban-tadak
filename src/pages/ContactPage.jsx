import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Clock, Phone } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';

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

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-[#FFF4E6] text-[#141414] border-b border-[#FF4D00]/15 text-center px-4">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#FF4D00] mb-2">
          Visit &amp; Contact
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
          FIND US IN TSIM SHA TSUI
        </h1>
        <p className="text-sm sm:text-base text-[#555555] mt-3 max-w-xl mx-auto">
          01/F, Surson Commercial Building, 140-142 Austin Road, Kowloon, Hong Kong.
        </p>
      </section>

      {/* Location + Dining Room */}
      <section className="py-14 sm:py-16">
        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="bg-white text-[#141414] rounded-3xl border border-black/10 overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-saffron-dark mb-2">
                  Where
                </p>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#141414]/90 hover:text-[#FF4D00] transition-colors"
                >
                  <MapPin className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                  <span>{RESTAURANT_INFO.address}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-saffron-dark mb-2">
                  When
                </p>
                <div className="flex items-start gap-2.5 text-sm text-[#555555]">
                  <Clock className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>
                      <strong className="text-[#141414]">Lunch:</strong> {RESTAURANT_INFO.hours.lunch}
                    </p>
                    <p>
                      <strong className="text-[#141414]">Dinner:</strong> {RESTAURANT_INFO.hours.dinner}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-saffron-dark mb-2">
                  Phone
                </p>
                <div className="space-y-1.5 text-sm text-[#555555]">
                  <a
                    href={RESTAURANT_INFO.restaurantPhoneHref}
                    className="flex items-center gap-2 hover:text-[#FF4D00]"
                  >
                    <Phone className="w-4 h-4 text-saffron" />
                    <span>Restaurant: {RESTAURANT_INFO.restaurantPhone}</span>
                  </a>
                  <a
                    href={RESTAURANT_INFO.managerPhoneHref}
                    className="flex items-center gap-2 hover:text-[#FF4D00]"
                  >
                    <Phone className="w-4 h-4 text-saffron" />
                    <span>Manager: {RESTAURANT_INFO.managerPhoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={RESTAURANT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4E9F3D] hover:bg-[#3f8531] text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  to="/book-table"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141414]/25 bg-transparent px-6 py-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#141414] transition-all duration-200 hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-black"
                >
                  Book A Table
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[280px] sm:min-h-[420px]">
              <img
                src="/assets/outside/outside-storefront.jpg"
                alt="Urban Tadka restaurant exterior on Austin Road, Tsim Sha Tsui"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Get in touch form */}
          <div className="bg-white text-[#141414] rounded-3xl border border-black/10 overflow-hidden shadow-card grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 min-h-[280px] sm:min-h-[420px] order-2 lg:order-1">
              <img
                src="/assets/gallery/gallery-rasmalai.jpg"
                alt="Classic Rasmalai dessert at Urban Tadka"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 order-1 lg:order-2 flex items-center">
              <div className="w-full max-w-xl mx-auto">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141414] mb-2">
                  Get in touch
                </h2>
                <p className="text-sm text-[#555555] mb-6">
                  Fill out the contact form below or call us directly for enquiries.
                </p>

                {submitted ? (
                  <div className="bg-[#FAF6EE] rounded-2xl text-[#141414] border border-emerald-700/30 p-8 text-center space-y-3">
                    <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
                    <h3 className="font-display text-2xl font-bold text-[#141414]">Message Sent</h3>
                    <p className="text-sm text-[#555555]">
                      Thank you, <strong>{form.name}</strong>. We have received your message and
                      will reply to <strong>{form.email}</strong> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_CONTACT);
                        setSubmitted(false);
                      }}
                      className="btn-primary mt-2"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                      />
                      {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      >
                        Your Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                      />
                      {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="4"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full rounded-xl border border-black/15 bg-[#FAF6EE] text-[#141414] placeholder:text-[#737373] px-3.5 py-2.5 text-sm [color-scheme:dark] focus:outline-none focus:border-[#FF4D00]"
                      />
                      {errors.message && (
                        <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                      )}
                    </div>

                    <button type="submit" className="btn-primary">
                      Submit
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
