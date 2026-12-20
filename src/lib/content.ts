export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Challenges", href: "#experience" },
  { label: "Timeline", href: "#journey" },
  { label: "Rewards", href: "#rewards" },
  { label: "FAQs", href: "#faq" },
] as const;

/** Official Unstop registration URL. */
export const registrationUrl =
  "https://unstop.com/p/nirmaan-27-mukesh-patel-school-of-technology-management-and-engineering-nmims-mumbai-1844726?lb=L6XnlXkV&utm_medium=Share&utm_source=adityran9600&utm_campaign=Online_coding_challenge";

/** Official WhatsApp updates group invite URL. */
export const whatsappUrl = "https://chat.whatsapp.com/JUhBayMIVYO00mb2YuXuA7";

/** Configurable registration deadline in ISO-8601 IST (+05:30). */
export const REGISTRATION_DEADLINE_ISO = "2027-01-21T23:59:00+05:30";

/** Verified, concise announcements for the subtle top ticker. */
export const announcements = [
  "Registrations open on Unstop · Deadline: 21 January 2027 (11:59 PM IST)",
  "Problem Statements coming soon — stay tuned",
  "Online Qualifier: 1 – 23 January 2027 · Results: 24 January 2027",
  "On-Campus Grand Finale: 30 January 2027 · MPSTME, NMIMS Mumbai",
  "Teams of 1–3 members · Solo participation allowed",
] as const;

export const brand = { organiser: "SPARC", initiative: "SheBuilds" } as const;

export const hero = {
  title: "निर्माण",
  year: "’27",
  tagline: "BUILD BEYOND BOUNDARIES",
  subtitle: "National-Level AI & Workflow Automation Hackathon",
  description:
    "Hosted by SPARC at MPSTME, NMIMS Mumbai, in association with SheBuilds — bringing India’s sharpest builders together to automate, innovate and create.",
  // TODO: replace with confirmed dates
  dates: { label: "Registration Deadline", value: "21st JAN 2027", venue: "MPSTME, NMIMS Mumbai" },
} as const;

export const about = {
  eyebrow: "About",
  statement: {
    words: ["Every", "breakthrough", "begins", "as", "an", "idea.", "We", "turn", "ideas", "into", "meaningful", "innovation."],
    /** indexes of words rendered with the gold gradient */
    highlight: [5, 11],
  },
  intro: {
    lead: "A national-level AI & Workflow Automation Hackathon",
    credits: [
      { label: "Presented by", value: "SPARC", note: "Smart Process Automation & Research Club" },
      { label: "Hosted at", value: "MPSTME, NMIMS Mumbai", note: "" },
      { label: "In collaboration with", value: "SheBuilds", note: "" },
    ],
  },
  story: {
    heading: "Why it exists",
    paragraphs: [
      "Real-world problems rarely wait for the perfect solution. They need people willing to experiment, test and build.",
      "निर्माण ’27 brings students together to solve real problems and build intelligent solutions with AI and workflow automation.",
    ],
    spirit: ["Creativity", "Collaboration", "Experimentation", "Practical problem-solving"],
  },
  pillars: [
    { title: "Imagine", text: "Spot a real problem. Picture a smarter way to solve it." },
    { title: "Build", text: "Prototype together with AI and workflow automation." },
    { title: "Transform", text: "Turn a working idea into something meaningful." },
  ],
} as const;

export const experience = {
  eyebrow: "What Awaits You",
  title: "The Innovation Orbit",
  subtitle: "Five interconnected pillars shaping your journey at निर्माण ’27.",
  items: [
    {
      key: "challenges",
      num: "01",
      tag: "Imagine",
      title: "Real-World Challenges",
      text: "Work on meaningful problem statements using AI and workflow automation.",
    },
    {
      key: "building",
      num: "02",
      tag: "Build",
      title: "Hands-on Building",
      text: "Turn ideas into working solutions through experimentation and implementation.",
    },
    {
      key: "collaboration",
      num: "03",
      tag: "Collaborate",
      title: "Collaboration",
      text: "Work in teams, exchange ideas and learn from different perspectives.",
    },
    {
      key: "rewards",
      num: "04",
      tag: "Compete",
      title: "Recognition & Rewards",
      text: "Compete for cash prizes, in-kind rewards and internship opportunities.",
    },
    {
      key: "growth",
      num: "05",
      tag: "Grow",
      title: "Personal Growth",
      text: "Develop practical skills, gain experience and create something valuable for your portfolio.",
    },
  ],
} as const;

export const journey = {
  eyebrow: "Competition Journey",
  title: "From first submission to the grand finale",
  stages: [
    {
      num: "01",
      name: "Online Assessment",
      mode: "Online",
      dates: [
        { day: "01 JAN", year: "2027", time: "12:00 PM IST" },
        { day: "23 JAN", year: "2027", time: "11:59 PM IST" },
      ],
      lead: "Registered teams must:",
      points: [
        "Submit a presentation using the format shared by the organisers.",
        "Demonstrate their prototype through a video.",
        "Submissions will be evaluated by the organising and evaluation panel.",
      ],
    },
    {
      num: "02",
      name: "Grand Finale",
      mode: "Offline",
      dates: [{ day: "30 JAN", year: "2027", time: "08:00 AM – 06:00 PM IST" }],
      lead: "",
      points: ["Shortlisted teams present their solutions to the jury."],
      venue: "Mukesh Patel School of Technology Management & Engineering, Vile Parle, Mumbai – 400056",
      note: "In-person attendance and presentation are mandatory for shortlisted teams.",
    },
  ],
  shortlist: {
    date: "24 JANUARY 2027",
    text: "Shortlisted teams announced and notified by email and phone.",
  },
} as const;

export const rewards = {
  eyebrow: "Rewards & Prizes",
  title: "The NIRMAAN Awards",
  podium: [
    {
      place: 2,
      rank: "02",
      label: "Second Place",
      amount: "₹6,000",
      suffix: "worth",
      tier: "silver" as const,
    },
    {
      place: 1,
      rank: "01",
      label: "First Place",
      amount: "₹11,000",
      suffix: "worth",
      tier: "gold" as const,
    },
    {
      place: 3,
      rank: "03",
      label: "Third Place",
      amount: "₹3,000",
      suffix: "worth",
      tier: "bronze" as const,
    },
  ],
  winnerPerks: ["Certificate", "Cash prize", "Goodies from Unstop/Notion"],
  special: [
    {
      key: "girls" as const,
      badge: "SheBuilds",
      title: "Best All-Girls Team",
      text: "Special in-kind prize from SheBuilds. Awarded for the best project built by an all-girls team.",
    },
    {
      key: "industry" as const,
      badge: "incl. I-Foc",
      title: "Industry Connect",
      text: "Pre-Placement Interview opportunities. Businesses that find a team’s automation useful can directly reach out for interview or internship opportunities, including I-Foc.",
    },
    {
      key: "certificate" as const,
      badge: "Verified",
      title: "Participation Certificate",
      text: "Certificate of participation.",
    },
  ],
  grab: {
    eyebrow: "Opportunity Highlight",
    title: "Grab Pre-Placement Interviews",
    text: "Standout teams may be considered for Pre-Placement Interview opportunities with Grab. Awarded purely on merit — an opportunity, not a guaranteed offer.",
  },
} as const;

export type FaqItem = {
  id: string;
  q: string;
  paragraphs?: readonly string[];
  quote?: string;
  dates?: readonly { label: string; value: string }[];
  lead?: string;
  bullets?: readonly string[];
  checklist?: {
    mandatory: readonly string[];
    recommended: readonly string[];
  };
  linkText?: {
    before: string;
    label: string;
    after: string;
  };
};

export type FaqCategory = {
  id: "hackathon" | "teams" | "registration" | "rules" | "checklist";
  label: string;
  items: readonly FaqItem[];
};

export type PartnerLogo = {
  id: string;
  name: string;
  role: string;
  logo: string;
  width: number;
  height: number;
  /** Optional class tweak for optical balance (e.g. square mark vs wide wordmark). */
  imgClass?: string;
};

export const footerPartners: readonly PartnerLogo[] = [
  {
    id: "shebuilds",
    name: "SheBuilds",
    role: "Co-host",
    logo: "/partners/shebuilds.avif",
    width: 150,
    height: 100,
    imgClass: "h-7 sm:h-8 w-auto",
  },
  {
    id: "notion",
    name: "Notion",
    role: "Documentation Partner",
    logo: "/partners/notion.png",
    width: 512,
    height: 512,
    imgClass: "h-6 sm:h-7 w-auto",
  },
  {
    id: "i-foc",
    name: "I-Foc",
    role: "Talent Partner",
    logo: "/partners/i-foc.png",
    width: 300,
    height: 133,
    imgClass: "h-7 sm:h-8 w-auto",
  },
  {
    id: "dr-rashel",
    name: "Dr. Rashel",
    role: "Talent Partner",
    logo: "/partners/dr-rashel.png",
    width: 500,
    height: 160,
    imgClass: "h-5 sm:h-6 w-auto",
  },
  {
    id: "unstop",
    name: "Unstop",
    role: "Hosting Platform",
    logo: "/partners/unstop.svg",
    width: 2000,
    height: 796,
    imgClass: "h-5 sm:h-6 w-auto",
  },
];

export const partners = ["Partner One", "Partner Two", "Partner Three", "Partner Four", "Partner Five", "Partner Six"];

export const faqCategories: readonly FaqCategory[] = [
  {
    id: "hackathon",
    label: "The Hackathon",
    items: [
      {
        id: "hackathon-1",
        q: "What is NIRMAAN ’27?",
        paragraphs: [
          "NIRMAAN ’27 is the flagship hackathon of SPARC (Smart Process Automation & Research Club), MPSTME, NMIMS Mumbai, in collaboration with SheBuilds.",
          "It brings together developers, problem-solvers and builders to tackle real-world problems through AI and workflow automation.",
        ],
        quote:
          "Every problem statement centres on one idea: “Find a task worth automating, and build a solution that actually delivers.”",
      },
      {
        id: "hackathon-2",
        q: "What is the event format?",
        paragraphs: [
          "NIRMAAN ’27 consists of an online qualifier followed by an on-campus Grand Finale.",
        ],
      },
      {
        id: "hackathon-3",
        q: "What is the theme?",
        paragraphs: ["AI and Workflow Automation."],
      },
      {
        id: "hackathon-4",
        q: "What are the important dates?",
        dates: [
          { label: "Online Qualifier", value: "1 January 2027, 12:00 PM – 23 January 2027, 11:59 PM IST." },
          { label: "Shortlisted Team Announcement", value: "24 January 2027 (Tentative)." },
          { label: "On-Campus Grand Finale", value: "30 January 2027, 8:00 AM onwards." },
        ],
      },
      {
        id: "hackathon-5",
        q: "Where will the Grand Finale take place?",
        paragraphs: [
          "Mukesh Patel School of Technology Management & Engineering (MPSTME), NMIMS Mumbai, Vile Parle, Mumbai – 400056.",
        ],
      },
    ],
  },
  {
    id: "teams",
    label: "Participation & Teams",
    items: [
      {
        id: "teams-1",
        q: "Who can participate?",
        paragraphs: [
          "Undergraduate and postgraduate students are welcome. Participants from all skill levels can take part. There is no prior experience requirement.",
        ],
      },
      {
        id: "teams-2",
        q: "What is the team size?",
        paragraphs: ["Teams can have 1–3 members. Solo participation is allowed."],
      },
      {
        id: "teams-3",
        q: "Can students from different colleges form a team?",
        paragraphs: ["Yes. Cross-college teams are allowed."],
      },
      {
        id: "teams-4",
        q: "Can I participate in multiple teams?",
        paragraphs: ["No. Each participant can be part of only one team."],
      },
      {
        id: "teams-5",
        q: "Can I change my team after registration?",
        paragraphs: ["No. Teams cannot be changed once registered."],
      },
    ],
  },
  {
    id: "registration",
    label: "Registration",
    items: [
      {
        id: "registration-1",
        q: "How do I register?",
        linkText: {
          before: "Register through the ",
          label: "official NIRMAAN ’27 opportunity on Unstop",
          after: ".",
        },
      },
      {
        id: "registration-2",
        q: "What details should I provide?",
        paragraphs: ["Provide accurate registration details for every member of your team."],
      },
    ],
  },
  {
    id: "rules",
    label: "Rules & Submissions",
    items: [
      {
        id: "rules-1",
        q: "What should teams submit in Round 1?",
        paragraphs: [
          "Registered teams must submit a presentation using the format shared by the organisers and demonstrate their prototype through a video.",
        ],
      },
      {
        id: "rules-2",
        q: "How will submissions be evaluated?",
        paragraphs: ["Submissions will be assessed by the organising and evaluation panel."],
      },
      {
        id: "rules-3",
        q: "What can lead to disqualification?",
        lead: "Teams may be disqualified for:",
        bullets: [
          "Fake or misleading demonstrations.",
          "Missing submission deadlines.",
          "Plagiarism.",
          "Violating the event code of conduct.",
          "Failing to attend mandatory Grand Finale and judging sessions.",
        ],
      },
    ],
  },
  {
    id: "checklist",
    label: "Grand Finale Checklist",
    items: [
      {
        id: "checklist-1",
        q: "What should finalists bring?",
        checklist: {
          mandatory: ["Laptop and charger.", "Valid college ID.", "Valid government ID."],
          recommended: ["Lunch.", "Water bottle."],
        },
      },
      {
        id: "checklist-2",
        q: "Is attendance at the Grand Finale compulsory?",
        paragraphs: [
          "Yes. Shortlisted teams must attend and present their solutions in person at the on-campus Grand Finale.",
        ],
      },
    ],
  },
];

export const contact = {
  heading: "Still have questions?",
  subtext: "Reach out to our organising team.",
  emails: ["armaan.chopra73@nmims.in", "anvesh.agrawal81@nmims.in"],
  footerEmails: ["sparc.mpstme@outlook.com", "armaan.chopra73@nmims.in", "anvesh.agrawal81@nmims.in"],
  email: "armaan.chopra73@nmims.in",
  location: "MPSTME, Vile Parle, Mumbai – 400056",
} as const;

export const footerExploreLinks = [
  { label: "About", href: "#about" },
  { label: "What Awaits You", href: "#experience" },
  { label: "Competition Journey", href: "#journey" },
  { label: "Rewards & Prizes", href: "#rewards" },
  { label: "FAQs", href: "#faq" },
] as const;
