/** Prefixes static asset paths with the base path when deployed under a subpath (GitHub Pages). */
export const asset = (p: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p;

export const IG_URL = "https://www.instagram.com/lkp.fitness/";
export const DM_URL = "https://ig.me/m/lkp.fitness";
export const PHONE = "07545 638152";
export const PHONE_HREF = "tel:+447545638152";
export const EMAIL = "lkp.fitness1@gmail.com";

export const PROGRAMS = [
  {
    n: "01",
    title: "Fat Loss",
    copy: "Sustainable, structured fat loss — no crash plans, no guesswork.",
  },
  {
    n: "02",
    title: "Strength",
    copy: "Build real strength with technique correction and progressive coaching.",
  },
  {
    n: "03",
    title: "Muscle Growth",
    copy: "Hypertrophy programming tailored to you and tracked week by week.",
  },
  {
    n: "04",
    title: "Glute Growth",
    copy: "A plan tailored to you to help grow your glutes — her signature specialty.",
  },
  {
    n: "05",
    title: "Hyrox-Style",
    copy: "Engine-building circuits from a Hyrox-qualified coach.",
  },
];

export const OFFER_INCLUDES = [
  "Customised training plans",
  "Progress tracking",
  "Nutritional guidance",
  "Technique correction & coaching",
  "1-1 or 2-1 personal training",
];

export const OFFER_EXTRAS = ["24 hour support", "Weekly check-ins", "Progress pictures"];

export const TASTER_STEPS = [
  {
    n: "01",
    title: "Free consultation",
    copy: "A relaxed chat about your goals before you even pick up a weight.",
  },
  {
    n: "02",
    title: "Guided 30-min workout",
    copy: "A taster session built around you — your level, your pace.",
  },
  {
    n: "03",
    title: "Your plan",
    copy: "Post-session advice and tips you can actually use.",
  },
  {
    n: "04",
    title: "Follow-up check-in",
    copy: "She checks in on you afterwards. You're not left on your own.",
  },
];

export const BADGES = [
  "Qualified PT · 2025",
  "Hyrox Qualified",
  "Gymshark 66 Finisher",
  "The Gym Group L1 Team",
];

export const TRAIN_CARDS = [
  {
    kicker: "Group session",
    title: "Ladies Who Lift",
    copy: "Hyrox-style circuits for women. 50-40-30-20 format — barbell snatches, kettlebell swings, wall balls, sled pushes, rowing.",
    img: asset("/images/class-circle.png"),
    alt: "Ladies Who Lift group class holding a press-up circle with kettlebells",
  },
  {
    kicker: "Real prescription",
    title: "Hyrox Finisher",
    copy: "10 snatches (left) · 10 wall balls · 10 snatches (right) · 10 wall balls. Three sets. Simple. Brutal. Effective.",
    img: asset("/images/class-full.png"),
    alt: "A full class training with kettlebells and dumbbells at The Gym Group Liverpool ONE",
  },
  {
    kicker: "Group event",
    title: "Booty Boot Camp",
    copy: "Her signature glute-focused group event. Free consultation included — DM to book your spot.",
    img: null,
    alt: "",
  },
];

export const MANIFESTO =
  "Start in December. Start tomorrow. Start in your 40s. Start late. Start scared. Start over. Just start.";
