export const siteConfig = {
  companyName: "Sri Satyanarayana Mill",
  tagline: "TAMARIND SEED PROCESSING & SUPPLY",
  location: "Punganur, Andhra Pradesh, India",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919440093398",
  whatsappMessage:
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hello Sri Satyanarayana Mill, I would like to enquire about tamarind seeds.",
  businessEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "spmill.pgr@gmail.com"
};

export function getWhatsAppHref(customMessage) {
  const number = siteConfig.whatsappNumber;
  if (!number) return null;
  const text = encodeURIComponent(customMessage || siteConfig.whatsappMessage || "");
  return `https://wa.me/${number}?text=${text}`;
}
