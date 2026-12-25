// Central content for the Eagle Pathway marketing site.

export const site = {
  name: "Eagle Pathway",
  tagline: "From the classroom to a global scholarship.",
  url: "https://www.eaglespathway.com",
  email: "info@eaglespathway.com",
  phone: "+251985705712",
  phoneDisplay: "+251 985 705 712 | +49 152 158 28900",
  phoneEth: "+251985705712",
  phoneEthDisplay: "+251 985 705 712",
  phoneIntl: "+4915215828900",
  phoneIntlDisplay: "+49 152 158 28900",
  location: "City Square Mall, 7th Floor, Office No. 702, Addis Ababa, Ethiopia",
  address: {
    building: "City Square Mall",
    floor: "7th Floor",
    office: "Office No. 702",
    city: "Addis Ababa",
    country: "Ethiopia",
    full: "City Square Mall, 7th Floor, Office No. 702, Addis Ababa, Ethiopia",
  },
  founded: 2019,
  telegram: {
    url: "https://t.me/Tegegnpathway",
    handle: "@Tegegnpathway",
    members: "20,000+",
  },
  tutoring: {
    telegram: "https://t.me/EagleTutorialsServices",
    handle: "@EagleTutorialsServices",
    phone1: "+251985705712",
    phone1Display: "+251 985 705 712",
  },
  socials: {
    facebook: "https://www.facebook.com/tegegnpathway",
    tiktok: "https://www.tiktok.com/@tegegnpathway",
    instagram: "https://www.instagram.com/tegegnpathway/",
    youtube: "https://www.youtube.com/@TegegnPathways",
    telegram: "https://t.me/Tegegnpathway",
  },
  app: {
    available: true,
    androidAvailable: true,
    iosAvailable: false,
    ios: "#",
    android: "https://play.google.com/store/apps/details?id=com.eaglepathway.app",
    portal: "https://web.eaglespathway.com",
  },
  portal: "https://web.eaglespathway.com",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Tutoring", href: "/tutoring" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Results", href: "/results" },
  { label: "Apply with Us", href: "https://forms.gle/NL2oB6mHHUscnZo9A", external: true },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "1000+", label: "Students guided", detail: "Since 2024" },
  { value: "$1M+", label: "Scholarships secured", detail: "Across 4 continents" },
  { value: "20k+", label: "Telegram community", detail: "Daily opportunity alerts" },
  { value: "94%", label: "On-time submissions", detail: "Tracked weekly" },
];

export const placements = [
  { name: "Erasmus Mundus", short: "Erasmus Mundus" },
  { name: "University of Oxford", short: "Oxford" },
  { name: "McGill University", short: "McGill" },
  { name: "University of British Columbia", short: "UBC" },
  { name: "University of Edinburgh", short: "Edinburgh" },
  { name: "EPFL", short: "EPFL" },
  { name: "TU Munich", short: "TU Munich" },
];

export const trustPoints = [
  { label: "Honest guidance", detail: "No false guarantees" },
  { label: "In-person & online", detail: "Addis Ababa & worldwide" },
  { label: "Free consultation", detail: "No obligation to start" },
];

export const features = [
  {
    title: "1-on-1 tutoring",
    description:
      "Personal tutors for SAT, IELTS and core subjects. Every plan is built around real diagnostics, not guesswork.",
    icon: "tutoring",
  },
  {
    title: "Scholarship strategy",
    description:
      "We shortlist the right universities and funded programs for your profile, then map every deadline and requirement.",
    icon: "strategy",
  },
  {
    title: "Application support",
    description:
      "Statement of purpose, essays and documents reviewed and packaged to a standard admissions officers respect.",
    icon: "documents",
  },
  {
    title: "Weekly tracking",
    description:
      "A shared roadmap with owners and milestones. Students and parents always know the current stage and next step.",
    icon: "tracking",
  },
  {
    title: "AI study guide",
    description:
      "An assistant inside the portal that answers questions, drafts SOP starting points and keeps you moving daily.",
    icon: "ai",
  },
  {
    title: "Mobile portal",
    description:
      "Track tasks, message your advisor and join sessions from the Eagle Pathway app — on any device.",
    icon: "mobile",
  },
];

export const steps = [
  {
    week: "Week 1",
    title: "Discovery",
    description:
      "We review your profile and goals, then recommend a realistic pathway and target list.",
  },
  {
    week: "Week 2",
    title: "Plan",
    description:
      "Your roadmap is finalized with milestones, task owners and a clear timeline.",
  },
  {
    week: "Weeks 3–6",
    title: "Execute",
    description:
      "Tutoring sessions run while your application materials are built and reviewed.",
  },
  {
    week: "Week 7+",
    title: "Submit",
    description:
      "Final quality checks, submission support and live status tracking through to a decision.",
  },
];

export const audiences = [
  {
    title: "High school students",
    description:
      "Grades 9–12 working to lift exam scores and build a competitive university application.",
  },
  {
    title: "Scholarship applicants",
    description:
      "Students targeting funded undergraduate and postgraduate places in Canada, the UK, the USA and Europe.",
  },
  {
    title: "Parents & families",
    description:
      "Families who want clear progress visibility, realistic timelines and lower application risk.",
  },
];

export const serviceTracks = [
  {
    title: "Tutoring Track",
    subtitle: "Academic & exam readiness",
    items: [
      "Subject-specific 1-on-1 tutoring",
      "SAT / IELTS study plans",
      "Diagnostics and progress feedback",
      "Exam strategy and mock reviews",
    ],
  },
  {
    title: "Scholarship Track",
    subtitle: "From shortlist to submission",
    items: [
      "University & scholarship shortlisting",
      "Statement of purpose structuring",
      "Document review and packaging",
      "Deadline and submission management",
    ],
  },
  {
    title: "Application Studio",
    subtitle: "Essays & documents",
    items: [
      "AI-assisted SOP drafts",
      "Essay structuring and revision rounds",
      "Reference and transcript guidance",
      "Final professional review",
    ],
  },
  {
    title: "Global Services",
    subtitle: "Payments & logistics",
    items: [
      "Application fee payments worldwide",
      "Tuition transfers in multiple currencies",
      "Secure, fast processing",
      "Receipts and confirmation tracking",
    ],
  },
];

export const pricing = [
  {
    name: "Starter",
    price: "From 8,000 ETB",
    period: "one-time assessment",
    description: "A clear direction before committing to a full plan.",
    features: [
      "Profile assessment",
      "One strategy session",
      "Two follow-up checkpoints",
      "Basic document review",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "From 18,000 ETB",
    period: "per month",
    description: "Balanced tutoring and application support — our most chosen plan.",
    features: [
      "Full application roadmap",
      "SOP and essay support",
      "Weekly progress tracking",
      "Ongoing tutoring sessions",
      "Priority advisor response",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "Custom quote",
    period: "tailored engagement",
    description: "End-to-end execution with close oversight.",
    features: [
      "Everything in Growth",
      "Multiple application strategy",
      "Interview preparation",
      "Submission coordination",
      "Dedicated success manager",
    ],
    featured: false,
  },
];

export const team = [
  {
    name: "Tegegn T.",
    role: "Founder & Lead Advisor",
    initials: "TT",
    bio: "Master in Economic Policy & Data Analytics, University of Verona. 5+ years in international admissions consulting.",
  },
  {
    name: "Amanuel A.",
    role: "Executive Director",
    initials: "AA",
    bio: "BA in Economics, Addis Ababa University. Leads operations and partnerships.",
  },
  {
    name: "Genene T.",
    role: "Head of Education Technology",
    initials: "GT",
    bio: "Software engineer building the Eagle Pathway platform. SAT/IELTS and STEM specialist.",
  },
];

export const testimonials = [
  {
    quote:
      "I went from no plan to a fully funded offer. The weekly tracking kept me honest and the SOP feedback was a different level.",
    name: "Hanna M.",
    location: "Addis Ababa",
    outcome: "Fully funded MSc at McGill",
    track: "Scholarship Track",
    metric: "8-month guided pathway",
  },
  {
    quote:
      "As a parent I finally had visibility. Every week I knew exactly where my daughter was in the process and what came next.",
    name: "Selam T.",
    location: "Addis Ababa",
    outcome: "Admitted to University of Edinburgh",
    track: "Growth plan",
    metric: "Parent weekly updates",
  },
  {
    quote:
      "The tutoring lifted my IELTS band enough to qualify for the programs I actually wanted. Worth every session.",
    name: "Daniel K.",
    location: "Hawassa",
    outcome: "IELTS 6.0 → 7.5",
    track: "Tutoring Track",
    metric: "Remote tutoring over 4 months",
  },
  {
    quote:
      "Eagle Pathway gave me the exact roadmap I needed to secure my visa and funding. I couldn't have done it without their guidance.",
    name: "Amanuel B.",
    location: "Dire Dawa",
    outcome: "Admitted to UBC with funding",
    track: "Scholarship Track",
    metric: "Complete application support",
  },
];

export const faqs = [
  {
    question: "Do you guarantee scholarship approval?",
    answer:
      "No ethical advisor can guarantee outcomes. We focus on application quality, strategy and consistency to maximize your real chances.",
  },
  {
    question: "Can students outside Addis Ababa work with you?",
    answer:
      "Yes. We provide in-person tutoring across Addis Ababa sub-cities and live 1-on-1 online tutoring and scholarship advising for Ethiopian students anywhere in the world.",
  },
  {
    question: "How early should we start?",
    answer:
      "Ideally 6–12 months before deadlines. We also run accelerated plans when timelines are tight.",
  },
  {
    question: "Do parents receive progress updates?",
    answer:
      "Yes. Families get structured weekly updates showing the current stage, risks and next steps.",
  },
];
