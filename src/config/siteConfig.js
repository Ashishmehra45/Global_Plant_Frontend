export const SITE_CONFIG = {
  companyName: "Global Planet Products Export Pvt. Ltd.",
  whatsapp: {
    number: "917987360432",
    displayNumber: "+91 7987360432",
    defaultMessage:
      "Hello Global Planet team, I would like to inquire about export products and pricing.",
  },
  businessHours: {
    ist: "Mon–Sat: 09:30 AM – 06:30 PM IST",
    gmt: "Mon–Sat: 04:00 AM – 01:00 PM GMT",
  },
  googleBusinessProfileUrl: "https://g.page/r/YOUR-GBP-LINK",
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsapp.defaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${text}`;
}