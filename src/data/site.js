export const contact = {
  phone: '56 32 06 07',
  phoneIntl: '+4756320607',
  phoneDisplay: '(+47) 56 32 06 07',
  email: 'post@askeland-as.no',
  street: 'Idrettsvegen 128',
  city: '5353 Straume',
  facebook: 'https://www.facebook.com/anleggsgartneraskeland',
};

// Same menu options as askeland-as.no. Items without href stay unlinked on purpose.
export const nav = [
  { label: 'Hjem', href: '/' },
  {
    label: 'Tjenester',
    href: '/tjenester',
    children: [
      { label: 'Private hager', href: '/tjenester#private-hager', note: 'Hager, murer, dekker og plantefelt' },
      { label: 'Næringseiendom', href: '/tjenester#naeringseiendom', note: 'Næringsbygg, borettslag og offentlig sektor' },
    ],
  },
  { label: 'Referanser' },
  {
    label: 'Om oss',
    href: '/om-oss',
    children: [
      { label: 'Personvern' },
      { label: 'Bærekraft', href: '/om-oss#baerekraft', note: 'Miljøfyrtårn-sertifisert siden 2021' },
    ],
  },
  {
    label: 'Kontakt',
    children: [{ label: 'Kontaktskjema' }],
  },
];
