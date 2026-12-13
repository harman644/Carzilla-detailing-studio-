import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioContent';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#101010]"
    >
      {/* Full-screen cinematic background */}
      {!imageError ? (
        <motion.img
          initial={{ scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          src={STUDIO_IMAGES.hero}
          alt="Black luxury sports car inside Carzilla Detailing Studio with dramatic overhead spotlights"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#101010] via-[#1C1C1C] to-[#281212]"
        />
      )}

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#101010]/85 via-[#101010]/45 to-[#101010]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#101010]/80 via-transparent to-[#101010]/65"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="text-xs sm:text-sm font-sans font-medium uppercase tracking-[0.34em] text-[#F8F5EC]/90 mb-6"
        >
          CARZILLA DETAILING STUDIO
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif font-normal leading-[0.98] tracking-[0.02em] text-[clamp(2.75rem,6.5vw,5.75rem)] mx-auto max-w-5xl"
        >
          <span className="block text-[#F4D82E]">BEYOND SHINE.</span>
          <span className="block text-[#F8F5EC] italic mt-2">
            BEYOND EXPECTATIONS.
          </span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#E53935] to-transparent mx-auto my-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="font-sans text-base sm:text-lg text-[#F8F5EC]/85 max-w-2xl mx-auto leading-relaxed"
        >
          Experience premium automotive care, expert detailing and advanced paint
          protection. Every detail matters. Every finish tells a story.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-[#F4D82E]/80 text-[#F4D82E] text-xs font-sans font-semibold uppercase tracking-[0.22em] hover:bg-[#F4D82E] hover:text-[#101010] transition-colors duration-200 whitespace-nowrap"
          >
            EXPLORE OUR SERVICES
          </a>
          <a
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.22em] hover:bg-[#c62828] transition-colors duration-200 whitespace-nowrap"
          >
            BOOK YOUR DETAILING
          </a>
        </motion.div>
      </div>

      {/* Sophisticated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Carzilla"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#A5A5A5] hover:text-[#F4D82E] transition-colors"
      >
        <span className="text-[10px] font-sans uppercase tracking-[0.3em]">
          SCROLL
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#F4D82E]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
