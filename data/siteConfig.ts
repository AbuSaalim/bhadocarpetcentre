export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const SITE_CONFIG = {
  name: "Bhadohi Carpet Centre",
  shortName: "Bhadohi",
  tagline: "Carpet Centre",
  domain: "https://www.bhadohicarpetcentre.in",
  email: "kaifraza1011@gmail.com",
  // Update whatsappNumber with country code (e.g., "9198XXXXXXXX") when ready
  whatsappNumber: "919702031429",
  phoneDisplay: "+91 97020 31429",
  secondaryPhoneDisplay: "+91 88877 90032",
  phones: [
    {
      display: "+91 97020 31429",
      tel: "+919702031429",
      whatsapp: "919702031429",
    },
    {
      display: "+91 88877 90032",
      tel: "+918887790032",
      whatsapp: "918887790032",
    },
  ],
  thaneShowroom: {
    short: "Near White House Furniture, NH-848, Kalher–Kasheli, Thane 421302",
    full: "Near White House Furniture, NH-848 (Thane–Bhiwandi Road), Kalher–Kasheli Bridge, Thane - 421302",
    mapUrl: "https://maps.app.goo.gl/VpUfW4wiu2MSrDJv7",
  },
  bhadohiLooms: "Bhadohi, UP - 221401",
  social: {
    facebook: "#",
    instagram: "#",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  {
    label: "Catalogues",
    href: "/catalogues/",
    children: [
      { label: "All Catalogues", href: "/catalogues/" },
      { label: "Elara Collection", href: "/catalogues/elara/" },
      { label: "Mogul Collection", href: "/catalogues/mogul/" },
      { label: "Royal Collection", href: "/catalogues/royal/" },
      { label: "Vintage Collection", href: "/catalogues/vintage/" },
      { label: "Sparkle Modern", href: "/catalogues/sparkle-modern/" },
      { label: "Fade Modern", href: "/catalogues/fade-modern/" },
    ],
  },
  { label: "Custom Carpets", href: "/custom-carpets/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Craftsmanship", href: "/craftsmanship/" },
  { label: "Contact", href: "/contact/" },
];

export function getWhatsAppUrl(
  message = "Hello Bhadohi Carpet Centre, I am interested in your carpets."
): string {
  const encoded = encodeURIComponent(message);
  const num = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  return num ? `https://wa.me/${num}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}
