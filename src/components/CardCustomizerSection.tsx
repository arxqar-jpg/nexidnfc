import { useRef, useState } from 'react';
import { Box, Package, Trash2, Upload, Wifi } from 'lucide-react';
import { motion } from 'motion/react';
import type { TranslationSchema } from '../config/translations';
import type {
  CardColor,
  CustomizerConfig,
  LogoPosition,
  PackagingType,
} from '../utils/inquiry';

interface CardCustomizerSectionProps {
  brandLogo: string;
  config: CustomizerConfig;
  onChange: (next: CustomizerConfig) => void;
  onRequestQuote: (config: CustomizerConfig) => void;
  t: TranslationSchema['customizer'];
}

const QUANTITY_PRESETS = ['1', '10', '25', '50', '100', '200+', 'custom'];

export function CardCustomizerSection({
  brandLogo,
  config,
  onChange,
  onRequestQuote,
  t,
}: CardCustomizerSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [useNexidLogo, setUseNexidLogo] = useState(true);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoPreviewUrl(reader.result);
        setUseNexidLogo(false);
        onChange({
          ...config,
          hasLogo: true,
          logoFileName: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleToggleNexidLogo = () => {
    setLogoPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    const nextNexid = !useNexidLogo;
    setUseNexidLogo(nextNexid);
    onChange({
      ...config,
      hasLogo: nextNexid,
      logoFileName: nextNexid ? 'NEXID Official Logo' : undefined,
    });
  };

  const handleRemoveLogo = () => {
    setLogoPreviewUrl(null);
    setUseNexidLogo(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onChange({
      ...config,
      hasLogo: false,
      logoFileName: undefined,
    });
  };

  const isBlack = config.cardColor === 'black';
  const isGiftBox = config.packaging === 'giftBox';

  const logoAlignClass =
    config.logoPosition === 'left'
      ? 'justify-start text-left'
      : config.logoPosition === 'right'
        ? 'justify-end text-right'
        : 'justify-center text-center';

  const logoPixelSize = Math.round((config.logoSize / 100) * 56);

  return (
    <section
      id="customizer"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Live Interactive Preview Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#131317] to-[#0B0B0D] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[420px]">
              <p className="text-xs tracking-wide text-[#8E8E98] mb-8">{t.preview.badge}</p>

              {/* Outer Gift Box Container when Gift Box is selected */}
              <motion.div
                layout
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full max-w-[430px] flex items-center justify-center transition-all ${
                  isGiftBox
                    ? 'p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-[#19191E] via-[#0F0F12] to-[#070709] border border-white/15 shadow-[0_32px_70px_rgba(0,0,0,0.85)]'
                    : 'p-2'
                }`}
              >
                <div
                  className={`w-full ${
                    isGiftBox
                      ? 'p-4 rounded-xl bg-[#0D0D10] border border-white/[0.06] shadow-inner'
                      : ''
                  }`}
                >
                  {/* Realistic ISO 7810 ID-1 Proportions Card (85.6 × 53.98 ≈ 1.586:1) */}
                  <motion.div
                    whileHover={{ rotateX: 2, rotateY: -2, scale: 1.01 }}
                    transition={{ duration: 0.25 }}
                    data-testid="customizer-card-preview"
                    className={`relative w-full aspect-[1.586/1] rounded-xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden shadow-2xl border transition-colors duration-300 ${
                      isBlack
                        ? 'bg-gradient-to-br from-[#212126] via-[#121215] to-[#08080A] border-white/20 text-[#F5F5F7]'
                        : 'bg-gradient-to-br from-[#F7F7F5] via-[#ECEBE8] to-[#DFDDD7] border-black/10 text-[#111114]'
                    }`}
                  >
                    {/* Top Row: Subtle NFC Icon */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] tracking-[0.18em] uppercase ${
                          isBlack ? 'text-white/40' : 'text-black/40'
                        }`}
                      >
                        NFC
                      </span>
                      <Wifi
                        className={`w-4 h-4 rotate-90 ${
                          isBlack ? 'text-white/45' : 'text-black/45'
                        }`}
                      />
                    </div>

                    {/* Center Logo Area */}
                    <div className={`flex items-center my-auto py-2 ${logoAlignClass}`}>
                      {logoPreviewUrl ? (
                        <img
                          src={logoPreviewUrl}
                          alt="Uploaded company logo preview"
                          style={{ height: `${logoPixelSize}px`, maxWidth: '72%' }}
                          className="object-contain"
                        />
                      ) : useNexidLogo ? (
                        <img
                          src={brandLogo}
                          alt="NEXID"
                          style={{ height: `${Math.round(logoPixelSize * 1.15)}px`, maxWidth: '82%' }}
                          className={`object-contain select-none ${
                            isBlack
                              ? 'mix-blend-screen contrast-[1.08] brightness-[0.98]'
                              : 'invert mix-blend-multiply contrast-150 brightness-110'
                          }`}
                        />
                      ) : (
                        <span
                          className={`text-xs tracking-wide ${
                            isBlack ? 'text-white/30' : 'text-black/35'
                          }`}
                        >
                          {t.preview.unbrandedHint}
                        </span>
                      )}
                    </div>

                    {/* Bottom Row: Owner Name & Job Title */}
                    <div className="min-h-[34px]">
                      {config.ownerName.trim() && (
                        <p
                          className={`text-sm sm:text-base font-semibold tracking-tight truncate ${
                            isBlack ? 'text-[#F5F5F7]' : 'text-[#111114]'
                          }`}
                        >
                          {config.ownerName}
                        </p>
                      )}
                      {config.ownerTitle.trim() && (
                        <p
                          className={`text-xs truncate mt-0.5 ${
                            isBlack ? 'text-[#A3A3AD]' : 'text-[#52525B]'
                          }`}
                        >
                          {config.ownerTitle}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <p className="mt-7 text-xs text-[#9A9AA3] text-center">
                {isGiftBox ? t.preview.boxCaption : t.preview.standardCaption}
              </p>
            </div>
          </div>

          {/* Interactive Controls Panel */}
          <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8 space-y-7">
            {/* Card Color */}
            <div>
              <span className="block text-xs font-medium tracking-wide uppercase text-[#9A9AA3] mb-3">
                {t.controls.cardColor}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(['black', 'white'] as CardColor[]).map((color) => {
                  const active = config.cardColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => onChange({ ...config, cardColor: color })}
                      aria-pressed={active}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#F5F5F7] bg-white/[0.08] text-[#F5F5F7]'
                          : 'border-white/10 bg-[#15151A] text-[#9A9AA3] hover:text-[#F5F5F7]'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border shrink-0 ${
                          color === 'black'
                            ? 'bg-[#111114] border-white/30'
                            : 'bg-[#F5F5F2] border-black/20'
                        }`}
                      />
                      <span className="truncate">
                        {color === 'black' ? t.controls.blackLabel : t.controls.whiteLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Local Logo Upload */}
            <div>
              <span className="block text-xs font-medium tracking-wide uppercase text-[#9A9AA3] mb-3">
                {t.controls.logoUpload}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                  id="logo-upload-input"
                />
                <label
                  htmlFor="logo-upload-input"
                  className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 bg-[#16161C] text-xs font-medium text-[#F5F5F7] hover:bg-[#1E1E26] transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{t.controls.logoUploadHint}</span>
                </label>

                <button
                  type="button"
                  onClick={handleToggleNexidLogo}
                  aria-pressed={useNexidLogo}
                  className={`px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
                    useNexidLogo
                      ? 'border-[#F5F5F7] bg-white/[0.09] text-[#F5F5F7]'
                      : 'border-white/10 bg-[#15151A] text-[#B8B8C2] hover:text-white'
                  }`}
                >
                  {t.controls.useSampleEmblem}
                </button>

                {(logoPreviewUrl || useNexidLogo) && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-white/10 text-xs text-[#A3A3AD] hover:text-white hover:bg-white/[0.05] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.controls.removeLogo}</span>
                  </button>
                )}
              </div>
              <p className="mt-2 text-xs text-[#7C7C86]">{t.controls.localNotice}</p>
            </div>

            {/* Logo Size & Position */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-[#9A9AA3] mb-2.5">
                  <label htmlFor="logo-size-range">{t.controls.logoSize}</label>
                  <span className="tabular-nums text-[#E5E5EA]">{config.logoSize}%</span>
                </div>
                <input
                  id="logo-size-range"
                  type="range"
                  min={40}
                  max={130}
                  step={5}
                  value={config.logoSize}
                  onChange={(e) =>
                    onChange({ ...config, logoSize: Number(e.target.value) })
                  }
                  className="w-full accent-[#F5F5F7] cursor-pointer"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#9A9AA3] mb-2.5">
                  {t.controls.logoPosition}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ['left', t.controls.posLeft],
                      ['center', t.controls.posCenter],
                      ['right', t.controls.posRight],
                    ] as Array<[LogoPosition, string]>
                  ).map(([pos, label]) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => onChange({ ...config, logoPosition: pos })}
                      aria-pressed={config.logoPosition === pos}
                      className={`py-2 px-2 rounded-md border text-xs font-medium transition-colors truncate ${
                        config.logoPosition === pos
                          ? 'border-[#F5F5F7] bg-white/[0.08] text-[#F5F5F7]'
                          : 'border-white/10 bg-[#15151A] text-[#9A9AA3] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Owner Name & Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="customizer-owner-name"
                  className="block text-xs font-medium text-[#9A9AA3] mb-2"
                >
                  {t.controls.ownerName}
                </label>
                <input
                  id="customizer-owner-name"
                  type="text"
                  value={config.ownerName}
                  onChange={(e) => onChange({ ...config, ownerName: e.target.value })}
                  placeholder={t.controls.ownerNamePlaceholder}
                  maxLength={48}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] focus:border-white/40 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="customizer-owner-title"
                  className="block text-xs font-medium text-[#9A9AA3] mb-2"
                >
                  {t.controls.ownerTitle}
                </label>
                <input
                  id="customizer-owner-title"
                  type="text"
                  value={config.ownerTitle}
                  onChange={(e) => onChange({ ...config, ownerTitle: e.target.value })}
                  placeholder={t.controls.ownerTitlePlaceholder}
                  maxLength={52}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] focus:border-white/40 focus:outline-none"
                />
              </div>
            </div>

            {/* Packaging Selection */}
            <div>
              <span className="block text-xs font-medium tracking-wide uppercase text-[#9A9AA3] mb-3">
                {t.controls.packaging}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    ['standard', t.controls.packagingStandard, Package],
                    ['giftBox', t.controls.packagingGiftBox, Box],
                  ] as Array<[PackagingType, string, typeof Box]>
                ).map(([type, label, Icon]) => {
                  const active = config.packaging === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => onChange({ ...config, packaging: type })}
                      aria-pressed={active}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#F5F5F7] bg-white/[0.08] text-[#F5F5F7]'
                          : 'border-white/10 bg-[#15151A] text-[#9A9AA3] hover:text-[#F5F5F7]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selection */}
            <div>
              <span className="block text-xs font-medium tracking-wide uppercase text-[#9A9AA3] mb-3">
                {t.controls.quantity}
              </span>
              <div className="flex flex-wrap gap-2">
                {QUANTITY_PRESETS.map((preset) => {
                  const active = config.quantityPreset === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => onChange({ ...config, quantityPreset: preset })}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-lg border text-xs font-medium tabular-nums transition-colors ${
                        active
                          ? 'border-[#F5F5F7] bg-[#F5F5F7] text-[#080809]'
                          : 'border-white/10 bg-[#15151A] text-[#B8B8C2] hover:text-white'
                      }`}
                    >
                      {preset === 'custom' ? t.controls.customQtyPlaceholder : preset}
                    </button>
                  );
                })}
              </div>

              {config.quantityPreset === 'custom' && (
                <div className="mt-3">
                  <input
                    type="number"
                    min={1}
                    value={config.customQuantity}
                    onChange={(e) => onChange({ ...config, customQuantity: e.target.value })}
                    placeholder={t.controls.customQtyPlaceholder}
                    aria-label={t.controls.customQtyPlaceholder}
                    className="w-full sm:w-52 px-3.5 py-2.5 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] tabular-nums focus:border-white/40 focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => onRequestQuote(config)}
                className="w-full py-3.5 px-6 rounded-md bg-[#F5F5F7] text-[#080809] text-sm font-semibold hover:bg-[#E2DFD9] transition-colors"
              >
                {t.controls.requestQuoteBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
