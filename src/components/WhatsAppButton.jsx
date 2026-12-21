import WhatsAppIcon from './WhatsAppIcon';
import { RESTAURANT_INFO } from '../data/restaurant';

export default function WhatsAppButton() {
  const href = `${RESTAURANT_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Hello Urban Tadka Hong Kong, I would like to book a table.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Book table on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#4E9F3D] hover:bg-[#3f8531] text-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider shadow-lg transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#4E9F3D] focus:ring-offset-2"
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline">Book on WhatsApp</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
