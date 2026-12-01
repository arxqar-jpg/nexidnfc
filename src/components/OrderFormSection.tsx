import { useEffect, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, MessageCircle, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { Language, SiteConfig } from '../config/site';
import type { TranslationSchema } from '../config/translations';
import {
  buildInquirySummary,
  buildWhatsAppUrl,
  validateOrderForm,
  type CardColor,
  type CustomizerConfig,
  type OrderFormData,
  type OrderValidationErrors,
  type PackagingType,
} from '../utils/inquiry';

interface OrderFormSectionProps {
  lang: Language;
  siteConfig: SiteConfig;
  attachedCustomizer: CustomizerConfig | null;
  prefillValues: {
    cardColor: CardColor;
    packaging: PackagingType;
    quantity: string;
    nonce: number;
  };
  onClearCustomizer: () => void;
  t: TranslationSchema['orderForm'];
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'prepared' | 'error';

export function OrderFormSection({
  lang,
  siteConfig,
  attachedCustomizer,
  prefillValues,
  onClearCustomizer,
  t,
}: OrderFormSectionProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    name: '',
    company: '',
    phone: '',
    email: '',
    quantity: '50',
    cardColor: 'black',
    packaging: 'giftBox',
    comment: '',
    consent: false,
  });

  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillValues.nonce > 0) {
      setFormData((prev) => ({
        ...prev,
        cardColor: prefillValues.cardColor,
        packaging: prefillValues.packaging,
        quantity: prefillValues.quantity,
      }));
      setSubmitState('idle');
    }
  }, [prefillValues]);

  const handleFieldChange = <K extends keyof OrderFormData>(
    key: K,
    value: OrderFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof OrderValidationErrors];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateOrderForm(formData, t.validation);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const summary = buildInquirySummary(formData, lang, attachedCustomizer);
    setGeneratedSummary(summary);
    setCopied(false);

    if (siteConfig.inquiryEndpoint) {
      setSubmitState('submitting');
      try {
        const response = await fetch(siteConfig.inquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            language: lang,
            customizer: attachedCustomizer,
            summary,
          }),
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        setSubmitState('sent');
      } catch {
        setSubmitState('error');
      }
      return;
    }

    // No backend endpoint configured: present verified summary honestly
    setSubmitState('prepared');
  };

  const handleCopySummary = async () => {
    if (!generatedSummary) return;
    try {
      await navigator.clipboard.writeText(generatedSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const whatsappUrl = buildWhatsAppUrl(siteConfig.contacts.whatsappNumber, generatedSummary);

  return (
    <section id="order" className="scroll-mt-16 py-20 lg:py-28 bg-[#080809] border-b border-white/[0.08]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8E8E98] mb-4">
            {t.eyebrow}
          </p>
          <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F5F5F7] text-balance">
            {t.headline}
          </h2>
          <p className="mt-4 text-base text-[#B8B8C2] leading-relaxed">{t.subtitle}</p>
        </motion.div>

        {attachedCustomizer && (
          <div className="mb-6 rounded-xl border border-white/15 bg-[#121216] p-4 flex items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#E5E5EA]">
              <span className="font-semibold">{t.configAttachedTitle}:</span>{' '}
              <span className="text-[#A3A3AD]">
                {attachedCustomizer.cardColor === 'black' ? 'Black Edition' : 'White Edition'} ·{' '}
                {attachedCustomizer.packaging === 'giftBox'
                  ? t.fields.packagingGiftBox
                  : t.fields.packagingStandard}{' '}
                · {formData.quantity}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearCustomizer}
              aria-label={t.clearConfig}
              className="inline-flex items-center gap-1 text-xs text-[#9A9AA3] hover:text-white shrink-0"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">{t.clearConfig}</span>
            </button>
          </div>
        )}

        <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-10">
          {submitState === 'prepared' || submitState === 'sent' || submitState === 'error' ? (
            <div className="space-y-6" role="status">
              <div className="flex items-start gap-4">
                {submitState === 'error' ? (
                  <AlertCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-6 h-6 text-[#E5E2DC] shrink-0 mt-0.5" />
                )}
                <div>
                  <h3 className="text-xl font-semibold text-[#F5F5F7]">
                    {submitState === 'sent'
                      ? t.result.sentTitle
                      : submitState === 'error'
                        ? t.result.errorTitle
                        : t.result.preparedTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#B8B8C2] leading-relaxed">
                    {submitState === 'sent'
                      ? t.result.sentDescription
                      : submitState === 'error'
                        ? t.result.errorDescription
                        : t.result.preparedDescription}
                  </p>
                </div>
              </div>

              <pre className="p-4 sm:p-5 rounded-xl bg-[#080809] border border-white/10 text-xs sm:text-sm text-[#D0D0D7] whitespace-pre-wrap font-mono leading-relaxed">
                {generatedSummary}
              </pre>

              {!whatsappUrl && (
                <p className="text-xs text-[#9A9AA3] bg-white/[0.03] border border-white/[0.07] rounded-lg p-3.5">
                  {t.result.whatsappNotConfigured}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#F5F5F7] text-[#080809] text-sm font-semibold hover:bg-[#E2DFD9] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.result.openWhatsApp}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/20 bg-white/[0.05] text-sm font-medium text-[#F5F5F7] hover:bg-white/[0.1] transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? t.result.copied : t.result.copySummary}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmitState('idle')}
                  className="px-4 py-3 text-sm text-[#A3A3AD] hover:text-white transition-colors"
                >
                  {t.result.editAgain}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                    {t.fields.name} *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder={t.fields.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] focus:border-white/40 focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-company" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                    {t.fields.company} *
                  </label>
                  <input
                    id="order-company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => handleFieldChange('company', e.target.value)}
                    placeholder={t.fields.companyPlaceholder}
                    aria-invalid={Boolean(errors.company)}
                    className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] focus:border-white/40 focus:outline-none"
                  />
                  {errors.company && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.company}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                    {t.fields.phone} *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder={t.fields.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] tabular-nums focus:border-white/40 focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-email" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                    {t.fields.email} *
                  </label>
                  <input
                    id="order-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder={t.fields.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] focus:border-white/40 focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="order-quantity" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                    {t.fields.quantity} *
                  </label>
                  <input
                    id="order-quantity"
                    type="text"
                    required
                    value={formData.quantity}
                    onChange={(e) => handleFieldChange('quantity', e.target.value)}
                    placeholder={t.fields.quantityPlaceholder}
                    aria-invalid={Boolean(errors.quantity)}
                    className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] tabular-nums focus:border-white/40 focus:outline-none"
                  />
                  {errors.quantity && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.quantity}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="order-color" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                    {t.fields.cardColor}
                  </label>
                  <select
                    id="order-color"
                    value={formData.cardColor}
                    onChange={(e) => handleFieldChange('cardColor', e.target.value as CardColor)}
                    className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] focus:border-white/40 focus:outline-none"
                  >
                    <option value="black">{t.fields.colorBlack}</option>
                    <option value="white">{t.fields.colorWhite}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="order-packaging" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                    {t.fields.packaging}
                  </label>
                  <select
                    id="order-packaging"
                    value={formData.packaging}
                    onChange={(e) => handleFieldChange('packaging', e.target.value as PackagingType)}
                    className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] focus:border-white/40 focus:outline-none"
                  >
                    <option value="giftBox">{t.fields.packagingGiftBox}</option>
                    <option value="standard">{t.fields.packagingStandard}</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="order-comment" className="block text-xs font-medium text-[#B8B8C2] mb-2">
                  {t.fields.comment}
                </label>
                <textarea
                  id="order-comment"
                  rows={3}
                  value={formData.comment}
                  onChange={(e) => handleFieldChange('comment', e.target.value)}
                  placeholder={t.fields.commentPlaceholder}
                  className="w-full px-4 py-3 rounded-lg border border-white/15 bg-[#15151A] text-sm text-[#F5F5F7] placeholder:text-[#666670] focus:border-white/40 focus:outline-none resize-y"
                />
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => handleFieldChange('consent', e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-white/25 bg-[#15151A] accent-[#F5F5F7] shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#A3A3AD] leading-relaxed">
                    {t.fields.consent}
                  </span>
                </label>
                {errors.consent && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.consent}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#F5F5F7] text-[#080809] text-sm font-semibold hover:bg-[#E2DFD9] disabled:opacity-60 transition-colors"
              >
                {submitState === 'submitting' ? t.submittingBtn : t.submitBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
