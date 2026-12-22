import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414]">
      <Navbar />
      {/* The homepage hero sits under the transparent header, so it needs no top offset */}
      <main id="main-content" className={`flex-1 ${isHome ? '' : 'pt-[4.5rem] sm:pt-[5.25rem] lg:pt-[5.75rem]'}`}>
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
