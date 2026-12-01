import type { Language } from '../config/site';

export type CardColor = 'black' | 'white';
export type PackagingType = 'standard' | 'giftBox';
export type LogoPosition = 'left' | 'center' | 'right';

export interface CustomizerConfig {
  cardColor: CardColor;
  packaging: PackagingType;
  quantityPreset: string;
  customQuantity: string;
  ownerName: string;
  ownerTitle: string;
  logoSize: number;
  logoPosition: LogoPosition;
  hasLogo: boolean;
  logoFileName?: string;
}

export interface OrderFormData {
  name: string;
  company: string;
  phone: string;
  email: string;
  quantity: string;
  cardColor: CardColor;
  packaging: PackagingType;
  comment: string;
  consent: boolean;
}

export type OrderFormField =
  | 'name'
  | 'company'
  | 'phone'
  | 'email'
  | 'quantity'
  | 'consent';

export type OrderValidationErrors = Partial<Record<OrderFormField, string>>;

export interface ValidationMessages {
  requiredName: string;
  requiredCompany: string;
  invalidPhone: string;
  invalidEmail: string;
  invalidQuantity: string;
  requiredConsent: string;
}

export function resolveCustomizerQuantity(preset: string, customQuantity: string): string {
  if (preset === 'custom') {
    const digits = customQuantity.replace(/\D/g, '');
    return digits || '1';
  }
  return preset;
}

export function validateOrderForm(
  data: OrderFormData,
  messages: ValidationMessages
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};

  if (data.name.trim().length < 2) {
    errors.name = messages.requiredName;
  }

  if (data.company.trim().length < 2) {
    errors.company = messages.requiredCompany;
  }

  const phoneDigits = data.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = messages.invalidPhone;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(data.email.trim())) {
    errors.email = messages.invalidEmail;
  }

  const qtyText = data.quantity.trim();
  const qtyNumber = parseInt(qtyText.replace(/\D/g, ''), 10);
  if (!qtyText || Number.isNaN(qtyNumber) || qtyNumber < 1) {
    errors.quantity = messages.invalidQuantity;
  }

  if (!data.consent) {
    errors.consent = messages.requiredConsent;
  }

  return errors;
}

export function buildInquirySummary(
  data: OrderFormData,
  lang: Language,
  customizerSnapshot?: CustomizerConfig | null
): string {
  const isKz = lang === 'kz';
  const colorLabel =
    data.cardColor === 'black'
      ? isKz
        ? 'Black Edition (Күңгірт қара)'
        : 'Black Edition (Матовая чёрная)'
      : isKz
        ? 'White Edition (Күңгірт ақ)'
        : 'White Edition (Матовая белая)';

  const packagingLabel =
    data.packaging === 'giftBox'
      ? isKz
        ? 'Сыйлық қорабы (Corporate Gift Box)'
        : 'Премиальная подарочная коробка'
      : isKz
        ? 'Стандартты қаптама'
        : 'Стандартная упаковка';

  const lines = [
    isKz ? 'Корпоративтік NFC-визиткаға сұраныс' : 'Заявка на NFC-визитки',
    `${isKz ? 'Аты-жөні' : 'Имя'}: ${data.name.trim()}`,
    `${isKz ? 'Компания' : 'Компания'}: ${data.company.trim()}`,
    `${isKz ? 'Телефон' : 'Телефон'}: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    `${isKz ? 'Саны' : 'Количество карт'}: ${data.quantity.trim()}`,
    `${isKz ? 'Карта түсі' : 'Цвет карты'}: ${colorLabel}`,
    `${isKz ? 'Қаптама' : 'Упаковка'}: ${packagingLabel}`,
  ];

  if (customizerSnapshot) {
    const posLabel =
      customizerSnapshot.logoPosition === 'left'
        ? isKz
          ? 'Сол жақ'
          : 'Слева'
        : customizerSnapshot.logoPosition === 'center'
          ? isKz
            ? 'Ортасы'
            : 'По центру'
          : isKz
            ? 'Оң жақ'
            : 'Справа';

    if (customizerSnapshot.ownerName.trim()) {
      lines.push(
        `${isKz ? 'Картадағы есім' : 'Текст на карте'}: ${customizerSnapshot.ownerName.trim()}${
          customizerSnapshot.ownerTitle.trim() ? ` — ${customizerSnapshot.ownerTitle.trim()}` : ''
        }`
      );
    }

    lines.push(
      `${isKz ? 'Логотип параметрі' : 'Настройка логотипа'}: ${
        customizerSnapshot.hasLogo
          ? `${customizerSnapshot.logoFileName || (isKz ? 'Жүктелген логотип' : 'Загруженный макет')} (${posLabel}, ${customizerSnapshot.logoSize}%)`
          : isKz
            ? 'Логотипсіз / жеке келісу'
            : 'Без макета / уточняется'
      }`
    );
  }

  if (data.comment.trim()) {
    lines.push(`${isKz ? 'Түсініктеме' : 'Комментарий'}: ${data.comment.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string | null {
  const digits = whatsappNumber.replace(/\D/g, '');
  if (digits.length < 10) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
