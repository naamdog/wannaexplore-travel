export const site = {
  name: "Wanna Explore Travel",
  shortName: "Wanna Explore",
  tagline: "Your dream Vietnam trip — tailored by AI, verified by humans on the ground.",
  description:
    "AI-curated, human-verified Vietnam tours. We design custom itineraries to match your interests, budget, and pace — then send a real human into every hotel before you arrive.",
  url: "https://wannaexplore.com",
  // Replace with real production URL after Vercel deploy
  email: "sales@wannaexplore.com",
  phone: "+84 000 999 656 888",
  whatsapp: "84000999656888", // digits-only for wa.me link
  location: "Hanoi, Vietnam",
  responseTime: "Within 12 hours",
  founded: 2019,
  // Owner-stated persuasion lines, used verbatim across the site
  promise: "AI-generated. Human-monitored. Hotel rooms checked floor by floor.",
  enemy: "Generic booking platforms with fake reviews and outdated hotels.",
  social: {
    facebook: "https://facebook.com/wannaexplore",
    instagram: "https://instagram.com/wannaexplore",
    linkedin: "https://linkedin.com/company/wannaexplore",
    youtube: "https://youtube.com/@wannaexplore",
    pinterest: "https://pinterest.com/wannaexplore",
    twitter: "https://twitter.com/wannaexplore",
  },
  trustStrip: [
    "Vietnam-based local experts",
    "100% custom — no canned tours",
    "12-hour response guaranteed",
    "Hotels verified in person",
  ],
} as const;

export type SiteConfig = typeof site;
