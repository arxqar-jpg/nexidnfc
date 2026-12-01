import { CheckCircle2, Globe, Mail, MessageCircle, Phone, Send, Share2, User } from 'lucide-react';
import { motion } from 'motion/react';
import type { TranslationSchema } from '../config/translations';

interface DigitalProfileSectionProps {
  t: TranslationSchema['digitalProfile'];
}

export function DigitalProfileSection({ t }: DigitalProfileSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#080809] border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Copy & Capabilities */}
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
              {t.subtitle}
            </p>

            <div className="mt-6 p-5 rounded-xl border border-white/[0.08] bg-[#101014]">
              <p className="text-sm leading-relaxed text-[#D0D0D7]">{t.hostedNote}</p>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-medium tracking-[0.1em] uppercase text-[#8E8E98] mb-4">
                {t.includedTitle}
              </h3>
              <ul className="space-y-3">
                {t.includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#E5E5EA]">
                    <CheckCircle2 className="w-4 h-4 text-[#D4CFC7] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Realistic Smartphone Digital Profile Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="w-full max-w-[360px] rounded-[34px] border border-white/20 bg-[#0F0F12] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.75)]">
              <div className="rounded-[26px] bg-[#131317] border border-white/[0.07] p-5 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] tracking-wide uppercase text-[#8E8E98]">
                    {t.mockup.demoTag}
                  </span>
                  <div className="w-16 h-1.5 rounded-full bg-white/10" />
                </div>

                <div className="flex flex-col items-center text-center pt-2">
                  <div className="w-16 h-16 rounded-full border border-white/15 bg-gradient-to-br from-[#23232A] to-[#121216] flex items-center justify-center text-[#E5E2DC] mb-3">
                    <User className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-semibold text-[#F5F5F7]">{t.mockup.name}</h4>
                  <p className="text-xs text-[#B8B8C2] mt-0.5">{t.mockup.role}</p>
                  <p className="text-xs text-[#8E8E98] mt-1">{t.mockup.company}</p>
                </div>

                <div className="w-full py-2.5 px-4 rounded-lg bg-[#F5F5F7] text-[#080809] text-xs font-semibold text-center">
                  {t.mockup.saveBtn}
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs text-[#E5E5EA]">
                  <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#B5B2AA]" />
                    <span className="tabular-nums truncate">+7 (700) 000-00-00</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#B5B2AA]" />
                    <span className="truncate">hello@example.kz</span>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] text-[#8E8E98] mb-2">{t.mockup.messengersLabel}</p>
                  <div className="grid grid-cols-2 gap-2.5 text-xs text-[#E5E5EA]">
                    <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center gap-2">
                      <MessageCircle className="w-3.5 h-3.5 text-[#B5B2AA]" />
                      <span>WhatsApp</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center gap-2">
                      <Send className="w-3.5 h-3.5 text-[#B5B2AA]" />
                      <span>Telegram</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[#D0D0D7]">
                  <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-[#B5B2AA]" />
                      <span>{t.mockup.websiteLabel}</span>
                    </span>
                    <span className="text-[#8E8E98]">example.kz</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Share2 className="w-3.5 h-3.5 text-[#B5B2AA]" />
                      <span>{t.mockup.socialsLabel}</span>
                    </span>
                    <span className="text-[#8E8E98]">LinkedIn · Instagram</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
