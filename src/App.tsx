/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { AnimatePresence, motion } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { StudioProvider } from './context/StudioContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SignatureShowcase } from './components/SignatureShowcase';
import { GallerySection } from './components/GallerySection';
import { InstagramSection } from './components/InstagramSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminDrawer } from './components/AdminDrawer';

function CarzillaStudioApp() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<
    'bookings' | 'enquiries' | 'gallery' | 'instagram' | 'settings'
  >('bookings');
  const [showEntrance, setShowEntrance] = useState(true);

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowEntrance(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const content = (
    <div className="min-h-screen bg-[#101010] text-[#F8F5EC]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Brief non-blocking studio entrance */}
      <AnimatePresence>
        {showEntrance && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#101010] flex items-center justify-center pointer-events-none"
          >
            <div className="text-center">
              <p className="font-serif text-3xl sm:text-4xl tracking-[0.28em] text-[#F4D82E]">
                CARZILLA
              </p>
              <div className="w-16 h-[1px] bg-[#E53935] mx-auto mt-3" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SignatureShowcase />
        <GallerySection
          onOpenAdminGallery={() => {
            setAdminTab('gallery');
            setAdminOpen(true);
          }}
        />
        <InstagramSection />
        <BookingSection />
        <ContactSection mapsQuotaExceeded={mapsQuotaExceeded} />
      </main>

      <Footer
        onOpenAdmin={() => {
          setAdminTab('bookings');
          setAdminOpen(true);
        }}
      />

      <AdminDrawer
        open={adminOpen}
        initialTab={adminTab}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );

  if (mapsApiKey) {
    return (
      <APIProvider
        apiKey={mapsApiKey}
        libraries={['marker']}
        language="en"
        region="IN"
      >
        {content}
      </APIProvider>
    );
  }

  return content;
}

export default function App() {
  return (
    <ErrorBoundary>
      <StudioProvider>
        <CarzillaStudioApp />
      </StudioProvider>
    </ErrorBoundary>
  );
}
