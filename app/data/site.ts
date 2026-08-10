export const brandColors = {
  darkGreen: "#0B3D25",
  neonGreen: "#CFFE18",
  lightGreen: "#009541",
  brightRed: "#FF5368",
} as const;

export const navigationLinks = [
  {
    label: "About Us",
    href: "#about-us",
    items: [
      { label: "Where We Work", href: "/about-us/where-we-work" },
      { label: "Our Theory and Team", href: "/about-us/theory-and-team" },
      {
        label: "Our Partners and Collaborators",
        href: "/about-us/our-partners-collaborators",
      },
    ],
  },
  {
    label: "What We Do",
    href: "/what-we-do",
  },
  {
    label: "Stories",
    href: "#stories",
    items: [
      { label: "Media Press Release", href: "/media-press-release" },
      // { label: "Annual Reports", href: "/annual-reports" },
      { label: "Our Story", href: "/stories" },
    ],
  },
  { label: "Opportunity", href: "/opportunity" },
] as const;

export const footer = {
  logo: {
    src: "/assets/logo-white.png",
    alt: "ChildFund Cambodia",
    width: 715,
    height: 188,
  },
  socialLinks: [
    { label: "YouTube", href: "https://www.youtube.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
  description:
    "ChildFund Cambodia is an independent and non-religious international development organisation that works to reduce poverty for children in many of the world’s most disadvantaged communities.",
  address:
    "#30, Street 228, Sangkat Chaktomuk, Khan Daun Penh, Phnom Penh, Cambodia",
  contact: [
    { label: "T", value: "+855 (0) 23 224 158", href: "tel:+85523224158" },
    {
      label: "E",
      value: "info@childfund.org.kh",
      href: "mailto:info@childfund.org.kh",
    },
    {
      label: "W",
      value: "www.childfund.org.kh",
      href: "https://www.childfund.org.kh",
    },
  ],
  columns: [
    {
      title: "About Us",
      links: [
        { label: "About Us", href: "#work" },
        {
          label: "Our Theory of Development",
          href: "/about-us/theory-and-team",
        },
        { label: "FAQs", href: "#work" },
        { label: "Our Partners", href: "/about-us/our-partners-collaborators" },
        {
          label: "Our Collaborator",
          href: "/about-us/our-partners-collaborators",
        },
        { label: "Our Teams", href: "#work" },
      ],
    },
    {
      title: "Media",
      links: [
        { label: "Media Releases", href: "#news" },
        { label: "Videos", href: "#news" },
        { label: "Publications", href: "#news" },
      ],
    },
    {
      title: "Opportunity",
      links: [{ label: "Jobs", href: "#news" }],
    },
  ],
} as const;

export const quoteParagraphs = [
  "ChildFund Cambodia is the representative office of ChildFund Australia- an independent international development organization that works to reduce poverty for children in developing communities.",
  "ChildFund Cambodia began working in Cambodia in 2007 and works in partnership to create community and systems change which enables vulnerable children and young people, in all their diversity, to assert and realise their rights. Our works focus on child protection which builds resilience and community-based child protection mechanism, inclusive education and youth empowerment. ChildFund Cambodia is also working to strengthen the government’s policy frameworks to improve early grade reading performance through technology intervention and improved school governance. Our works also aim to promote child online safety to ensure that children are safe in all settings.",
  "ChildFund Cambodia implements its programs in partnership with national civil society organizations, and in collaboration with relevant ministries and government departments.",
] as const;

export const vision = {
  title: "Our Vision",
  tagline:
    "A world without poverty where all children and young people can say:",
  lines: ["I am Safe", "I am educated", "I contribute", "I have a future"],
} as const;

export const whereWeWorkHero = {
  title: {
    primary: "WHERE",
    highlight: "WE WORK",
  },
  image: {
    src: "/assets/about-us/where-we-work/map.png",
    alt: "Map showing where ChildFund Cambodia works",
    width: 1096,
    height: 780,
  },
} as const;

export const whereWeWorkOffices = {
  title: "Our Offices",
  intro:
    "ChildFund Cambodia is an independent and non-religious international development organisation that works to reduce poverty for children in many of the world’s most disadvantaged communities.",
  offices: [
    {
      name: "Phnom Penh office",
      image: {
        src: "/assets/about-us/where-we-work/offices/pp-office.png",
        alt: "Phnom Penh office",
        width: 570,
        height: 420,
      },
      address:
        "#30, Street 228, Sangkat Chaktomuk, Khan Daun Penh, Phnom Penh, Cambodia",
      mailbox: "P.O. Box 93, Phnom Penh",
      phone: "+855 (0) 23 224 158",
    },
    {
      name: "Svay Rieng office",
      image: {
        src: "/assets/about-us/where-we-work/offices/svayrieng-office.png",
        alt: "Svay Rieng office",
        width: 570,
        height: 420,
      },
      address:
        "#439, Street 114, Phum Wat Laut, Sangkat Svay Rieng, Svay Rieng Town, Svay Rieng Province, Cambodia",
      mailbox: "P.O. Box 99, Phnom Penh",
      phone: "+855 (0) 44 715 215",
    },
    {
      name: "Kratie office",
      image: {
        src: "/assets/about-us/where-we-work/offices/kratie-office.png",
        alt: "Kratie office",
        width: 570,
        height: 420,
      },
      address:
        "O'Russey 1 Village, Sangkat Orussey, Kratie Town, Kratie Province, Cambodia",
      mailbox: "P.O. Box 93, Phnom Penh",
      phone: "+855 (0) 72 210 278/281",
    },
    {
      name: "Battambang office",
      image: {
        src: "/assets/about-us/where-we-work/offices/btb-office.png",
        alt: "Battambang office",
        width: 570,
        height: 420,
      },
      address:
        "Romchek 4 Village, Sangkat Rattanak, Battambang Town, Battambang Province, Cambodia",
      mailbox: "P.O. Box 93, Phnom Penh",
      phone: "+855 (0) 53 953 667",
    },
  ],
  contactBar: {
    label: "For all offices please contact",
    email: "info@childfund.org.kh",
    website: "www.childfund.org.kh",
  },
} as const;

export const whereWeWorkHistory = {
  title: "Our History",
  items: [
    {
      year: "2007",
      text: "ChildFund Cambodia established",
      image: {
        src: "/assets/about-us/where-we-work/history/2007.png",
        alt: "ChildFund Cambodia establishment meeting in 2007",
        width: 650,
        height: 382,
      },
    },
    {
      year: "2008",
      text: "ChildFund began working in Svay Rieng province",
      image: {
        src: "/assets/about-us/where-we-work/history/2008.png",
        alt: "ChildFund Cambodia working in Svay Rieng in 2008",
        width: 650,
        height: 382,
      },
    },
    {
      year: "2012",
      text: "ChildFund began working in Kratie province",
      image: {
        src: "/assets/about-us/where-we-work/history/2012.png",
        alt: "ChildFund Cambodia working in Kratie in 2012",
        width: 650,
        height: 382,
      },
    },
    {
      year: "2017",
      text: "ChildFund began working in Battambang province and urban Phnom Penh",
      image: {
        src: "/assets/about-us/where-we-work/history/2017.png",
        alt: "ChildFund Cambodia working in Battambang and urban Phnom Penh in 2017",
        width: 650,
        height: 370,
      },
    },
  ],
} as const;

export const theoryAndTeamHero = {
  title: {
    first: "Our",
    second: "Theory of",
    highlight: "Development",
  },
} as const;

export const theoryAndTeamPoverty = {
  lead: "Our experience, learning, and reflection have led us to understand that poverty exists because people are:",
  reasons: [
    "Deprived of assets (human, capital, natural and social)",
    "Excluded from their societies, and are invisible (lack of voice and the agency is weak or ineffective)",
    "Experienced power differentials in their families, communities, societies, and across nations.",
  ],
} as const;

export const theoryAndTeamThemes = {
  intro:
    "This understanding informs our program approach which is centred around four main themes:",
  cards: [
    {
      title: "Access to Assets",
      variant: "green",
      icon: {
        src: "/assets/about-us/theory-and-team/themes/access-asset.png",
        alt: "Access to assets icons",
        width: 209,
        height: 205,
      },
    },
    {
      title: "Voice and Agency",
      variant: "white",
      icon: {
        src: "/assets/about-us/theory-and-team/themes/voice-agency.png",
        alt: "Voice and agency icons",
        width: 181,
        height: 181,
      },
    },
    {
      title: "Power",
      variant: "green",
      icon: {
        src: "/assets/about-us/theory-and-team/themes/power.png",
        alt: "Power icons",
        width: 245,
        height: 130,
      },
    },
    {
      title: "Protection",
      variant: "white",
      icon: {
        src: "/assets/about-us/theory-and-team/themes/protection.png",
        alt: "Protection icons",
        width: 249,
        height: 120,
      },
    },
  ],
} as const;

export const theoryAndTeamLeadership = {
  title: ["Our", "Leadership", "Team"],
  cta: {
    label: "Careers and Opportunity",
    href: "#news",
  },
  members: [
    {
      name: "Hun Boramey",
      role: "Country Director",
      image: {
        src: "/assets/about-us/theory-and-team/teams/hun-boramey.png",
        alt: "Hun Boramey",
        width: 350,
        height: 350,
      },
    },
    {
      name: "Chan Narin",
      role: "Head of Program",
      image: {
        src: "/assets/about-us/theory-and-team/teams/chan-narin.png",
        alt: "Chan Narin",
        width: 350,
        height: 350,
      },
    },
    {
      name: "Oum Vongnarith",
      role: "Head of Operations",
      image: {
        src: "/assets/about-us/theory-and-team/teams/oum-vongnarith.png",
        alt: "Oum Vongnarith",
        width: 350,
        height: 350,
      },
    },
    {
      name: "Long Phearun",
      role: "Svay Rieng and Prey Veng Provincial Manager",
      image: {
        src: "/assets/about-us/theory-and-team/teams/long-phearun.png",
        alt: "Long Phearun",
        width: 350,
        height: 350,
      },
    },
    {
      name: "Thung Ly A",
      role: "Battambang Provincial Manager",
      image: {
        src: "/assets/about-us/theory-and-team/teams/thung-lya.png",
        alt: "Thung Ly A",
        width: 350,
        height: 350,
      },
    },
    {
      name: "Chhun Sona",
      role: "Monitoring, Evaluation and Learning Manager",
      image: {
        src: "/assets/about-us/theory-and-team/teams/chhun-sona.png",
        alt: "Chhun Sona",
        width: 350,
        height: 350,
      },
    },
  ],
} as const;

export const partnersCollaboratorsHero = {
  title: {
    highlight: "Our",
    lines: ["Partners", "Collaborators"],
  },
} as const;

export const partnersCollaboratorsIntro = {
  text: "ChildFund Works closely with local NGOs by strengthening their capacities and utilize their expertise to bring change to the life of children in their target areas.",
  label: "Our Partners",
  background: {
    src: "/assets/about-us/our-partners-collaborators/bg.png",
    alt: "ChildFund Cambodia partner background",
  },
} as const;

export const partnersCollaboratorsPartners = [
  {
    name: "KAFDOC - Khmer Association Development of Countryside Cambodia",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/kafdoc.png",
      alt: "KAFDOC logo",
      width: 166,
      height: 166,
    },
    description:
      "We work on child protection projects in Battambang Province from 10 February 2020 till 10 February 2024.",
  },
  {
    name: "KAPE - Kampuchea Action for Primary Education",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/kape.png",
      alt: "KAPE logo",
      width: 167,
      height: 166,
    },
    description:
      "We work on Education projects including Easy2Learn and New Generation School in Svay Rieng and Kratie Provinces from 1 July 2018 till 30 June 2021.",
  },
  {
    name: "KHEN - Khmer NGO for Education",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/khen.png",
      alt: "KHEN logo",
      width: 230,
      height: 127,
    },
    description:
      "We work on Education projects in Battambang Province from 1 July 2019 till 30 June 2021.",
  },
  {
    name: "LWD - Life with Dignity",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/lwd.png",
      alt: "LWD logo",
      width: 274,
      height: 127,
    },
    description:
      "We work on Disaster Risk Reduction project in Svay Rieng Province from 1 July 2018 till 30 June 2021.",
  },
  {
    name: "CCPCR - The Cambodia Center for the Protection for Children Right",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/ccpcr.png",
      alt: "CCPCR logo",
      width: 163,
      height: 167,
    },
    description:
      "We work on child protection projects in Svay Rieng and Prey Veng Provinces from 1 October 2018 till 30 June 2021.",
  },
  {
    name: "KMR - Komar Rikreay Association",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/kmr.png",
      alt: "KMR logo",
      width: 148,
      height: 145,
    },
    description:
      "We work on child protection projects in Battambang Province from 1 November 2019 till 1 October 2022.",
  },
  {
    name: "CDPO - Cambodian Disabled People's Organisation",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/cdpo.png",
      alt: "CDPO logo",
      width: 168,
      height: 166,
    },
    description:
      "We work on child protection projects in Battambang Province from 10 February 2020 till 10 February 2024.",
  },
  {
    name: "NRD - Northeastern Rural Development",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/nrd.png",
      alt: "NRD logo",
      width: 166,
      height: 166,
    },
    description:
      "We work on Disaster Risk Reduction project in Kratie Province from 1 July 2019 till 30 May 2021.",
  },
  {
    name: "WOMEN - Women Organisation for Modern Economy and Nursing",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/women.png",
      alt: "WOMEN logo",
      width: 169,
      height: 138,
    },
    description:
      "We work on child protection projects in Prey Veng Province from 2 March 2020 till 29 February 2024.",
  },
  {
    name: "CAD - Children's Action for Development",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/cad.png",
      alt: "CAD logo",
      width: 185,
      height: 130,
    },
    description:
      "We work on projects in Battambang Province from 17 November 2020 till 30 November 2023.",
  },
  {
    name: "WP - Wathanakpheap",
    logo: {
      src: "/assets/about-us/our-partners-collaborators/partners/wp.png",
      alt: "Wathanakpheap logo",
      width: 144,
      height: 146,
    },
    description:
      "We work on health projects in Kratie Province from 1 July 2018 till 30 June 2021.",
  },
] as const;

export const partnersCollaboratorsCollaboratorsIntro = {
  label: "Our Partners",
  text: "ChildFund work closely with Royal Government of Cambodia especially the following ministries and some relevant international organizations below:",
} as const;

export const partnersCollaboratorsCollaborators = [
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/01.png",
    alt: "Collaborator logo 1",
    width: 135,
    height: 129,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/02.png",
    alt: "Collaborator logo 2",
    width: 123,
    height: 129,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/03.png",
    alt: "Collaborator logo 3",
    width: 128,
    height: 130,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/04.png",
    alt: "Collaborator logo 4",
    width: 162,
    height: 129,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/05.png",
    alt: "Collaborator logo 5",
    width: 127,
    height: 130,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/06.png",
    alt: "Collaborator logo 6",
    width: 128,
    height: 129,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/07.png",
    alt: "Collaborator logo 7",
    width: 280,
    height: 130,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/08.png",
    alt: "Plan International logo",
    width: 280,
    height: 130,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/09.png",
    alt: "Save the Children logo",
    width: 280,
    height: 130,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/10.png",
    alt: "SOS Children's Villages Cambodia logo",
    width: 280,
    height: 130,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/11.png",
    alt: "Terre des Hommes International Federation logo",
    width: 280,
    height: 130,
  },
  {
    src: "/assets/about-us/our-partners-collaborators/collaborators/12.png",
    alt: "World Vision logo",
    width: 280,
    height: 130,
  },
] as const;

export const whatWeDoEducationQuote = {
  label: "Education",
  text: "We aim to ensure that all children have equitable access to quality education in schools, which are well managed and accountable to local communities, or through non-formal programs, in order for them to achieve their full potential.",
} as const;

export const whatWeDoEducationWidget = {
  background: {
    src: "/assets/what-we-do/widget/bg.png",
    alt: "Children learning with tablets",
  },
  items: [
    {
      number: "1",
      title: "Improve Education",
      description:
        "Advocacy on improving education at the national and local governance levels.",
      variant: "lightGreen",
    },
    {
      number: "2",
      title: "Promote relationships",
      description:
        "Strengthening relationships between children, families, schools, and local duty-bearers.",
      variant: "red",
    },
    {
      number: "3",
      title: "Build principals",
      description:
        "Supporting school principals and education leaders to create safer, better managed schools.",
      variant: "neon",
    },
    {
      number: "4",
      title: "Non-formal education",
      description:
        "Creating flexible learning pathways for children and young people outside formal classrooms.",
      variant: "lightGreen",
    },
    {
      number: "5",
      title: "Harnessing innovation",
      description:
        "Using practical innovation to improve learning quality and strengthen child-friendly systems.",
      variant: "red",
    },
    {
      number: "6",
      title: "Provision hardware",
      description:
        "Providing hardware and learning tools that help schools deliver stronger education programs.",
      variant: "neon",
    },
  ],
} as const;

export const whatWeDoDisasterRisk = {
  title: ["Disaster Risk", "Reduction &", "Emergency Response"],
  text: "We aim to reduce the risk of disasters in communities and build the capacity of local authorities, children and their families to respond to emergencies.",
} as const;

export const whatWeDoDisasterPrograms = {
  image: {
    src: "/assets/what-we-do/01.png",
    alt: "Flooded community supported by ChildFund Cambodia",
    width: 1050,
    height: 650,
  },
  items: [
    {
      label:
        "Improve livelihoods by providing vocational training to youth and families",
      variant: "green",
    },
    {
      label: "Disaster Risk Reduction and Climate Change Adaptation",
      variant: "cream",
    },
    {
      label: "Local Governance",
      variant: "green",
    },
    {
      label: "Youth Development",
      variant: "cream",
    },
    {
      label: "Cross-Cutting Issues",
      variant: "green",
    },
  ],
} as const;

export const whatWeDoHealth = {
  title: "Health",
  text: "We aim to improve community access to public health services and reduce mortality rates.",
  image: {
    src: "/assets/what-we-do/02.png",
    alt: "Caregiver feeding children at home",
    width: 1050,
    height: 650,
  },
  cards: [
    {
      title: "Community Water, Sanitation & Hygiene",
      icon: {
        src: "/assets/what-we-do/water-tap.png",
        alt: "Water tap icon",
        width: 512,
        height: 512,
      },
    },
    {
      title: "Nutrition",
      icon: {
        src: "/assets/what-we-do/rice.png",
        alt: "Nutrition icon",
        width: 512,
        height: 512,
      },
    },
  ],
} as const;

export const whatWeDoChildProtection = {
  title: ["Child Protection", "and Resilience"],
  text: "We want all children to feel safe in their communities, to feel protected by known and functioning services, and be able to respond to challenges they will face in life.",
  background: {
    src: "/assets/what-we-do/bg.png",
    alt: "Children in a ChildFund Cambodia community",
  },
} as const;

export const whatWeDoChildProtectionPrograms = [
  {
    label:
      "Supporting national and regional child forums and ensuring children voice on matters that are important to them",
    variant: "green",
    wide: true,
  },
  {
    label: "Educating communities about children's rights",
    variant: "cream",
  },
  {
    label: "Establishing child protection and child groups",
    variant: "green",
  },
  {
    label: "Building resilience",
    variant: "cream",
  },
  {
    label: "National-level engagement",
    variant: "green",
  },
  {
    label: "Regional integration",
    variant: "cream",
  },
] as const;

export const whatWeDoSocialEmotional = {
  title: ["Social & Emotional", "Learning"],
  text: "We aim to make sure children from all background could participate in the decisions that will affect their life and future.",
  image: {
    src: "/assets/what-we-do/04.png",
    alt: "Child participating in a learning activity",
    width: 1050,
    height: 650,
  },
  programs: [
    "Safe Migration",
    "Children with Disabilities",
    "Community Voices / Participation",
  ],
} as const;

export const mediaPressReleaseHero = {
  title: {
    first: "MEDIA",
    second: "PRESS",
    highlight: "RELEASE",
  },
} as const;

export const mediaPressReleaseVideos = [
  {
    title:
      "ChildFund Cambodia support rural communities during the Covid-19 outbreak",
    href: "https://youtu.be/9dHpoQmXQsg",
    description:
      "Covid-19 put people around the world at high risk, while in Cambodia rural communities especially children did not well prepared for the outbreak, making them very vulnerable. ChildFund Cambodia works closely with local government to make sure children stay safe and educated in a safe environment and their families are able to survive during such critical time.",
    image: {
      src: "/assets/media-press-release/vids/01.jpg",
      alt: "ChildFund Cambodia support rural communities during Covid-19",
      width: 570,
      height: 340,
    },
  },
  {
    title:
      "Training on Disability Inclusive in Samlout district, Battambang Province",
    href: "https://www.youtube.com/watch?v=MXgoflGaX1k",
    description:
      "ChildFund Cambodia with support from Barnfonden (Sweden) help to improve knowledge on Disability Inclusion to teachers, communities, local authorities to make sure that children with disability was in their priority job.",
    image: {
      src: "/assets/media-press-release/vids/02.jpg",
      alt: "Training on Disability Inclusive in Samlout district",
      width: 570,
      height: 340,
    },
  },
  {
    title: "How is ChildFund helping Cambodian children affected by floods?",
    href: "https://www.youtube.com/watch?v=nyWRyTmvchg&list=PL_taAHeAFGjTbbBwS5x0JDoeyFhmXPbLq&index=14",
    description:
      "ChildFund is helping families affected by flooding in Cambodia. Emergency packs include rice, water containers, soap, food and living supplies, while Child-Friendly Spaces help children stay safe and continue learning.",
    image: {
      src: "/assets/media-press-release/vids/03.png",
      alt: "Families crossing flood water by boat",
      width: 677,
      height: 340,
    },
  },
  {
    title: "Living without light in rural Cambodia",
    href: "https://www.youtube.com/watch?v=eYY3rfFNL0A&list=PL_taAHeAFGjTbbBwS5x0JDoeyFhmXPbLq",
    description:
      "Most villages in the Cambodian countryside are not connected to electricity, leaving children unable to complete homework at night. This story follows children living in rural Chhloung district in Kratie province.",
    image: {
      src: "/assets/media-press-release/vids/04.png",
      alt: "Child studying by lamp light",
      width: 669,
      height: 340,
    },
  },
  {
    title: "Youth livelihoods in Cambodia",
    href: "https://www.youtube.com/watch?v=sZbOhUMKCpM&list=PL_taAHeAFGjTbbBwS5x0JDoeyFhmXPbLq&index=6",
    description:
      "With one in three Cambodians below the age of 24, opportunities for young people must be improved. ChildFund Cambodia is helping youth in Svay Rieng province gain skills through youth groups and vocational training.",
    image: {
      src: "/assets/media-press-release/vids/05.png",
      alt: "Youth livelihoods in Cambodia video thumbnail",
      width: 667,
      height: 340,
    },
  },
  {
    title: "Wells make children well – World Water Day",
    href: "https://www.youtube.com/watch?v=7FRylTIX9fg&list=PL_taAHeAFGjTbbBwS5x0JDoeyFhmXPbLq&index=5",
    description:
      "This video takes you on a journey to a remote rural community in Cambodia, where children and parents share their stories of life before and after a new ChildFund project brought clean water to their villages.",
    image: {
      src: "/assets/media-press-release/vids/06.png",
      alt: "Children celebrating near a water pump",
      width: 669,
      height: 340,
    },
  },
] as const;

export const mediaPressReleasePublications = {
  title: "Publications",
  intro: "Annual Reports, Impact Assessment Reports and other documents",
  topics: [
    {
      slug: "annual-reports",
      title: "Annual Reports",
      image: {
        src: "/assets/media-press-release/publications/1-Annual-Reports-cover.jpg",
        alt: "Annual Reports publication cover",
        width: 275,
        height: 390,
      },
    },
    {
      slug: "impact-assessment",
      title: "Impact Assessment",
      image: {
        src: "/assets/media-press-release/publications/2-Impact-Ass-Report-Cover.jpg",
        alt: "Impact Assessment publication cover",
        width: 275,
        height: 390,
      },
    },
    {
      slug: "child-rights-analysis",
      title: "Child Rights Analysis",
      image: {
        src: "/assets/media-press-release/publications/3-CR-Situations-Analysis-Report.jpg",
        alt: "Child Rights Analysis publication cover",
        width: 275,
        height: 390,
      },
    },
    {
      slug: "inside-our-community",
      title: "Inside Our Community",
      image: {
        src: "/assets/media-press-release/publications/4-Inside-Our-Community.jpg",
        alt: "Inside Our Community publication cover",
        width: 275,
        height: 390,
      },
    },
    {
      slug: "spotlight-briefs",
      title: "Spotlight Briefs",
      image: {
        src: "/assets/media-press-release/publications/5-GPE-spotlight-report_Final_Eng_Page_01-275x390.jpg",
        alt: "Spotlight Briefs publication cover",
        width: 275,
        height: 390,
      },
    },
    {
      slug: "resource-materials",
      title: "Resource Materials",
      image: {
        src: "/assets/media-press-release/publications/6-main-cover-275x390.jpg",
        alt: "Resource Materials publication cover",
        width: 275,
        height: 390,
      },
    },
  ],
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

export const stories = [
  {
    slug: "learning-with-confidence",
    title: "Learning With Confidence",
    brief:
      "Children gain confidence through practical learning tools, supportive classrooms, and programs that help them stay curious.",
    image: {
      src: "/assets/homepage/stories/01.png",
      alt: "Children reading a learning booklet",
      width: 665,
      height: 435,
    },
    body: [
      "Across Cambodia, children learn best when they have supportive adults, useful tools, and safe spaces where curiosity is encouraged.",
      "This story highlights how local programs can help children build confidence, strengthen foundational skills, and keep learning connected to daily life.",
    ],
  },
  {
    slug: "science-opens-doors",
    title: "Science Opens Doors",
    brief:
      "Hands-on activities help young people explore new skills, ask better questions, and imagine new possibilities.",
    image: {
      src: "/assets/homepage/stories/02.png",
      alt: "Children using a microscope in class",
      width: 665,
      height: 435,
    },
    body: [
      "Science learning gives children a chance to experiment, observe, and discover the world around them in practical ways.",
      "With access to learning materials and encouragement, young people can see themselves as problem solvers and future leaders.",
    ],
  },
  {
    slug: "safe-schools-stronger-futures",
    title: "Safe Schools, Stronger Futures",
    brief:
      "Child-friendly schools create reliable places for children to learn, connect, and grow with their peers.",
    image: {
      src: "/assets/homepage/stories/03.png",
      alt: "Students standing outside a school building",
      width: 665,
      height: 435,
    },
    body: [
      "Schools are more than buildings. They are community anchors where children can learn, play, and feel part of something stable.",
      "When communities invest in safe and inclusive learning environments, children have a stronger foundation for the future.",
    ],
  },
  {
    slug: "health-and-protection",
    title: "Health And Protection",
    brief:
      "Programs that support wellbeing help children stay safe, informed, and prepared for everyday challenges.",
    image: {
      src: "/assets/homepage/stories/04.png",
      alt: "Child wearing a protective face mask",
      width: 665,
      height: 435,
    },
    body: [
      "Children need reliable information and supportive systems to stay safe in changing environments.",
      "Health and protection work helps families and communities respond to risks while keeping children at the center.",
    ],
  },
  {
    slug: "community-joy",
    title: "Community Joy",
    brief:
      "Children thrive when families, schools, and local partners work together around shared hopes.",
    image: {
      src: "/assets/homepage/stories/05.png",
      alt: "Group of smiling children outside a school",
      width: 665,
      height: 435,
    },
    body: [
      "Lasting change grows from relationships between children, families, schools, partners, and local leaders.",
      "This story celebrates the joy and energy that appear when communities create space for every child to participate.",
    ],
  },
] as const;

export const supporters = {
  title: "Our Supporters",
  intro: "We’re a member of the ChildFund Alliance, a global network of",
  background: {
    src: "/assets/homepage/supporter/bg.png",
    alt: "ChildFund supporter background",
  },
  stats: [
    {
      value: "11",
      label: "organizations",
      tabLabel: "11 organizations",
    },
    {
      value: "30M+",
      label: "children",
      tabLabel: "more than 30 million children",
    },
    {
      value: "70+",
      label: "countries",
      tabLabel: "over 70 countries",
    },
  ],
  logos: [
    {
      src: "/assets/homepage/supporter/logos/australian_aid.png",
      alt: "Australian Aid",
    },
    {
      src: "/assets/homepage/supporter/logos/barnfonden.png",
      alt: "Barnfonden",
    },
    {
      src: "/assets/homepage/supporter/logos/childfund_int.png",
      alt: "ChildFund International",
    },
    {
      src: "/assets/homepage/supporter/logos/childfund_kor.png",
      alt: "ChildFund Korea",
    },
    {
      src: "/assets/homepage/supporter/logos/educo.png",
      alt: "Educo",
    },
    {
      src: "/assets/homepage/supporter/logos/koica.png",
      alt: "KOICA",
    },
    {
      src: "/assets/homepage/supporter/logos/unenfant_parlamain.png",
      alt: "Un Enfant par la Main",
    },
  ],
} as const;

export const contact = {
  message:
    "ChildFund has zero tolerance to all forms of abuse and violence including fraud, corruption and any misconduct by staff and partners. If you have feedback about our program activities or partners, please contact us on:",
  channels: [
    {
      label: "feedback@childfund.com.kh",
      href: "mailto:feedback@childfund.com.kh",
      type: "email",
    },
    {
      label: "090 660 007",
      href: "tel:090660007",
      type: "phone",
    },
  ],
  graphic: {
    src: "/assets/homepage/contact/graphic-2.png",
    alt: "",
    width: 4096,
    height: 1366,
  },
} as const;
