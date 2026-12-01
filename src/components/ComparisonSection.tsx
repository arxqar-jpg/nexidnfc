import { motion } from 'motion/react';
import { Check, Minus } from 'lucide-react';
import type { TranslationSchema } from '../config/translations';

interface ComparisonSectionProps {
  t: TranslationSchema['comparison'];
}

export function ComparisonSection({ t }: ComparisonSectionProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#0B0B0D] border-b border-white/[0.08]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8E98] mb-4">
            {t.eyebrow}
          </p>
          <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F5F5F7] text-balance">
            {t.headline}
          </h2>
          <p className="mt-4 text-base text-[#B8B8C2] leading-relaxed">{t.subtitle}</p>
        </motion.div>

        <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#101014]">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-white/[0.08] bg-[#141418]">
                <th className="py-4 px-6 text-xs font-medium uppercase tracking-wider text-[#8E8E98] w-[24%]">
                  {t.colCriteria}
                </th>
                <th className="py-4 px-6 text-xs font-medium uppercase tracking-wider text-[#8E8E98] w-[36%]">
                  {t.colPaper}
                </th>
                <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#F5F5F7] bg-white/[0.03] w-[40%]">
                  {t.colNfc}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {t.rows.map((row) => (
                <tr key={row.criteria} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-[#E5E5EA] align-top">
                    {row.criteria}
                  </td>
                  <td className="py-4 px-6 text-[#9A9AA3] align-top">
                    <div className="flex items-start gap-2.5">
                      <Minus className="w-4 h-4 text-[#666670] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{row.paper}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-[#F5F5F7] bg-white/[0.02] align-top">
                    <div className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#D4CFC7] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{row.nfc}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
