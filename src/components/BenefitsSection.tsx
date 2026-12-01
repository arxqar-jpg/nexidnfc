import {
  BatteryCharging,
  Building2,
  Leaf,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { TranslationSchema } from '../config/translations';

interface BenefitsSectionProps {
  t: TranslationSchema['benefits'];
}

const icons = [
  Smartphone,
  BatteryCharging,
  Zap,
  ShieldCheck,
  RefreshCw,
  Building2,
  Leaf,
  Sparkles,
];

export function BenefitsSection({ t }: BenefitsSectionProps) {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
          {t.items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#0B0B0D] p-7 flex flex-col justify-between hover:bg-[#111115] transition-colors"
              >
                <div>
                  <div className="w-9 h-9 rounded-md border border-white/10 bg-[#141418] flex items-center justify-center text-[#D4CFC7] mb-5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F5F7] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9A9AA3]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
