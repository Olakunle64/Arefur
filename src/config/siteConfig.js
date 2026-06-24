/**
 * Digital Resume Template — Site Configuration
 * Personalized for: Arefur Rahman
 *
 * Client files (deployed via public/ — see GitHub Pages setup):
 *   public/client/resume.pdf
 *   public/client/avatar.jpg (optional — initials shown until added)
 *
 * Deploy: update package.json "homepage" if repo name differs, then npm run deploy
 */

import heroNeutral from "../Assets/hero-neutral.svg";
import { assetUrl } from "../utils/publicUrl";

const siteConfig = {
  theme: {
    primary: "#6366f1",
    primaryLight: "#a5b4fc",
    primaryDark: "#4338ca",
    accent: "#f59e0b",
    backgroundStart: "#0f0a1a",
    backgroundEnd: "#1a1028",
    surface: "rgba(255, 255, 255, 0.04)",
    surfaceBorder: "rgba(99, 102, 241, 0.28)",
    textMuted: "#94a3b8",
    particleColor: "#6366f1",
    gradientText: "linear-gradient(135deg, #a5b4fc 0%, #6366f1 50%, #f59e0b 100%)",
  },

  branding: {
    showLogo: false,
    logo: null,
    siteName: "Arefur Rahman",
    siteUrl: "https://olakunle64.github.io/Arefur",
    pageTitle: "Arefur Rahman | Digital Resume",
    metaDescription:
      "Psychology student at UC Davis — community volunteer, Unitrans bus driver, and trilingual communicator with CPA certification.",
    ogImage: "",
  },

  personal: {
    greeting: "Hi There!",
    wave: "👋🏻",
    name: "AREFUR RAHMAN",
    shortName: "Arefur Rahman",
    nickname: "Arefur",
    title: "Psychology Student — University of California, Davis",
    location: "North Hollywood, California, USA",
    avatar: null,
    heroImage: null,
    aboutImage: null,
    email: "aref.rahman@hotmail.com",
    phone: "(818) 445-8639",
    tagline:
      "Dedicated student and community volunteer committed to service, communication, and growth.",
  },

  typewriter: {
    strings: [
      "Psychology Student",
      "Unitrans Bus Driver",
      "Community Volunteer",
      "Trilingual Communicator",
      "CPA Certified",
    ],
    autoStart: true,
    loop: true,
    deleteSpeed: 50,
  },

  navigation: [
    { to: "/", label: "Home", icon: "home" },
    { to: "/about", label: "About", icon: "about" },
    { to: "/project", label: "Experience", icon: "portfolio" },
    { to: "/resume", label: "Resume", icon: "resume" },
  ],

  externalLink: {
    enabled: false,
    url: "",
    label: "Blog",
    icon: "blog",
  },

  images: {
    heroDisplay: "illustration",
    heroIllustration: heroNeutral,
    aboutDisplay: "photo",
    gradientBackgroundOnly: true,
  },

  heroCtas: [
    { label: "View Resume", to: "/resume", variant: "primary" },
    { label: "My Experience", to: "/project", variant: "outline" },
  ],

  intro: {
    heading: "LET ME INTRODUCE MYSELF",
    paragraphs: [
      "I am a Psychology student at the University of California, Davis, expected to graduate in June 2026.",
      "Alongside my studies, I serve the Davis community as a Unitrans bus driver and as a volunteer at the Islamic Centre of Davis — organizing events, preparing food, and helping maintain the mosque.",
      "I am trilingual in English, Bengali, and Arabic, and I bring strong communication skills, a personable attitude, and flexible availability to every role I take on.",
      "Whether on campus, behind the wheel, or volunteering in the community, I am motivated by reliability, attentiveness, and a commitment to helping others.",
    ],
    socialHeading: "FIND ME ON",
    socialSubtext: "Feel free to reach out — I'd love to hear from you.",
  },

  about: {
    heading: "Know Who I'M",
    summary:
      "Hi Everyone, I am Arefur Rahman from North Hollywood, California. I am a Psychology student at UC Davis with hands-on experience in community service, campus transportation, and volunteer leadership — and I am CPA certified.",
    hobbiesHeading: "Apart from work, some other activities that I love to do!",
    hobbies: [
      "Swimming",
      "Debate",
      "Community Service",
      "Event Organizing",
    ],
    quote:
      "Being attentive, responsive, and available for others is how I show up every day.",
    quoteAuthor: "Arefur",
    currentRole: "Psychology Student — UC Davis",
    education:
      "B.A. Psychology, UC Davis (Expected June 2026) · High School Diploma, Panorama High School (2021)",
  },

  skills: {
    enabled: true,
    title: "Core Competencies",
    items: [
      { name: "Written Communication" },
      { name: "Active Listening" },
      { name: "English (Fluent)" },
      { name: "Bengali (Moderate)" },
      { name: "Arabic (Basic)" },
      { name: "Microsoft Word" },
      { name: "Internet Research" },
      { name: "Event Organization" },
      { name: "Food Preparation" },
      { name: "Community Outreach" },
      { name: "Flexible Scheduling" },
      { name: "Customer Service" },
      { name: "CPA Certified" },
    ],
    display: "pills",
  },

  tools: {
    enabled: true,
    title: "Tools & Software",
    items: [
      { name: "Microsoft Word", icon: "SiMicrosoftoffice" },
      { name: "Google Workspace", icon: "SiGoogle" },
    ],
  },

  portfolio: {
    enabled: true,
    route: "/project",
    navLabel: "Experience",
    title: "Professional Experience",
    subtitle:
      "Work, volunteer, and academic experience across campus, community, and athletics.",
    items: [
      {
        title: "Bus Driver — Unitrans",
        description:
          "Operates campus transit routes for UC Davis students, faculty, and visitors. Maintains a safe, reliable, and courteous riding experience while managing flexible shift schedules.",
        links: [],
      },
      {
        title: "Volunteer — Islamic Centre of Davis",
        description:
          "Organizes community events, assists with food preparation, and supports mosque maintenance. Helps create welcoming spaces for congregants and event participants.",
        links: [],
      },
      {
        title: "Volunteer — Imam Bukhari Masjid",
        description:
          "Supported a community food drive serving local families. Coordinated distribution efforts and contributed to outreach that strengthened neighborhood connections.",
        links: [],
      },
      {
        title: "Swimmer — Panorama High School Swim Team",
        description:
          "Competed as a member of the varsity swim team, building discipline, teamwork, and consistency through regular training and meets.",
        links: [],
      },
      {
        title: "Debate Club — Panorama High School",
        description:
          "Participated in structured debate activities that strengthened research, argumentation, and public speaking skills.",
        links: [],
      },
    ],
  },

  resume: {
    enabled: true,
    pdf: assetUrl("/client/resume.pdf"),
    downloadLabel: "Download Resume",
    pageTitle: "Resume",
  },

  social: [
    {
      platform: "email",
      url: "aref.rahman@hotmail.com",
    },
  ],

  footer: {
    copyrightName: "AR",
    showSocial: true,
  },

  features: {
    particles: true,
    typewriter: true,
    tiltAvatar: false,
    githubCalendar: false,
    githubUsername: "",
    showPreloader: true,
  },
};

export default siteConfig;
