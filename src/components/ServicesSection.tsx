import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { STUDIO_SERVICES } from '../data/studioContent';
import { useStudio } from '../context/StudioContext';

export function ServicesSection() {
  const { scrollToBookingWithService } = useStudio();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="services"
      className="bg-[#101010] py-24 sm:py-32 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-20"
        >
          <p className="text-xs font-sans font-medium uppercase tracking-[0.28em] text-[#E53935] mb-4">
            OUR PREMIUM SERVICES
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#F4D82E]">
            “THE ART OF AUTOMOTIVE{' '}
            <span className="italic text-[#F8F5EC]">PERFECTION.”</span>
          </h2>
        </motion.div>

        {/* Editorial Service Showcases */}
        <div className="space-y-24 sm:space-y-32">
          {STUDIO_SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            const isFailed = Boolean(failedImages[service.id]);

            return (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.75 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch pt-12 border-t border-white/10"
              >
                {/* Media Column */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    className={`relative h-full min-h-[320px] sm:min-h-[420px] overflow-hidden bg-[#1C1C1C] border ${
                      service.isFlagship
                        ? 'border-[#F4D82E]/35'
                        : 'border-white/10'
                    }`}
                  >
                    {!isFailed ? (
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [service.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-10 text-center">
                        <span className="font-serif text-3xl text-[#F4D82E]">
                          {service.title}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent pointer-events-none"
                    />
                  </div>
                </div>

                {/* Copy Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs font-sans uppercase tracking-[0.25em] text-[#A5A5A5] mb-3">
                    <span className="text-[#E53935] font-semibold tabular-nums">
                      {service.number}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{service.subtitle}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.08] text-[#F4D82E] mb-5">
                    {service.title}
                  </h3>

                  <p className="text-base text-[#A5A5A5] leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Clean Unboxed List of Included Treatments */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-10 pt-6 border-t border-white/10">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-[#F8F5EC]/90"
                      >
                        <Check
                          className="w-4 h-4 text-[#E53935] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        scrollToBookingWithService(service.bookingService)
                      }
                      className={`inline-flex items-center gap-3 px-7 py-3.5 text-xs font-sans font-semibold uppercase tracking-[0.2em] transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                        service.isFlagship
                          ? 'bg-[#E53935] text-[#F8F5EC] hover:bg-[#c62828]'
                          : 'border border-[#F4D82E]/70 text-[#F4D82E] hover:bg-[#F4D82E] hover:text-[#101010]'
                      }`}
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
