export const PRIMARY_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages", megaMenu: "packages" as const },
  { href: "/destinations", label: "Destinations", megaMenu: "destinations" as const },
  { href: "/experiences", label: "Experiences" },
  { href: "/services", label: "Services" },
  { href: "/journal", label: "Travel Guide" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const DESTINATION_MEGA_GROUPS = [
  {
    region: "Lakes & Gardens",
    items: ["srinagar", "dal-lake", "nigeen-lake", "mughal-gardens", "dachigam"],
  },
  {
    region: "Alpine Meadows",
    items: ["gulmarg", "tangmarg", "sonamarg", "doodhpathri", "yusmarg"],
  },
  {
    region: "South & Frontier",
    items: [
      "pahalgam",
      "aru-valley",
      "betaab-valley",
      "aharbal",
      "kokernag",
      "verinag",
      "gurez-valley",
      "bangus-valley",
    ],
  },
];

export const FOOTER_LEGAL_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/cancellation-refund", label: "Cancellation & Refund" },
];
