import { motion } from 'motion/react';
import { Globe, Mail, Phone, Share2, User } from 'lucide-react';
import type { Language } from '../config/site';
import type { MediaConfig } from '../config/media';
import type { TranslationSchema } from '../config/translations';
import { BrandedProductMedia } from './BrandedProductMedia';

interface WhatIsNfcSectionProps {
  lang: Language;
  media: MediaConfig;
  t: TranslationSchema['about'];
}

export function WhatIsNfcSection({ lang, media, t }: WhatIsNfcSectionProps) {
  return (
    <section id="about" className="scroll-mt-16 py-20 lg:py-28 bg-[#080809] border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Copy & Structured Fields */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8E98] mb-4">
              {t.eyebrow}
            </p>
            <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F5F5F7] text-balance">
              {t.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#B8B8C2] max-w-xl">
              {t.lead}
            </p>

            <div className="mt-7 space-y-3 border-t border-white/[0.08] pt-6 text-sm leading-relaxed text-[#A3A3AD]">
              <p>{t.noteNoCharge}</p>
              <p>{t.noteCompatibility}</p>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-medium tracking-[0.1em] uppercase text-[#8E8E98] mb-4">
                {t.fieldsTitle}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#E5E5EA]">
                {t.fields.map((field) => (
                  <li
                    key={field}
                    className="flex items-center gap-2.5 py-1 border-b border-white/[0.05]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4CFC7]/70 shrink-0" />
                    <span>{field}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Product Photo + Realistic Smartphone Overlay Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
          >
            <div className="sm:col-span-7 rounded-xl overflow-hidden border border-white/[0.08] bg-[#111114]">
              <BrandedProductMedia
                variant="tap"
                src={media.nfcTapLifestyle.src}
                alt={media.nfcTapLifestyle.alt[lang]}
                logoSrc={media.brandLogo}
              />
            </div>

            <div className="sm:col-span-5 flex flex-col justify-between rounded-2xl border border-white/15 bg-[#121216] p-5 shadow-2xl">
              <div>
                <div className="w-12 h-1 rounded-full bg-white/15 mx-auto mb-5" />
                <p className="text-[11px] text-center tracking-wide text-[#8E8E98] mb-4">
                  {t.previewLabel}
                </p>

                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full bg-[#1C1C22] border border-white/15 flex items-center justify-center text-[#E5E2DC] mb-3">
                    <User className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-[#F5F5F7]">
                    {lang === 'kz' ? 'Арман Нұрпейісов' : 'Арман Нурпеисов'}
                  </p>
                  <p className="text-xs text-[#9A9AA3] mt-0.5">
                    {lang === 'kz' ? 'Директор · Астана' : 'Директор · Астана'}
                  </p>
                </div>

                <div className="mt-5 space-y-2 text-xs text-[#D0D0D7]">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    <Phone className="w-3.5 h-3.5 text-[#B5B2AA] shrink-0" />
                    <span className="tabular-nums truncate">+7 (700) 000-00-00</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    <Mail className="w-3.5 h-3.5 text-[#B5B2AA] shrink-0" />
                    <span className="truncate">office@example.kz</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    <Globe className="w-3.5 h-3.5 text-[#B5B2AA] shrink-0" />
                    <span className="truncate">example.kz</span>
                  </div>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    <Share2 className="w-3.5 h-3.5 text-[#B5B2AA] shrink-0" />
                    <span className="truncate">WhatsApp · Telegram · LinkedIn</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.08] text-center text-[11px] text-[#8E8E98]">
                NFC · Digital Card
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
