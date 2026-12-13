import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Eye,
  Heart,
  Layers,
  Shield,
  Sparkles,
} from 'lucide-react';
import { STUDIO_IMAGES, WHY_CHOOSE_ITEMS } from '../data/studioContent';
import { useStudio } from '../context/StudioContext';

const ICON_MAP = {
  eye: Eye,
  award: Award,
  layers: Layers,
  sparkles: Sparkles,
  heart: Heart,
  shield: Shield,
} as const;

export function SignatureShowcase() {
  const { scrollToBookingWithService } = useStudio();
  const [ceramicFailed, setCeramicFailed] = useState(false);
  const [ppfFailed, setPpfFailed] = useState(false);

  return (
    <>
      {/* Flagship Ceramic Coating & PPF Dual Cinematic Split */}
      <section
        aria-label="Signature Flagship Protection"
        className="bg-[#101010] border-t border-white/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT: CERAMIC COATING */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[460px] sm:min-h-[560px] overflow-hidden group border-b lg:border-b-0 lg:border-r border-white/10 bg-[#1C1C1C]"
          >
            {!ceramicFailed && (
              <img
                src={STUDIO_IMAGES.ceramic}
                alt="Ceramic coated black vehicle with hydrophobic water beading"
                referrerPolicy="no-referrer"
                onError={() => setCeramicFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/55 to-[#101010]/30"
            />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 sm:p-12 lg:p-16">
              <p className="text-xs font-sans uppercase tracking-[0.3em] text-[#E53935] mb-3">
                FLAGSHIP SERVICE 01
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#F4D82E] tracking-[0.03em] mb-3">
                CERAMIC COATING
              </h2>
              <p className="font-serif italic text-2xl text-[#F8F5EC] mb-8">
                “Deep Gloss. Refined Protection.”
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => scrollToBookingWithService('Ceramic Coating')}
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#c62828] transition-colors cursor-pointer"
                >
                  <span>BOOK CERAMIC COATING</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: PAINT PROTECTION FILM */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative min-h-[460px] sm:min-h-[560px] overflow-hidden group bg-[#1C1C1C]"
          >
            {!ppfFailed && (
              <img
                src={STUDIO_IMAGES.ppf}
                alt="Precision Paint Protection Film installation on a luxury sports car"
                referrerPolicy="no-referrer"
                onError={() => setPpfFailed(true)}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/55 to-[#101010]/30"
            />
            <div className="relative z-10 h-full flex flex-col justify-end p-8 sm:p-12 lg:p-16">
              <p className="text-xs font-sans uppercase tracking-[0.3em] text-[#E53935] mb-3">
                FLAGSHIP SERVICE 02
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#F4D82E] tracking-[0.03em] mb-3">
                PAINT PROTECTION FILM
              </h2>
              <p className="font-serif italic text-2xl text-[#F8F5EC] mb-8">
                “Preserve Your Finish.”
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => scrollToBookingWithService('PPF')}
                  className="inline-flex items-center gap-3 px-6 py-3 border border-[#F4D82E]/80 text-[#F4D82E] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#F4D82E] hover:text-[#101010] transition-colors cursor-pointer"
                >
                  <span>BOOK PPF INSTALLATION</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Carzilla */}
      <section className="bg-[#1C1C1C] py-24 sm:py-32 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-white/10"
          >
            <div>
              <p className="text-xs font-sans font-medium uppercase tracking-[0.28em] text-[#E53935] mb-3">
                WHY CHOOSE CARZILLA
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#F4D82E]">
                “EXCELLENCE IS NEVER{' '}
                <span className="italic text-[#F8F5EC]">AN ACCIDENT.”</span>
              </h2>
            </div>
            <p className="text-sm text-[#A5A5A5] max-w-md leading-relaxed">
              Every service in our Doraha studio is executed with patience,
              surface respect, and genuine care for your vehicle.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: idx * 0.06 }}
                  className="pt-6 border-t border-white/10 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Icon
                      className="w-5 h-5 text-[#F4D82E] group-hover:text-[#E53935] transition-colors"
                      aria-hidden="true"
                    />
                    <span className="font-serif text-sm text-[#A5A5A5] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#F8F5EC] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A5A5A5] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
