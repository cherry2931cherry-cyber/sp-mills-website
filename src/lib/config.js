const primaryNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919440093398";
const secondaryNumber =
  process.env.NEXT_PUBLIC_SECONDARY_CONTACT_NUMBER || "919440750215";

function formatIndianPhone(digits) {
  const clean = String(digits || "").replace(/\D/g, "");
  if (clean.length === 12 && clean.startsWith("91")) {
    return `+91 ${clean.slice(2, 7)} ${clean.slice(7)}`;
  }
  if (clean.length === 10) {
    return `+91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
  }
  return `+${clean}`;
}

export const siteConfig = {
  companyName: "Sri Satyanarayana Mill",
  tagline: "TAMARIND SEED PROCESSING & SUPPLY",
  location: "Punganur, Andhra Pradesh, India",
  partners: [
    { name: "SM Satyanarayana Guptha", role: "Partner" },
    { name: "SP Gopinath", role: "Partner" }
  ],
  whatsappNumber: primaryNumber,
  secondaryContactNumber: secondaryNumber,
  contactNumbers: [primaryNumber, secondaryNumber]
    .filter(Boolean)
    .map((digits) => ({
      digits: String(digits).replace(/\D/g, ""),
      display: formatIndianPhone(digits)
    })),
  whatsappMessage:
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hello Sri Satyanarayana Mill, I would like to enquire about tamarind seeds.",
  businessEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "spmill.pgr@gmail.com"
};

export function getWhatsAppHref(customMessage, number) {
  const targetNumber = String(number || siteConfig.whatsappNumber || "").replace(
    /\D/g,
    ""
  );
  if (!targetNumber) return null;
  const text = encodeURIComponent(
    customMessage || siteConfig.whatsappMessage || ""
  );
  return `https://wa.me/${targetNumber}?text=${text}`;
}
