import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioContent';
import { useStudio } from '../context/StudioContext';

export function InstagramSection() {
  const { instagramPosts } = useStudio();
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  return (
    <section className="bg-[#1C1C1C] py-24 sm:py-28 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.26em] text-[#E53935] mb-3">
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>{STUDIO_CONTACT.instagramHandle}</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F4D82E] mb-3">
              “FOLLOW THE CARZILLA{' '}
              <span className="italic text-[#F8F5EC]">EXPERIENCE.”</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A5A5A5]">
              Explore our latest detailing transformations and automotive work.
            </p>
          </div>

          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#E53935] text-[#F8F5EC] text-xs font-sans font-semibold uppercase tracking-[0.2em] hover:bg-[#c62828] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>FOLLOW {STUDIO_CONTACT.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Editable Instagram Feed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {instagramPosts.map((post, idx) => {
            const isFailed = Boolean(failedIds[post.id]);
            return (
              <motion.a
                key={post.id}
                href={post.postUrl || STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group relative aspect-[4/5] overflow-hidden bg-[#101010] border border-white/10 block"
              >
                {!isFailed ? (
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedIds((prev) => ({ ...prev, [post.id]: true }))
                    }
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center">
                    <Instagram className="w-8 h-8 text-[#F4D82E]" />
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101010]/95 via-[#101010]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center justify-between text-[11px] font-sans uppercase tracking-[0.2em] text-[#F4D82E] mb-2">
                    <span>{post.serviceTag}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F8F5EC] opacity-70 group-hover:opacity-100" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#F8F5EC]/90 line-clamp-2 leading-relaxed">
                    {post.caption}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
