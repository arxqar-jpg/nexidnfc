import test from 'node:test';
import assert from 'node:assert/strict';
import { generateVCard, sanitizeVCardField } from './vcard';

test('sanitizeVCardField escapes reserved vCard delimiters and strips newlines', () => {
  assert.equal(sanitizeVCardField('Astana, KZ\nOffice; 2\\B'), 'Astana\\, KZ Office\\; 2\\\\B');
});

test('generateVCard outputs valid vCard 3.0 structure with expected fields', () => {
  const vcf = generateVCard({
    fullName: 'Алихан Сериков (Демо)',
    firstName: 'Алихан',
    lastName: 'Сериков',
    organization: 'Demo Company',
    title: 'Managing Director',
    phone: '+7 (700) 000-00-00',
    email: 'demo@example.com',
    website: 'https://example.com',
    city: 'Astana',
    country: 'Kazakhstan',
    note: 'Демонстрационный контакт',
  });

  assert.match(vcf, /^BEGIN:VCARD\r\nVERSION:3\.0\r\n/);
  assert.match(vcf, /FN:Алихан Сериков \(Демо\)/);
  assert.match(vcf, /TEL;TYPE=CELL,VOICE:\+77000000000/);
  assert.match(vcf, /EMAIL;TYPE=INTERNET,WORK:demo@example\.com/);
  assert.match(vcf, /NOTE:Демонстрационный контакт/);
  assert.match(vcf, /\r\nEND:VCARD$/);
});
