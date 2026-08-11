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
      documents: [
        {
          title: "Annual Reports 2023-2024",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/1-Annual-Reports-cover.jpg",
            alt: "Annual Reports 2023-2024 cover",
            width: 275,
            height: 390,
          },
        },
        {
          title: "Annual Reports 2022-2023",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/1-Annual-Reports-cover.jpg",
            alt: "Annual Reports 2022-2023 cover",
            width: 275,
            height: 390,
          },
        },
        {
          title: "Annual Reports 2021-2022",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/1-Annual-Reports-cover.jpg",
            alt: "Annual Reports 2021-2022 cover",
            width: 275,
            height: 390,
          },
        },
        {
          title: "Annual Reports 2020-2021",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/1-Annual-Reports-cover.jpg",
            alt: "Annual Reports 2020-2021 cover",
            width: 275,
            height: 390,
          },
        },
      ],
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
      documents: [
        {
          title: "Impact Assessment Reports",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/2-Impact-Ass-Report-Cover.jpg",
            alt: "Impact Assessment Reports cover",
            width: 275,
            height: 390,
          },
        },
      ],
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
      documents: [
        {
          title: "Child Rights Analysis",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/3-CR-Situations-Analysis-Report.jpg",
            alt: "Child Rights Analysis cover",
            width: 275,
            height: 390,
          },
        },
      ],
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
      documents: [
        {
          title: "Inside Our Community",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/4-Inside-Our-Community.jpg",
            alt: "Inside Our Community cover",
            width: 275,
            height: 390,
          },
        },
      ],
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
      documents: [
        {
          title: "Spotlight Briefs",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/5-GPE-spotlight-report_Final_Eng_Page_01-275x390.jpg",
            alt: "Spotlight Briefs cover",
            width: 275,
            height: 390,
          },
        },
      ],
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
      documents: [
        {
          title: "Resource Materials",
          href: "#",
          image: {
            src: "/assets/media-press-release/publications/6-main-cover-275x390.jpg",
            alt: "Resource Materials cover",
            width: 275,
            height: 390,
          },
        },
      ],
    },
  ],
} as const;

export const mediaPressReleaseMediaReleases = {
  title: "Media Releases",
  intro: "Public announcements from ChildFund Cambodia",
  items: [
    {
      title: "ChildFund and KOICA Joining Forces (KHM)",
      href: "#",
      image: {
        src: "/assets/media-press-release/media-release/Group 5.png",
        alt: "ChildFund and KOICA media release document",
        width: 278,
        height: 344,
      },
    },
    {
      title: "ChildFund and EDUCO Joining Forces (KHM)",
      href: "#",
      image: {
        src: "/assets/media-press-release/media-release/Group 3.png",
        alt: "ChildFund and EDUCO media release document",
        width: 278,
        height: 344,
      },
    },
    {
      title: "New Office Opening in Battambang (KHM)",
      href: "#",
      image: {
        src: "/assets/media-press-release/media-release/Group 4.png",
        alt: "New Office Opening in Battambang media release document",
        width: 280,
        height: 345,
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
    title: "How ChildFund is using technology to improve rural education",
    brief:
      "A multi-year education project to improve school environments and strengthen teaching skills is helping children learn with confidence.",
    date: "04 September 2021",
    source: "Pisay Khum",
    image: {
      src: "/assets/stories/hero.png",
      alt: "Children using a tablet in class",
      width: 635,
      height: 606,
    },
    body: [
      "Across Cambodia, children learn best when they have supportive adults, useful tools, and safe spaces where curiosity is encouraged.",
      "This story highlights how local programs can help children build confidence, strengthen foundational skills, and keep learning connected to daily life.",
    ],
  },
  {
    slug: "science-opens-doors",
    title: "New Generation School for rural pupils",
    brief:
      "ChildFund worked in a remote community in Svay Rieng to build a New Generation School, a first step toward stronger rural learning.",
    date: "02 September 2021",
    source: "Pisay Khum",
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
    slug: "samoeun-is-striving-for-equality-in-education",
    title: "Samoeun is striving for equality in education",
    brief:
      "In Cambodia, many girls and young women are restricted from pursuing higher education because of social gender norms.",
    date: "07 March 2022",
    source: "",
    image: {
      src: "/assets/homepage/stories/05.png",
      alt: "Samoeun and preschool students in front of a school building",
      width: 665,
      height: 435,
    },
    body: [
      "Samoeun is a 28-year-old woman working tirelessly to encourage young women to chase higher education and achieve their dreams.",
      "Her work with preschool teachers and parents is helping more children access early education in rural Cambodia.",
    ],
    detail: {
      heroCaption:
        "Samoeun and her preschool students in front of the new built preschool supported by ChildFund.",
      intro: [
        "In Cambodia, many girls and young women are restricted from pursuing higher education because of social gender norms. Parents are often concerned that if their daughters lived away from home to study, they would be distracted or face abuse from men.",
        "Samoeun is a 28-year-old woman working tirelessly to change this social norm and is encouraging young women to chase higher education and achieve their dreams.",
        "Samoeun comes from a rural community in the Kratie Province and is part of the Mil ethnic group, a minority in the region. As a child, she dreamt of being a teacher, so she enrolled herself at a secondary school 80km from her home. Samoeun lived with her older sister while attending the school. But when their mother became ill, Samoeun was forced to return home only having completed the ninth grade.",
      ],
      blocks: [
        {
          type: "image",
          image: {
            src: "/assets/homepage/stories/05.png",
            alt: "Samoeun standing with preschool students",
            width: 665,
            height: 435,
          },
          caption:
            "Samoeun continues to encourage girls and young women to pursue education.",
        },
        {
          type: "paragraphs",
          paragraphs: [
            "She was devastated to have to put her dreams of becoming a teacher on hold. She went to work selling fried bananas and had plans to move to the city and find a job as a garment worker to support her family.",
          ],
        },
        {
          type: "quote",
          align: "left",
          text: "If I couldn’t achieve my own study goals, I wanted my youngest sister to be able to study at a higher level than I could, so I needed to make money to support her.",
        },
        {
          type: "paragraphs",
          paragraphs: [
            "Before she moved to the city, she saw an advertisement for ChildFund Cambodia’s program training preschool teachers in her neighbourhood. Naturally, she leapt at the opportunity. “I was then chosen through a series of steps. I was so glad to be able to teach and earn money. I could make a living and care for my mother in my hometown.”",
            "ChildFund supported Samoeun and 20 other volunteers with the necessary training so that they could become government-recognised teachers. Through this process she became a mentor to other teachers in her community. She also advocates to her peers in the Mil ethnic group to send their daughters to school and support them in achieving a higher level of education – this starts with preschool.",
            "“Previously, people did not appreciate preschool. With the help of ChildFund, we ran several campaigns to educate parents about the value of preschool for their children,” said Samoeun.",
            "ChildFund also built a new preschool in her community. Between this and the education sessions, more parents are sending their children to preschool.",
          ],
        },
        {
          type: "image",
          image: {
            src: "/assets/what-we-do/02.png",
            alt: "A mother feeding children at home",
            width: 1050,
            height: 650,
          },
          caption: "Sreypov, 31 & Channa, 5",
        },
        {
          type: "quote",
          align: "right",
          text: "I am delighted to see my children learn and grow while attending preschool, and it means I can do other duties while my children are in school. I am happy to see the new pre-school building and so is my daughter.",
          attribution: "Sreypov, one mother in the community",
        },
        {
          type: "image",
          image: {
            src: "/assets/what-we-do/04.png",
            alt: "A young student participating in a learning activity",
            width: 1050,
            height: 650,
          },
          caption: "Yuri, 3 years old",
        },
        {
          type: "quote",
          align: "left",
          text: "I feel like I’m having a lot of fun and learning new things from my cute instructor.",
          attribution: "Yuri, a 5-year-old girl engaged in her class",
        },
        {
          type: "paragraphs",
          paragraphs: [
            "Samoeun’s years of effort has meant that there has been progress. More girls in her town have gone on to study at a higher level in other provinces.",
            "“You cannot underestimate your children, you have let them to fly like a bird,” said Samoeun when asked why community members should allow their daughters to study away from home.",
            "Samoeun smiles talking about what she has accomplished. “I never imagined I’d be able to achieve what I have.”",
          ],
        },
        {
          type: "image",
          image: {
            src: "/assets/homepage/stories/03.png",
            alt: "Students taking part in a classroom learning activity",
            width: 665,
            height: 435,
          },
          caption:
            "ChildFund is working with local organisations to train preschool teachers and build the necessary facilities so children can access preschool education in rural parts of Cambodia.",
        },
      ],
    },
  },
  {
    slug: "health-and-protection",
    title: "Thanks to Korean sponsors for sharing the beautiful face masks",
    brief:
      "More than 50 face masks were shared by Korean sponsors to their sponsored child during the pandemic.",
    date: "22 February 2021",
    source: "ChildFund Cambodia",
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
    title: "A loud and clear community voice for development",
    brief:
      "Poor governance and the limited resources of local authorities to plan, implement, and manage projects can affect children.",
    date: "25 January 2021",
    source: "Pisay Khum",
    image: {
      src: "/assets/homepage/stories/03.png",
      alt: "Students outside a school building",
      width: 665,
      height: 435,
    },
    body: [
      "Lasting change grows from relationships between children, families, schools, partners, and local leaders.",
      "This story celebrates the joy and energy that appear when communities create space for every child to participate.",
    ],
  },
  {
    slug: "protecting-children-from-covid-19",
    title: "Protecting children from COVID-19 and the crisis' impact",
    brief:
      "The COVID-19 pandemic has had severe consequences on many working poor families in Cambodia, increasing pressure on children.",
    date: "25 January 2021",
    source: "ChildFund Cambodia",
    image: {
      src: "/assets/homepage/stories/04.png",
      alt: "Child wearing a face mask outdoors",
      width: 665,
      height: 435,
    },
    body: [
      "When families face crisis, children need reliable information, supportive adults, and systems that keep them protected.",
      "ChildFund Cambodia works with communities and partners to help children stay safe and connected during difficult periods.",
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

export const contactPage = {
  metadata: {
    title: "Contact Us | ChildFund Cambodia",
    description: "Get in touch with ChildFund Cambodia.",
  },
  hero: {
    title: ["Contact", "Us"],
  },
  getInTouch: {
    title: "Get In Touch",
    intro: "Send us a message and we'll get back to you shortly.",
    details: [
      {
        label: "Call Us",
        value: "+855 (0) 23 997 113",
        href: "tel:+85523997113",
        type: "phone",
      },
      {
        label: "Email",
        value: "info@childfund.org.kh",
        href: "mailto:info@childfund.org.kh",
        type: "email",
      },
      {
        label: "Location",
        value: "#30, Street 228, Sangkat Chaktomuk, Khan Daun Penh, Cambodia",
        href: "https://www.google.com/maps/search/?api=1&query=ChildFund%20Cambodia%20Phnom%20Penh",
        type: "location",
      },
      {
        label: "Working Hours",
        value: "Monday - Friday 7:30AM - 12:00AM, 1:30PM - 17:00PM",
        href: "#contact-form",
        type: "hours",
      },
    ],
    socials: [
      { label: "YouTube", href: "https://www.youtube.com/", type: "youtube" },
      {
        label: "Facebook",
        href: "https://www.facebook.com/",
        type: "facebook",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        type: "linkedin",
      },
    ],
  },
  form: {
    id: "contact-form",
    action: "mailto:info@childfund.org.kh",
    fields: [
      { label: "First Name", id: "first-name", type: "text" },
      { label: "Last Name", id: "last-name", type: "text" },
      { label: "Email", id: "email", type: "email" },
      { label: "Phone Number", id: "phone", type: "tel" },
    ],
    address: { label: "Address", id: "address", type: "text" },
    message: { label: "Message", id: "message" },
    submitLabel: "Submit",
  },
  map: {
    src: "https://www.google.com/maps?q=ChildFund%20Cambodia%20Phnom%20Penh&output=embed",
    title: "ChildFund Cambodia location map",
  },
  faqs: {
    title: ["Frequently", "Asked Questions"],
    intro:
      "If you need help, we have a list of frequently asked questions and answers. We are still happy to answer queries beyond these.",
    items: [
      {
        question: "Who is ChildFund Cambodia?",
        answer:
          "ChildFund Cambodia is the representative office of ChildFund Australia. ChildFund began working in Cambodia in 2007, and works in partnership with children, their communities and local institutions to create lasting change, respond to humanitarian emergencies and promote children's rights.",
      },
      {
        question: "Who is ChildFund Australia?",
        answer:
          "ChildFund Australia is an independent international development organisation and a member of the ChildFund Alliance.",
      },
      {
        question: "Who is ChildFund Alliance?",
        answer:
          "ChildFund Alliance is a global network of child-focused development organisations working to help children and young people realise their rights.",
      },
      {
        question: "How ChildFund work?",
        answer:
          "ChildFund works with local partners, communities and government institutions to strengthen systems that help children stay safe, educated and supported.",
      },
    ],
  },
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

export const opportunityPage = {
  metadata: {
    title: "Career Opportunity | ChildFund Cambodia",
    description:
      "Explore current career opportunities with ChildFund Cambodia.",
  },
  hero: {
    title: {
      first: "Career/",
      highlight: "Opportunity",
    },
    image: {
      src: "/assets/opportunities/image.png",
      alt: "Children wearing ChildFund face masks",
      width: 665,
      height: 435,
    },
  },
  intro: {
    title: "Join Our Team!",
    text: "Thanks for checking out our job openings. See something that interests you? Apply here.",
  },
  jobs: [
    {
      slug: "baseline-survey-egma-easy-to-learn-phase-iii",
      title:
        "Baseline Survey on Early Grade Mathematics (EGMA) of Easy To Learn Phase III project",
      location: "Kratie",
      position: "Progress Consultant",
      deadline: "11 June 2026",
      description: [
        "The consultant responsibilities will be to develop and propose the baseline study for a math assessment schedule and plan, in consulting with the ChildFund Cambodia field team and the KAFDOC team responsible for project KH05-EYH in Chhloung district, Kratie province.",
        "Review relevant secondary data and coordinate with ChildFund Cambodia and local partners to prepare, test, and finalize data collection tools in line with project needs.",
        "Conduct the baseline data collection, analysis, and reporting process while ensuring child safeguarding, privacy, and ethical standards are followed throughout the assignment.",
      ],
      scope: [
        "Review project documents and finalize the baseline survey methodology.",
        "Coordinate with ChildFund Cambodia, KAFDOC, schools, and relevant local authorities.",
        "Train enumerators and supervise data collection in target communities.",
        "Analyze survey data and prepare a final baseline report with recommendations.",
      ],
      criteria: [
        "Advanced knowledge in primary education, mathematics assessment, or education research.",
        "Experience designing EGMA or similar learning assessment tools.",
        "Strong analytical, facilitation, and report-writing skills.",
        "Experience working with NGOs, local partners, and government stakeholders in Cambodia.",
      ],
      applyLabel: "Apply for this job",
    },
  ],
  application: {
    sidebarCta: "View Job Description",
    sections: [
      {
        title: "Applicant Details",
        fields: [
          {
            label: "First Name",
            id: "first-name",
            type: "text",
            width: "half",
          },
          { label: "Last Name", id: "last-name", type: "text", width: "half" },
          { label: "Email", id: "email", type: "email", width: "full" },
          { label: "Phone", id: "phone", type: "tel", width: "half" },
          { label: "Address", id: "address", type: "text", width: "full" },
          { label: "City", id: "city", type: "text", width: "half" },
          { label: "Province", id: "province", type: "text", width: "half" },
          { label: "Country", id: "country", type: "text", width: "half" },
        ],
      },
      {
        title: "Resume",
        fields: [
          { label: "Choose File", id: "resume", type: "file", width: "half" },
          {
            label: "Date Available",
            id: "date-available",
            type: "date",
            width: "half",
          },
          {
            label: "Desired Pay",
            id: "desired-pay",
            type: "text",
            width: "half",
          },
        ],
      },
      {
        title: "Links",
        fields: [
          {
            label: "Website, Blog or Portfolio",
            id: "portfolio",
            type: "url",
            width: "full",
          },
          { label: "LinkedIn URL", id: "linkedin", type: "url", width: "full" },
        ],
      },
    ],
    submitLabel: "Submit Application",
  },
} as const;
