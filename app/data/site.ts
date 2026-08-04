export const brandColors = {
  darkGreen: "#0B3D25",
  neonGreen: "#CFFE18",
  lightGreen: "#009541",
  brightRed: "#FF5368",
} as const;

export const navigationLinks = [
  {
    label: "Who We Are",
    href: "#work",
    items: [
      { label: "About ChildFund", href: "#work" },
      { label: "Our Team", href: "#work" },
      { label: "Local Partners", href: "#work" },
    ],
  },
  {
    label: "Programs",
    href: "#programs",
    items: [
      { label: "Education", href: "#programs" },
      { label: "Health", href: "#programs" },
      { label: "Child Protection", href: "#programs" },
    ],
  },
  {
    label: "Impact",
    href: "#impact",
    items: [
      { label: "Stories", href: "#impact" },
      { label: "Reports", href: "#impact" },
      { label: "Campaigns", href: "#impact" },
    ],
  },
  { label: "News", href: "#news" },
] as const;

export const footerLinks = [
  { label: "Our Work", href: "#work" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "News", href: "#news" },
] as const;
