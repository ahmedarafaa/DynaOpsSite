// Public contact points. The phone and WhatsApp links appear once a number (E.164) is set.
export const CONTACT = {
  linkedin: 'https://www.linkedin.com/company/dyna-system/',
  email: 'dyna@dyna-systems.com',
  phone: '+201558240154',
  whatsapp: '+201558240154',
};

export const WHATSAPP_URL =
  CONTACT.whatsapp && `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`;

export const PHONE_URL = CONTACT.phone && `tel:${CONTACT.phone}`;
