export const BUSINESS_INFO = {
  name: "Yaari Holidays",
  legalDisplayName: "Yaari Holidays",
  tagline: "Kashmir, Your Way.",
  founder: {
    name: "Mr. Ashiq Hussain",
    role: "Founder & Owner",
    phone: "+91 9797525630",
    telHref: "tel:+919797525630",
  },
  salesManager: {
    name: "Mr. Ruhaan Nazir Bhat",
    role: "Manager – Sales & Marketing",
    phones: ["+91 8899336617", "+91 9149472642"],
    telHrefs: ["tel:+918899336617", "tel:+919149472642"],
  },
  landline: {
    display: "+91 1951 457824",
    telHref: "tel:+911951457824",
  },
  address: {
    line1: "Near International Airport, Humhama",
    city: "Srinagar",
    state: "Jammu and Kashmir",
    postalCode: "190021",
    country: "India",
    full: "Near International Airport, Humhama, Srinagar, Jammu and Kashmir – 190021, India",
  },
  maps: {
    shortUrl: "https://maps.app.goo.gl/w1RWxrLwfribBH4f7",
    coordinates: {
      lat: 34.032953,
      lng: 74.741196,
    },
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=34.032953,74.741196",
  },
  /**
   * Only enabled when an official WhatsApp Business number is confirmed via env/CRM.
   */
  confirmedWhatsAppNumber:
    process.env.NEXT_PUBLIC_CONFIRMED_WHATSAPP_NUMBER?.replace(/[^0-9]/g, "") ||
    "",
  /**
   * Only populated when an official business email is verified via env/CRM.
   */
  verifiedEmail: process.env.NEXT_PUBLIC_VERIFIED_BUSINESS_EMAIL || "",
  priceDisclaimer: "Request a personalised quote",
} as const;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://yaariholidays.in"
).replace(/\/$/, "");

export function buildWhatsAppLink(message: string): string | null {
  const num = BUSINESS_INFO.confirmedWhatsAppNumber;
  if (!num) return null;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}
