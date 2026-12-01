import { motion } from 'motion/react';
import { ArrowRight, Briefcase } from 'lucide-react';
import type { Language } from '../config/site';
import type { MediaConfig } from '../config/media';
import type { TranslationSchema } from '../config/translations';
import { BrandedProductMedia } from './BrandedProductMedia';
import { SafeImage } from './SafeImage';

interface CorporateGiftingSectionProps {
  lang: Language;
  media: MediaConfig;
  t: TranslationSchema['corporate'];
}

export function CorporateGiftingSection({
  lang,
  media,
  t,
}: CorporateGiftingSectionProps) {
  return (
    <section
      id="corporate"
      className="scroll-mt-16 py-20 lg:py-28 bg-[#080809] border-b border-white/[0.08]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Editorial Gift Packaging Visuals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#111114]">
              <BrandedProductMedia
                variant="corporate"
                src={media.corporateGiftEdition.src}
                alt={media.corporateGiftEdition.alt[lang]}
                logoSrc={media.brandLogo}
              />
            </div>

            {/* Corporate Branding Example Card Slot */}
            <div className="rounded-xl border border-white/[0.08] bg-[#101014] p-6">
              <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                {media.corporateCustomExampleUrl ? (
                  <div className="w-full sm:w-40 aspect-[4/3] rounded-lg overflow-hidden border border-white/10 shrink-0 bg-[#16161B]">
                    <SafeImage
                      src={media.corporateCustomExampleUrl}
                      alt={t.exampleTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full sm:w-40 aspect-[1.586/1] rounded-lg border border-white/15 bg-gradient-to-br from-[#1C1C22] to-[#0B0B0E] p-3.5 flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] tracking-[0.16em] uppercase text-[#9A9AA3]">
                        Client Logo
                      </span>
                      <Briefcase className="w-3.5 h-3.5 text-[#9A9AA3]" />
                    </div>
                    <div>
                      <p className="text-[11px] font-medium text-[#E5E5EA]">
                        {lang === 'kz' ? 'Корпоративтік үлгі' : 'Корпоративный макет'}
                      </p>
                      <p className="text-[9px] text-[#7C7C86]">Custom Branding</p>
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-xs font-medium text-[#8E8E98] tracking-wide">
                    {t.exampleLabel}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[#F5F5F7]">
                    {t.exampleTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A3A3AD]">
                    {t.exampleCaption}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* B2B Value Proposition & Use Cases */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8E98] mb-4">
              {t.eyebrow}
            </p>
            <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F5F5F7] text-balance">
              {t.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B8B8C2] max-w-xl">
              {t.subtitle}
            </p>

            <div className="mt-9">
              <h3 className="text-xs font-medium tracking-[0.1em] uppercase text-[#8E8E98] mb-4">
                {t.reasonsTitle}
              </h3>
              <ul className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {t.reasons.map((reason, idx) => (
                  <li key={reason} className="py-3.5 flex items-baseline gap-4 text-sm text-[#E5E5EA]">
                    <span className="font-mono text-xs text-[#7C7C86] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9">
              <a
                href="#order"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#F5F5F7] text-[#080809] rounded-md hover:bg-[#E2DFD9] transition-colors whitespace-nowrap"
              >
                <span>{t.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
