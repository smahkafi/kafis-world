
export const CONTACT_TYPES = [
  "email",
  "whatsapp",
  "linkedin",
  "github",
  "facebook",
  "instagram",
  "youtube",
  "twitter",
  "telegram",
  "messenger",
  "dribbble",
  "behance",
  "website",
  "portfolio",
  "phone",
];

export function normalizeText(value) {
  return String(value || "").trim();
}

export function normalizePhone(value) {
  const digitsOnly = String(value || "").replace(/\D/g, "");

  if (digitsOnly.startsWith("880")) return digitsOnly;
  if (digitsOnly.startsWith("0")) return `88${digitsOnly}`;

  return digitsOnly;
}

export function generateContactUrl(type, value, manualUrl) {
  const cleanType = normalizeText(type).toLowerCase();
  const cleanValue = normalizeText(value);
  const cleanManualUrl = normalizeText(manualUrl);

  if (cleanManualUrl) return cleanManualUrl;
  if (!cleanValue) return "";

  if (cleanType === "email" || cleanType === "mail") {
    return `mailto:${cleanValue}`;
  }

  if (cleanType === "whatsapp") {
    const phone = normalizePhone(cleanValue);
    return phone ? `https://wa.me/${phone}` : "";
  }

  if (cleanType === "phone") return `tel:${cleanValue}`;

  if (cleanType === "github") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://github.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "linkedin") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.linkedin.com/in/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "facebook") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.facebook.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "instagram") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.instagram.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "youtube") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.youtube.com/@${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "twitter" || cleanType === "x") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://x.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "telegram") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://t.me/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "dribbble") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://dribbble.com/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "behance") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://www.behance.net/${cleanValue.replace(/^@/, "")}`;
  }

  if (cleanType === "website" || cleanType === "portfolio") {
    return cleanValue.startsWith("http")
      ? cleanValue
      : `https://${cleanValue}`;
  }

  return cleanValue.startsWith("http") ? cleanValue : "";
}

export function sortContacts(items) {
  return [...items].sort((a, b) => Number(a.order) - Number(b.order));
}
