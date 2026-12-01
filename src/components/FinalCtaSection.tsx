import { motion } from 'motion/react';
import type { Language } from '../config/site';
import type { MediaConfig } from '../config/media';
import type { TranslationSchema } from '../config/translations';
import { BrandedProductMedia } from './BrandedProductMedia';

interface FinalCtaSectionProps {
  lang: Language;
  media: MediaConfig;
  t: TranslationSchema['finalCta'];
}

export function FinalCtaSection({ lang, media, t }: FinalCtaSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#080809] border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#9A9AA3] mb-4">
              {t.eyebrow}
            </p>
            <h2 className="text-[clamp(2rem,3.4vw,3.1rem)] font-semibold tracking-[-0.025em] leading-[1.12] text-[#F5F5F7] text-balance">
              {t.headline}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#B8B8C2] leading-relaxed max-w-xl">
              {t.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#order"
                className="px-7 py-3.5 text-sm font-semibold bg-[#F5F5F7] text-[#080809] rounded-md hover:bg-[#E2DFD9] transition-colors whitespace-nowrap"
              >
                {t.primaryBtn}
              </a>
              <a
                href="#order"
                className="px-7 py-3.5 text-sm font-medium text-[#F5F5F7] border border-white/20 bg-white/[0.04] rounded-md hover:bg-white/[0.09] transition-colors whitespace-nowrap"
              >
                {t.secondaryBtn}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0D0D10] shadow-[0_28px_70px_rgba(0,0,0,0.8)]">
              <BrandedProductMedia
                variant="black"
                src={media.blackEdition.src}
                alt={media.blackEdition.alt[lang]}
                logoSrc={media.brandLogo}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
