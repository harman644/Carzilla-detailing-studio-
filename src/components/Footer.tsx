import { Instagram, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioContent';
import { CarzillaLogo } from './CarzillaLogo';

interface FooterProps {
  onOpenAdmin: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Ceramic Coating', href: '#ceramic-coating' },
  { label: 'PPF', href: '#ppf' },
  { label: 'Gallery', href: '#work' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#101010] border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block mb-6">
              <CarzillaLogo size="footer" />
            </a>
            <p className="font-serif italic text-2xl text-[#F4D82E] leading-snug mb-4">
              “Driven by Passion.
              <br />
              Perfected by Detail.”
            </p>
            <p className="text-sm text-[#A5A5A5] max-w-sm leading-relaxed">
              Luxury automotive detailing, Ceramic Coating, and transparent
              Paint Protection Film studio in Doraha, Punjab.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-sans uppercase tracking-[0.24em] text-[#E53935] mb-5">
              NAVIGATION
            </p>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A5A5A5] hover:text-[#F4D82E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-sans uppercase tracking-[0.24em] text-[#E53935] mb-5">
              STUDIO DETAILS
            </p>

            <a
              href={STUDIO_CONTACT.phoneHref}
              className="flex items-center gap-3 text-sm text-[#F8F5EC] hover:text-[#F4D82E] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E53935] shrink-0" aria-hidden="true" />
              <span>{STUDIO_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#F8F5EC] hover:text-[#F4D82E] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#E53935] shrink-0" aria-hidden="true" />
              <span>{STUDIO_CONTACT.instagramHandle}</span>
            </a>

            <div className="flex items-start gap-3 text-sm text-[#A5A5A5]">
              <MapPin className="w-4 h-4 text-[#E53935] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{STUDIO_CONTACT.shortLocation}</span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin Access */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A5A5A5]">
          <p>© 2026 Carzilla Detailing Studio. All Rights Reserved.</p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-xs text-[#A5A5A5]/80 hover:text-[#F4D82E] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Studio Admin</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
