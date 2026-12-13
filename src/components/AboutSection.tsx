import { useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_VALUES, STUDIO_IMAGES } from '../data/studioContent';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative bg-[#101010] py-24 sm:py-32 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-sans font-medium uppercase tracking-[0.28em] text-[#E53935] mb-4">
              THE CARZILLA EXPERIENCE
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] text-[#F4D82E] mb-8">
              “WE DON’T JUST CLEAN CARS.{' '}
              <span className="italic text-[#F8F5EC]">WE PERFECT THEM.”</span>
            </h2>

            <div className="space-y-5 text-base sm:text-[17px] text-[#A5A5A5] leading-[1.75] max-w-xl">
              <p>
                At Carzilla Detailing Studio, we believe every vehicle deserves
                exceptional care. Our passion for automotive detailing drives us
                to deliver outstanding cleaning, detailing and paint protection
                services.
              </p>
              <p>
                From a premium car wash to advanced ceramic coating and PPF, we
                focus on quality, precision and attention to detail.
              </p>
            </div>
          </motion.div>

          {/* Large Studio Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[360px] lg:min-h-[480px] overflow-hidden border border-white/10 bg-[#1C1C1C]">
              {!imgError ? (
                <img
                  src={STUDIO_IMAGES.about}
                  alt="Specialist technician machine polishing a luxury black vehicle inside Carzilla Detailing Studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-10 text-center">
                  <span className="font-serif text-2xl text-[#F4D82E]">
                    Carzilla Detailing Studio · Doraha
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101010]/60 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </motion.div>
        </div>

        {/* Three Brand Values */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-12 border-t border-white/10">
          {BRAND_VALUES.map((val, idx) => (
            <motion.div
              key={val.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group"
            >
              <div className="flex items-baseline gap-3 mb-3">
                <span className="font-serif text-2xl text-[#E53935] tabular-nums">
                  {val.number}
                </span>
                <span className="text-[#A5A5A5]" aria-hidden="true">
                  —
                </span>
                <h3 className="font-serif text-2xl tracking-[0.06em] text-[#F4D82E] group-hover:text-[#F8F5EC] transition-colors">
                  {val.title}
                </h3>
              </div>
              <p className="font-serif italic text-xl text-[#F8F5EC] mb-2">
                {val.subtitle}
              </p>
              <p className="text-sm text-[#A5A5A5] leading-relaxed">
                {val.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
