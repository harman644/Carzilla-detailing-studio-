import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, SlidersHorizontal, X } from 'lucide-react';
import { GALLERY_CATEGORIES, type GalleryCategory, type GalleryItem } from '../types/studio';
import { useStudio } from '../context/StudioContext';

interface GallerySectionProps {
  onOpenAdminGallery: () => void;
}

export function GallerySection({ onOpenAdminGallery }: GallerySectionProps) {
  const { galleryItems, isAdmin } = useStudio();
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [galleryItems, selectedCategory]);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <section
      id="work"
      className="bg-[#101010] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="text-xs font-sans font-medium uppercase tracking-[0.28em] text-[#E53935] mb-4">
              OUR WORK — GALLERY
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#F4D82E]">
              “EVERY VEHICLE HAS A STORY.{' '}
              <span className="block italic text-[#F8F5EC] mt-1">
                WE MAKE IT SHINE.”
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-sm text-[#A5A5A5] max-w-md lg:text-right">
              Studio showcase photography across washing, correction, ceramic
              coating, and PPF installation.
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdminGallery}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#F4D82E]/60 text-[#F4D82E] text-xs font-sans uppercase tracking-[0.18em] hover:bg-[#F4D82E] hover:text-[#101010] transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Manage Gallery Images</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Gallery service categories"
          className="flex flex-wrap items-center gap-2 pb-10 mb-10 border-b border-white/10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => {
              setSelectedCategory('All');
              setLightboxIndex(null);
            }}
            className={`px-4 py-2 text-xs font-sans uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#E53935] text-[#F8F5EC] font-semibold'
                : 'bg-[#1C1C1C] text-[#A5A5A5] hover:text-[#F8F5EC]'
            }`}
          >
            All Work
          </button>

          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => {
                setSelectedCategory(category);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs font-sans uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#E53935] text-[#F8F5EC] font-semibold'
                  : 'bg-[#1C1C1C] text-[#A5A5A5] hover:text-[#F8F5EC]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid or Clean Empty State */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center border border-white/10 bg-[#1C1C1C]">
            <p className="font-serif text-2xl text-[#F4D82E] mb-2">
              {selectedCategory}
            </p>
            <p className="text-sm text-[#A5A5A5] max-w-md mx-auto mb-6">
              New studio photographs for {selectedCategory} can be added anytime
              from the Studio Admin panel.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="px-6 py-2.5 border border-[#F4D82E]/70 text-[#F4D82E] text-xs font-sans uppercase tracking-[0.18em] hover:bg-[#F4D82E] hover:text-[#101010] transition-colors cursor-pointer"
            >
              View All Showcase Work
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => {
              const isFeatured = idx === 0 && filteredItems.length >= 4;
              const isFailed = Boolean(failedIds[item.id]);

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.3) }}
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden bg-[#1C1C1C] border border-white/10 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D82E] ${
                    isFeatured
                      ? 'md:col-span-2 aspect-[16/10]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {!isFailed ? (
                    <img
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.category}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#1C1C1C]">
                      <span className="font-serif text-2xl text-[#F4D82E]">
                        {item.title}
                      </span>
                    </div>
                  )}

                  {/* Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-[#101010]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                  />

                  {/* Expand indicator */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-9 h-9 bg-[#101010]/70 border border-white/15 flex items-center justify-center text-[#F8F5EC] opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-4 h-4" />
                  </span>

                  {/* Unboxed editorial metadata */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex items-center gap-2 text-[11px] font-sans uppercase tracking-[0.2em] text-[#F4D82E] mb-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true" className="text-[#A5A5A5]">
                        ·
                      </span>
                      <span className="text-[#A5A5A5]">{item.vehicle}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#F8F5EC] group-hover:text-[#F4D82E] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Image Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#101010]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 border border-white/20 bg-[#1C1C1C] text-[#F8F5EC] hover:text-[#F4D82E] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length
                  )
                }
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 bg-[#1C1C1C]/90 text-[#F8F5EC] hover:text-[#F4D82E] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                }
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 border border-white/20 bg-[#1C1C1C]/90 text-[#F8F5EC] hover:text-[#F4D82E] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="max-w-5xl w-full flex flex-col items-center">
            <div className="w-full max-h-[72vh] overflow-hidden border border-white/15 bg-[#1C1C1C]">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>

            <div className="w-full mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-1">
              <div>
                <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#F4D82E] mb-1">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true" className="text-[#A5A5A5]">
                    ·
                  </span>
                  <span className="text-[#A5A5A5]">{activeItem.vehicle}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F8F5EC]">
                  {activeItem.title}
                </h3>
                {activeItem.caption && (
                  <p className="text-sm text-[#A5A5A5] mt-1">
                    {activeItem.caption}
                  </p>
                )}
              </div>
              <span className="text-xs font-sans text-[#A5A5A5] tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
