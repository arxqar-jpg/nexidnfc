import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import type { TranslationSchema } from '../config/translations';

interface OrderProcessSectionProps {
  deliveryNote: string;
  t: TranslationSchema['process'];
}

export function OrderProcessSection({ deliveryNote, t }: OrderProcessSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#080809] border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8E98] mb-4">
            {t.eyebrow}
          </p>
          <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F5F5F7] text-balance">
            {t.headline}
          </h2>
          <p className="mt-4 text-base text-[#B8B8C2] leading-relaxed">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {t.steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-white/[0.08] bg-[#101014] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs tabular-nums text-[#8E8E98]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#F5F5F7] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A9AA3]">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-white/[0.08] bg-[#101014] p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-10 h-10 rounded-lg border border-white/10 bg-[#16161B] flex items-center justify-center text-[#D4CFC7] shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#F5F5F7]">{t.deliveryTitle}</p>
            <p className="mt-1 text-sm text-[#A3A3AD] leading-relaxed">{deliveryNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
