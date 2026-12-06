// Zaina Productions: monthly social media packages.
// One source for the /social-media-packages page, its structured data,
// the sitemap and the chat assistant. Change a price here and it changes everywhere.

export const SOCIAL_PATH = "/social-media-packages";

export type PlanKey = "starter" | "growth" | "premium";

export type Plan = {
  key: PlanKey;
  name: string;
  price: number;
  for: string;
  recommended?: boolean;
  /** Rows shown on the card, in the same order on every card. null = not included. */
  rows: { label: string; value: string | null; note?: string }[];
  /** One week's posting rhythm, Mon..Sun. p = poster, r = Reel. */
  week: ("p" | "r")[][];
};

export const PLANS: Plan[] = [
  {
    key: "starter",
    name: "Starter",
    price: 9999,
    for: "For a shop or brand that wants to start posting regularly.",
    rows: [
      { label: "Posters", value: "12" },
      { label: "Reels", value: "4" },
      { label: "Reel length", value: "up to 30 s" },
      { label: "Story designs", value: null },
      { label: "Voice-over on Reels", value: null },
      { label: "Meta ad campaigns", value: null },
      { label: "Google Business posts", value: null },
      { label: "Shoot day", value: null, note: "Add-on" },
      { label: "Changes per post", value: "1 round" },
      { label: "Review", value: "Report" },
    ],
    week: [["p"], [], ["p"], ["r"], ["p"], [], []],
  },
  {
    key: "growth",
    name: "Growth",
    price: 19999,
    recommended: true,
    for: "For businesses that want enquiries from social media.",
    rows: [
      { label: "Posters", value: "16" },
      { label: "Reels", value: "8" },
      { label: "Reel length", value: "up to 45 s" },
      { label: "Story designs", value: "12" },
      { label: "Voice-over on Reels", value: "Included" },
      { label: "Meta ad campaigns", value: "1 managed" },
      { label: "Google Business posts", value: "4" },
      { label: "Shoot day", value: null, note: "Add-on" },
      { label: "Changes per post", value: "2 rounds" },
      { label: "Review", value: "Report + 30-min call" },
    ],
    week: [["p"], ["r"], ["p"], [], ["p"], ["r"], ["p"]],
  },
  {
    key: "premium",
    name: "Premium",
    price: 34999,
    for: "For brands that post almost daily and run ads every month.",
    rows: [
      { label: "Posters", value: "20" },
      { label: "Reels", value: "12" },
      { label: "Reel length", value: "up to 60 s" },
      { label: "Story designs", value: "20" },
      { label: "Voice-over on Reels", value: "Included" },
      { label: "Meta ad campaigns", value: "up to 3 managed" },
      { label: "Google Business posts", value: "8" },
      { label: "Shoot day", value: "1 a month", note: "4 hours, at your place" },
      { label: "Changes per post", value: "2 rounds", note: "same-day turnaround" },
      { label: "Review", value: "Report + strategy call" },
    ],
    week: [["p"], ["r"], ["p"], ["r"], ["p"], ["p"], ["r", "p"]],
  },
];

export const EVERY_PLAN = [
  { title: "Monthly content calendar", desc: "Dates, ideas and offers planned before the month starts" },
  { title: "Captions and hashtags", desc: "Written in English or Malayalam" },
  { title: "Posting on schedule", desc: "Instagram and Facebook, at the best times for your audience" },
  { title: "Monthly report", desc: "Reach, followers gained and your top posts" },
];

export const SETUP = {
  price: 4999,
  items: [
    "Profile photo and cover in your brand colours",
    "Bio, contact buttons and link set up",
    "5 story highlight covers",
    "Meta Business Suite connected for Instagram and Facebook",
    "First 3 grid posts ready for launch day",
  ],
  note: "Free when you pay the first 3 months in advance.",
};

export const ADDONS = [
  { title: "Extra Reel", desc: "Script, edit, captions and music", price: 2000 },
  { title: "Extra poster or festival post", desc: "Onam, Eid, Christmas, Vishu and other days", price: 600 },
  { title: "Carousel post", desc: "Up to 8 slides", price: 1200 },
  {
    title: "Shoot day",
    desc: "4 hours at your place in Kozhikode; travel extra outside the district",
    price: 7500,
  },
  { title: "Extra Meta ad campaign", desc: "Setup, targeting and weekly checks", price: 3000 },
];

export const STEPS = [
  { when: "By the 25th", title: "We send the plan", desc: "Next month's content calendar with every post, date and offer." },
  { when: "Within 2 days", title: "You approve it", desc: "Reply on WhatsApp with changes or a go-ahead." },
  {
    when: "Through the month",
    title: "We make the posts",
    desc: "We script, design and edit. If a Reel needs your footage, we send you a simple shot list.",
  },
  {
    when: "Before each post",
    title: "You check every post",
    desc: "Each poster and Reel comes to you first. Nothing goes live without your OK.",
  },
  { when: "On the planned day", title: "We post it", desc: "On Instagram and Facebook at the planned time." },
  { when: "First week of next month", title: "You get the report", desc: "Reach, followers gained and what worked best." },
];

export const TERMS = [
  { title: "Monthly payment, in advance", desc: "Pay at the start of each month. Work for that month starts after payment." },
  {
    title: "Minimum 3 months",
    desc: "Social media takes regular posting to show results, so packages start with 3 months.",
  },
  {
    title: "Ad budget is separate",
    desc: "You pay Meta directly from your own account. We manage the campaigns and never hold your ad money.",
  },
  {
    title: "You own your accounts",
    desc: "We get access through Meta Business Suite. You can remove our access at any time.",
  },
  {
    title: "Unused posts don't carry over",
    desc: "If a post waits on your approval or content, it moves to the next free slot in the same month.",
  },
  {
    title: "Customer replies stay with you",
    desc: "You answer messages and comments. We can set up quick replies for common questions.",
  },
];

export const SOCIAL_FAQS = [
  {
    q: "How much does social media management cost with Zaina?",
    a: "Our monthly packages are Starter at ₹9,999, Growth at ₹19,999 and Premium at ₹34,999. Profile setup is ₹4,999 one time, and free when you pay the first 3 months in advance. Your Meta ad budget is separate.",
  },
  {
    q: "Is the Meta ad budget included in the package?",
    a: "No. You pay Meta directly from your own ad account, so the money never passes through us. Growth includes 1 managed ad campaign a month and Premium up to 3.",
  },
  {
    q: "Do I need to shoot the videos myself?",
    a: "On Starter and Growth, Reels are made from photos or clips you send (we give you a simple shot list) or from our own design and motion work. Premium includes a 4-hour shoot day every month, and any package can add one for ₹7,500.",
  },
  {
    q: "Which platforms do you post on?",
    a: "Instagram and Facebook on every package. Growth and Premium also include posts on your Google Business Profile.",
  },
  {
    q: "Can I check posts before they go live?",
    a: "Yes. Every poster and Reel is sent to you on WhatsApp first, and nothing is posted without your approval.",
  },
  {
    q: "Is there a minimum contract?",
    a: "Packages start with 3 months, paid monthly in advance. Social media needs regular posting before results show.",
  },
  {
    q: "Do you reply to comments and messages for us?",
    a: "No, customer replies stay with you, because you know your customers and prices best. We can set up quick replies for common questions.",
  },
  {
    q: "Do you work with businesses outside Calicut?",
    a: "Yes. We are based in Calicut (Kozhikode) and work with businesses across Kerala. Captions can be in English or Malayalam. Shoot days outside Kozhikode district have a travel charge.",
  },
];

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const MIN_PRICE = Math.min(...PLANS.map((p) => p.price));
