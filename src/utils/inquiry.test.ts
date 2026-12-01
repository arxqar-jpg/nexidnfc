import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquirySummary,
  buildWhatsAppUrl,
  resolveCustomizerQuantity,
  validateOrderForm,
  type OrderFormData,
} from './inquiry';

const messages = {
  requiredName: 'Name required',
  requiredCompany: 'Company required',
  invalidPhone: 'Invalid phone',
  invalidEmail: 'Invalid email',
  invalidQuantity: 'Invalid quantity',
  requiredConsent: 'Consent required',
};

const validData: OrderFormData = {
  name: 'Айдар Нурланов',
  company: 'Astana Holding',
  phone: '+7 701 555 01 99',
  email: 'aidar@example.kz',
  quantity: '50',
  cardColor: 'black',
  packaging: 'giftBox',
  comment: 'Нужны подарочные коробки к форуму',
  consent: true,
};

test('validateOrderForm passes on valid corporate inquiry', () => {
  const errors = validateOrderForm(validData, messages);
  assert.deepEqual(errors, {});
});

test('validateOrderForm flags missing or invalid fields', () => {
  const errors = validateOrderForm(
    {
      ...validData,
      name: 'А',
      company: '',
      phone: '123',
      email: 'bad-email',
      quantity: '0',
      consent: false,
    },
    messages
  );

  assert.equal(errors.name, messages.requiredName);
  assert.equal(errors.company, messages.requiredCompany);
  assert.equal(errors.phone, messages.invalidPhone);
  assert.equal(errors.email, messages.invalidEmail);
  assert.equal(errors.quantity, messages.invalidQuantity);
  assert.equal(errors.consent, messages.requiredConsent);
});

test('resolveCustomizerQuantity handles presets and custom numeric input', () => {
  assert.equal(resolveCustomizerQuantity('200+', ''), '200+');
  assert.equal(resolveCustomizerQuantity('custom', '350 шт.'), '350');
  assert.equal(resolveCustomizerQuantity('custom', ''), '1');
});

test('buildWhatsAppUrl returns null when unconfigured and encoded URL when configured', () => {
  assert.equal(buildWhatsAppUrl('', 'Hello'), null);
  assert.equal(buildWhatsAppUrl('12345', 'Hello'), null);

  const url = buildWhatsAppUrl('+7 (701) 123-45-67', 'Привет, Астана!');
  assert.equal(
    url,
    'https://wa.me/77011234567?text=%D0%9F%D1%80%D0%B8%D0%B2%D0%B5%D1%82%2C%20%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0!'
  );
});

test('buildInquirySummary includes customizer config details in selected language', () => {
  const ruSummary = buildInquirySummary(validData, 'ru', {
    cardColor: 'black',
    packaging: 'giftBox',
    quantityPreset: '50',
    customQuantity: '',
    ownerName: 'Айдар Нурланов',
    ownerTitle: 'CEO',
    logoSize: 80,
    logoPosition: 'center',
    hasLogo: true,
    logoFileName: 'brand.svg',
  });

  assert.match(ruSummary, /Заявка на NFC-визитки/);
  assert.match(ruSummary, /brand\.svg \(По центру, 80%\)/);

  const kzSummary = buildInquirySummary(validData, 'kz');
  assert.match(kzSummary, /Корпоративтік NFC-визиткаға сұраныс/);
});
