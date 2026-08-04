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

export const quoteParagraphs = [
  "ChildFund Cambodia is the representative office of ChildFund Australia- an independent international development organization that works to reduce poverty for children in developing communities.",
  "ChildFund Cambodia began working in Cambodia in 2007 and works in partnership to create community and systems change which enables vulnerable children and young people, in all their diversity, to assert and realise their rights. Our works focus on child protection which builds resilience and community-based child protection mechanism, inclusive education and youth empowerment. ChildFund Cambodia is also working to strengthen the government’s policy frameworks to improve early grade reading performance through technology intervention and improved school governance. Our works also aim to promote child online safety to ensure that children are safe in all settings.",
  "ChildFund Cambodia implements its programs in partnership with national civil society organizations, and in collaboration with relevant ministries and government departments.",
] as const;

export const vision = {
  title: "Our Vision",
  tagline:
    'A world without poverty where all children and young people can say:',
  lines: ["I am Safe", "I am educated", "I contribute", "I have a future"],
} as const;

export const mission = {
  title: "Our Mission",
  text: "We partner to create community and systems change which enables vulnerable children and young people, in all their diversity, to assert and realise their rights.",
  image: {
    src: "/assets/homepage/mission.png",
    alt: "Children participating in a ChildFund Cambodia activity",
    width: 570,
    height: 420,
  },
} as const;

export const values = {
  title: "Our Values",
  cards: [
    {
      title: "Respect",
      icon: "/assets/homepage/value/namaste.png",
      alt: "Respect icon",
    },
    {
      title: "Integrity",
      icon: "/assets/homepage/value/trust.png",
      alt: "Integrity icon",
    },
    {
      title: "Collaboration",
      icon: "/assets/homepage/value/collaboration.png",
      alt: "Collaboration icon",
    },
    {
      title: "Change",
      icon: "/assets/homepage/value/change.png",
      alt: "Change icon",
    },
    {
      title: "Empowerment",
      icon: "/assets/homepage/value/employee.png",
      alt: "Empowerment icon",
    },
    {
      title: "Excellence",
      icon: "/assets/homepage/value/excellence.png",
      alt: "Excellence icon",
    },
  ],
  image: {
    src: "/assets/homepage/value/image.png",
    alt: "ChildFund Cambodia values",
    width: 570,
    height: 420,
  },
} as const;
