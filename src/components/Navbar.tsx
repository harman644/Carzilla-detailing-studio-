import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CarzillaLogo } from './CarzillaLogo';

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'OUR WORK', href: '#work' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#101010]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#101010]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          aria-label="Carzilla Detailing Studio Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D82E]"
        >
          <CarzillaLogo size="nav" />
        </a>

        {/* Zone 2: Minimal Uppercase Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-xs font-sans font-medium uppercase tracking-[0.2em] text-[#F8F5EC]/85 hover:text-[#F4D82E] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D82E]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#F4D82E] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 bg-[#E53935] text-[#F8F5EC] text-[11px] font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#c62828] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D82E]"
          >
            BOOK NOW
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F8F5EC] hover:text-[#F4D82E] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#101010] border-b border-white/10 px-6 py-8"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-sans font-medium uppercase tracking-[0.22em] text-[#F8F5EC] hover:text-[#F4D82E] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#booking"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-6 py-3.5 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#c62828] transition-colors"
              >
                BOOK NOW
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
