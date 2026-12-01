export interface VCardContact {
  fullName: string;
  firstName: string;
  lastName: string;
  organization: string;
  title: string;
  phone: string;
  email: string;
  website: string;
  city: string;
  country: string;
  note?: string;
}

export function sanitizeVCardField(value: string): string {
  return value
    .replace(/\r?\n/g, ' ')
    .replace(/([,;\\])/g, '\\$1')
    .trim();
}

export function generateVCard(contact: VCardContact): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${sanitizeVCardField(contact.lastName)};${sanitizeVCardField(contact.firstName)};;;`,
    `FN:${sanitizeVCardField(contact.fullName)}`,
    `ORG:${sanitizeVCardField(contact.organization)}`,
    `TITLE:${sanitizeVCardField(contact.title)}`,
    `TEL;TYPE=CELL,VOICE:${contact.phone.replace(/[^\d+]/g, '')}`,
    `EMAIL;TYPE=INTERNET,WORK:${contact.email.trim()}`,
    `URL:${contact.website.trim()}`,
    `ADR;TYPE=WORK:;;${sanitizeVCardField(contact.city)};;;${sanitizeVCardField(contact.country)}`,
  ];

  if (contact.note) {
    lines.push(`NOTE:${sanitizeVCardField(contact.note)}`);
  }

  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function downloadVCardFile(contact: VCardContact, filename = 'demo-contact.vcf'): void {
  const vcfContent = generateVCard(contact);
  const blob = new Blob([vcfContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
