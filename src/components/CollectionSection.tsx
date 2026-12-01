import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { Language, SiteConfig } from '../config/site';
import type { MediaConfig } from '../config/media';
import type { TranslationSchema } from '../config/translations';
import type { CardColor, PackagingType } from '../utils/inquiry';
import { BrandedProductMedia, type BrandedMediaVariant } from './BrandedProductMedia';

interface CollectionSectionProps {
  lang: Language;
  media: MediaConfig;
  pricing: SiteConfig['pricing'];
  t: TranslationSchema['collection'];
  onSelectPreset: (color: CardColor, packaging: PackagingType, targetSection: 'customizer' | 'order') => void;
}

export function CollectionSection({
  lang,
  media,
  pricing,
  t,
  onSelectPreset,
}: CollectionSectionProps) {
  const imageMap = {
    black: media.blackEdition,
    white: media.whiteEdition,
    gift: media.corporateGiftEdition,
  };

  const variantMap: Record<'black' | 'white' | 'gift', BrandedMediaVariant> = {
    black: 'black',
    white: 'white',
    gift: 'corporate',
  };

  const priceMap = {
    black: pricing.blackEdition,
    white: pricing.whiteEdition,
    gift: pricing.corporateGiftEdition,
  };

  return (
    <section
      id="collection"
      className="scroll-mt-16 py-20 lg:py-28 bg-[#0B0B0D] border-b border-white/[0.08]"
    >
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {t.products.map((product, index) => {
            const asset = imageMap[product.id];
            const configuredPrice = priceMap[product.id];
            const cardColor: CardColor = product.id === 'white' ? 'white' : 'black';
            const packaging: PackagingType = product.id === 'gift' ? 'giftBox' : 'standard';

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101014] overflow-hidden hover:border-white/20 transition-colors"
              >
                <div>
                  <div className="bg-[#141418] border-b border-white/[0.06]">
                    <BrandedProductMedia
                      variant={variantMap[product.id]}
                      src={asset.src}
                      alt={asset.alt[lang]}
                      logoSrc={media.brandLogo}
                      imageClassName="group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>

                  <div className="p-6 sm:p-7">
                    <p className="text-xs text-[#8E8E98] tracking-wide">{product.editionTag}</p>
                    <h3 className="mt-1.5 text-xl font-semibold text-[#F5F5F7]">{product.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A3A3AD]">
                      {product.description}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-white/[0.06] space-y-2 text-xs text-[#C4C4CC]">
                      {product.specs.map((spec) => (
                        <li key={spec} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#D4CFC7]/70" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-7 pt-2 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-sm py-2 border-t border-white/[0.06]">
                    <span className="text-[#8E8E98]">{t.priceLabel}</span>
                    <span className="font-semibold text-[#F5F5F7] tabular-nums">
                      {configuredPrice || t.defaultPrice}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-[0.9fr_1.1fr] gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectPreset(cardColor, packaging, 'order')}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold bg-[#F5F5F7] text-[#080809] rounded-md hover:bg-[#E2DFD9] transition-colors whitespace-nowrap"
                    >
                      <span>{configuredPrice ? t.inquireBtn : t.defaultPrice}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectPreset(cardColor, packaging, 'customizer')}
                      className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-medium text-[#E5E5EA] border border-white/15 rounded-md hover:bg-white/[0.06] transition-colors whitespace-nowrap"
                    >
                      {t.customizeBtn}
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
