export type ThemeId =
  | "center"
  | "uiuc"
  | "career"
  | "physical"
  | "discipline"
  | "spirituality"
  | "family"
  | "relationships"
  | "intellectual"
  | "philosophy";

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  shortLabel: string;
  accent: string;
  anchor: { x: number; y: number };
  summary: string;
  goals: string[];
}

export type NodeKind =
  | "center"
  | "photo"
  | "clock530"
  | "appleHardware"
  | "math"
  | "quote"
  | "target"
  | "star";

export type MathKind = "compound" | "gaussian" | "neural" | "gradient" | "quality";
export type QuoteKind = "complacency" | "onlyWayUp" | "quality" | "compound";

export interface VisionNode {
  id: string;
  theme: ThemeId;
  kind: NodeKind;
  title: string;
  label?: string;
  subtitle?: string;
  description: string;
  x: number;
  y: number;
  w: number;
  h: number;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  imageFilter?: string;
  secondaryImage?: string;
  mathKind?: MathKind;
  quoteKind?: QuoteKind;
  prominent?: boolean;
  rotation?: number;
  details?: string[];
  creditKey?: string;
  era?: "past" | "present" | "future";
}

export interface VisionEdge {
  id: string;
  from: string;
  to: string;
  strength?: "primary" | "secondary" | "subtle";
  color?: "orange" | "blue" | "steel";
  pulse?: boolean;
  curveOffset?: number;
}

export interface ImageCredit {
  key: string;
  file: string;
  title: string;
  artist: string;
  license: string;
  sourceUrl: string;
}

export const WORLD_WIDTH = 3400;
export const WORLD_HEIGHT = 2150;
export const WORLD_CENTER = { x: 1700, y: 1075 };

export const PALETTE = {
  gunmetalDeep: "#121619",
  gunmetalSurface: "#252D35",
  steelSlate: "#53616E",
  electricBlue: "#559CFF",
  titaniumSilver: "#E1E8EF",
  illiniBlue: "#13294B",
  illiniOrange: "#FF5F05",
} as const;

export const THEMES: ThemeMeta[] = [
  {
    id: "spirituality",
    label: "Spirituality · Lord Ganesha",
    shortLabel: "Ganesha",
    accent: "#E1E8EF",
    anchor: { x: 1090, y: 510 },
    summary:
      "Reconnecting with Hinduism through quiet reverence — clean, solitary idols of Lord Ganesha, the remover of obstacles, guiding prayer, meditation, and inner stillness.",
    goals: [
      "Reconnect deeply with Hinduism",
      "Pray regularly with calm focus",
      "Practice meditation and develop inner peace",
      "Overcome the mental and physical obstacles I place in my own way",
    ],
  },
  {
    id: "family",
    label: "Family & Gratitude",
    shortLabel: "Family",
    accent: "#53616E",
    anchor: { x: 960, y: 1495 },
    summary:
      "Honoring every sacrifice my family made to bring me here, spending meaningful time together, and looking back with compassion instead of regret.",
    goals: [
      "Appreciate the unwavering support my family has given me",
      "Never take their sacrifices for granted",
      "Spend meaningful, unhurried time with them",
      "Make them proud through steady character and effort",
      "Learn from my past with compassion rather than regret",
    ],
  },
  {
    id: "discipline",
    label: "Discipline & Healthy Habits",
    shortLabel: "Discipline",
    accent: "#FF5F05",
    anchor: { x: 510, y: 1065 },
    summary:
      "5:30 AM mornings, nourishing vegetarian cooking, steady sleep, and keeping the promises I make to myself so small actions compound every day.",
    goals: [
      "Wake up consistently at 5:30 AM every day",
      "Eat healthier and reduce junk food consumption",
      "Learn vegetarian meal preparation and build nutrition awareness",
      "Sleep and wake up consistently",
      "Break unwanted habits and follow through on plans",
      "Build sustainable daily routines",
    ],
  },
  {
    id: "intellectual",
    label: "Craft · Apple Tech & Creative",
    shortLabel: "Creative",
    accent: "#559CFF",
    anchor: { x: 470, y: 495 },
    summary:
      "Minimalist tools that spark creation — MacBook Pro & iPhone 18 Pro aesthetic, chess, reading books, coding, personal software projects, and returning to YouTube video editing.",
    goals: [
      "Build an intentional, sleek tech setup (MacBook Pro & iPhone 18 Pro)",
      "Get back into chess and sharp strategic thinking",
      "Read more books across science, philosophy, and craft",
      "Practice coding and problem-solving consistently",
      "Return to YouTube video editing and storytelling",
      "Build personal software and creative projects",
    ],
  },
  {
    id: "uiuc",
    label: "UIUC & Academic Growth",
    shortLabel: "UIUC",
    accent: "#FF5F05",
    anchor: { x: 1700, y: 390 },
    summary:
      "Thriving at my dream university — Spring 2027 transfer into Statistics & Computer Science, mastering probability, ML, neural networks, optimization, and agentic AI.",
    goals: [
      "Thrive across both semesters of 2027 at UIUC",
      "Statistics & Computer Science foundations",
      "Mathematics, probability, and matrix calculus",
      "Artificial intelligence, machine learning, and neural networks",
      "Software engineering, graph theory, and optimization",
      "Automation, agentic AI, and stronger problem-solving",
    ],
  },
  {
    id: "career",
    label: "Career, Research & Leadership",
    shortLabel: "Career",
    accent: "#FF5F05",
    anchor: { x: 2740, y: 540 },
    summary:
      "Aiming boldly toward a Big Tech Summer 2028 internship, meaningful UIUC research, hackathons, leadership, and exploring ML, automation, FinTech, and quant finance.",
    goals: [
      "Target goal: earn a strong Big Tech Summer 2028 internship",
      "Pursue meaningful, prestigious research opportunities at UIUC",
      "Join campus organizations and work toward leadership roles",
      "Build real technical projects and compete in hackathons",
      "Explore machine learning, automation, FinTech, and quantitative finance",
      "Develop genuine professional connections",
    ],
  },
  {
    id: "physical",
    label: "Physical Growth",
    shortLabel: "Physical",
    accent: "#559CFF",
    anchor: { x: 2770, y: 1380 },
    summary:
      "Building a stronger, healthier body through consistent lifting, faster and longer runs, and returning to the joy of tennis — letting real habits set the pace.",
    goals: [
      "Build a stronger, healthier physique",
      "Get stronger at weightlifting over time",
      "Improve running speed and endurance",
      "Return to playing tennis regularly",
      "Develop consistent workout habits without arbitrary targets",
    ],
  },
  {
    id: "relationships",
    label: "Meaningful Relationships",
    shortLabel: "Circle",
    accent: "#559CFF",
    anchor: { x: 2210, y: 1645 },
    summary:
      "A small circle built on depth, trust, and loyalty — reconnecting with old friends at UIUC, family friends, mentors, and people worth showing up for.",
    goals: [
      "Cultivate a small circle of genuine, long-lasting friendships",
      "Reconnect with elementary & middle school friends at UIUC",
      "Reconnect with old family friends",
      "Meet mentors and build authentic professional ties",
      "Always choose quality over quantity",
    ],
  },
];

// Subtle unified gunmetal-metallic grading for cohesive, sleek modern look
const METALLIC_GRADE = "grayscale(0.32) contrast(1.09) brightness(0.88)";
const METALLIC_BLUE_GRADE = "grayscale(0.22) contrast(1.1) brightness(0.9)";

export const NODES: VisionNode[] = [
  // =========================================================================
  // CENTER NEXUS — 2027, Iterative Improvement, Grainger Bob Photo, Block I, 20
  // =========================================================================
  {
    id: "center-nexus",
    theme: "center",
    kind: "center",
    title: "2027 · Iterative Improvement",
    label: "Iterative Improvement",
    subtitle: "Turning 20 · Spring 2027 · UIUC Statistics & CS",
    description:
      "My turning point at 20. Just as a model learns through epochs, error signals, feedback, and careful adjustment, 2027 is the year I reconnect with my past, stay grounded in the present, and build the architecture of my future at the University of Illinois Urbana-Champaign.",
    x: 1700,
    y: 1055,
    w: 440,
    h: 500,
    image: "/images/uiuc-grainger-bob.jpg",
    imageAlt:
      "Srihas beside the Computing a Future statue (Grainger Bob) outside Grainger Engineering Library at UIUC",
    imagePosition: "50% 42%",
    prominent: true,
    era: "present",
    details: [
      "Transferring to UIUC — Spring 2027",
      "Major: Statistics & Computer Science",
      "Turning 20 — leaving my teens with intention",
      "Philosophy: error → feedback → adjustment → growth",
    ],
  },

  // =========================================================================
  // CORE PHILOSOPHIES & MATHEMATICAL VISUALIZATIONS (4 ESSENTIAL QUOTES)
  // =========================================================================
  {
    id: "quote-compound",
    theme: "philosophy",
    kind: "math",
    mathKind: "compound",
    title: "1% better every day.",
    label: "1.01³⁶⁵ ≈ 37.78",
    subtitle: "Compounding metaphor for daily progress",
    description:
      "I do not have to transform everything in a single day. Treated as a metaphor rather than a literal formula for human output, 1.01³⁶⁵ ≈ 37.78 reminds me that tiny, honest repetitions matter far more than occasional intensity.",
    x: 1210,
    y: 1125,
    w: 332,
    h: 215,
    prominent: true,
    era: "present",
    details: [
      "Day 0 → 1.00 baseline",
      "Day 100 → 2.70×",
      "Day 200 → 7.32×",
      "Day 300 → 19.79×",
      "Day 365 → 37.78× (metaphorical curve)",
    ],
  },
  {
    id: "quote-complacency",
    theme: "philosophy",
    kind: "quote",
    quoteKind: "complacency",
    title: "Complacency is the enemy of change.",
    label: "Complacency vs Change",
    subtitle: "Flat baseline vs ascending trajectory",
    description:
      "Staying comfortable keeps the gradient at zero. True change requires choosing deliberate motion over stagnation — noticing the flat line early and pushing the slope upward.",
    x: 1690,
    y: 1680,
    w: 444,
    h: 175,
    prominent: true,
    era: "present",
    details: [
      "Complacency — stagnant flat line in steel slate",
      "Change — rising trajectory in Illini orange",
    ],
  },
  {
    id: "quote-only-way-up",
    theme: "philosophy",
    kind: "quote",
    quoteKind: "onlyWayUp",
    title: "The only way is up.",
    label: "The only way is up.",
    subtitle: "Nonlinear comeback landscape",
    description:
      "Growth is rarely linear. When I find myself in a valley, I have an opportunity to take the next step upward. By the end of 2027, I want to look back with sympathy for my past self and gratitude that I chose to begin again.",
    x: 2180,
    y: 1235,
    w: 350,
    h: 210,
    prominent: true,
    era: "future",
    details: [
      "Includes real dips, setbacks, and recoveries",
      "Mistakes do not dictate the future trajectory",
      "Recognize how far I have climbed from the low point",
    ],
  },
  {
    id: "quote-quality",
    theme: "philosophy",
    kind: "math",
    mathKind: "quality",
    title: "Quality over quantity.",
    label: "Quality over quantity.",
    subtitle: "High signal over scattered noise",
    description:
      "Applied everywhere: friendships, professional relationships, projects, learning, commitments, and how I spend my hours. Fewer, deeper connections beat shallow sprawl.",
    x: 1945,
    y: 1475,
    w: 256,
    h: 150,
    era: "present",
    details: [
      "Friendships & mentors",
      "Technical projects & research",
      "Deep learning & focused time",
      "Promises & commitments",
    ],
  },

  // =========================================================================
  // SPIRITUALITY — SOLO SMALL LORD GANESHA IDOLS (NO PEOPLE, NO TEMPLES)
  // =========================================================================
  {
    id: "ganesha-met",
    theme: "spirituality",
    kind: "photo",
    title: "Lord Ganesha",
    label: "Lord Ganesha",
    subtitle: "Remover of Obstacles · Stillness & Clarity",
    description:
      "A solitary metallic bronze idol of Lord Ganesha — honoring my roots in Hinduism with quiet dignity, seeking clarity, humility, and the discipline to clear every obstacle I place in my own way.",
    x: 1125,
    y: 575,
    w: 215,
    h: 280,
    image: "/images/ganesha-met.jpg",
    imageAlt: "Solitary bronze idol of Lord Ganesha standing on a minimalist pedestal",
    imagePosition: "50% 25%",
    imageFilter: "grayscale(0.45) contrast(1.12) brightness(0.92)",
    rotation: -1.5,
    prominent: true,
    creditKey: "ganesha-met",
    era: "past",
    details: [
      "Reconnect with Hinduism thoughtfully",
      "Solo, reverent focus on Lord Ganesha",
      "Overcome self-placed mental and physical obstacles",
    ],
  },
  {
    id: "ganesha-bronze",
    theme: "spirituality",
    kind: "photo",
    title: "Small Bronze Idol",
    label: "Inner Peace",
    subtitle: "Regular prayer & meditation",
    description:
      "A small 17th-century bronze statuette of Lord Ganesha — representing calm daily devotion, meditation, and grounded steadiness before starting the day.",
    x: 895,
    y: 660,
    w: 145,
    h: 235,
    image: "/images/ganesha.jpg",
    imageAlt: "Small bronze statuette of seated four-armed Lord Ganesha",
    imagePosition: "50% 38%",
    imageFilter: "grayscale(0.55) contrast(1.14) brightness(0.9)",
    rotation: 1.5,
    creditKey: "ganesha",
    era: "past",
    details: [
      "Quiet daily prayer & meditation",
      "Steadiness amid academic pressure",
    ],
  },
  {
    id: "ganesha-black-stone",
    theme: "spirituality",
    kind: "photo",
    title: "Dark Stone Ganesha",
    label: "Focus & Strength",
    subtitle: "Carved slate · Timeless stillness",
    description:
      "Sculpted dark stone relief of Lord Ganesha — harmonizing heritage and minimal gunmetal stillness as a reminder of patience and resilience.",
    x: 1120,
    y: 295,
    w: 142,
    h: 205,
    image: "/images/ganesha-black-stone.jpg",
    imageAlt: "Carved dark stone sculpture of Lord Ganesha",
    imagePosition: "50% 45%",
    imageFilter: "grayscale(0.75) contrast(1.16) brightness(0.9)",
    rotation: -1,
    creditKey: "ganesha-black-stone",
    era: "past",
  },

  // =========================================================================
  // FAMILY & GRATITUDE (Lower-Left, NO personal/stock family photos)
  // =========================================================================
  {
    id: "family-table",
    theme: "family",
    kind: "photo",
    title: "Family & Gratitude",
    label: "Home & Gratitude",
    subtitle: "Shared warmth · Never taking sacrifice for granted",
    description:
      "Every opportunity at UIUC rests on the sacrifices my family made. In 2027 I want to slow down, show real appreciation, spend meaningful time together, and make them proud — learning from my past with compassion instead of regret.",
    x: 935,
    y: 1525,
    w: 225,
    h: 295,
    image: "/images/dining-table.jpg",
    imageAlt: "Warmly styled empty dining table representing family and togetherness",
    imagePosition: "50% 45%",
    imageFilter: METALLIC_GRADE,
    rotation: -1.5,
    prominent: true,
    creditKey: "dining-table",
    era: "past",
    details: [
      "Appreciating family sacrifices daily",
      "Unrushed, meaningful time together",
      "Making them proud through integrity and effort",
      "Compassion for my past self",
    ],
  },
  {
    id: "star-family-proud",
    theme: "family",
    kind: "star",
    title: "Make Them Proud",
    label: "Compassion for the past",
    description:
      "Turning gratitude into daily follow-through rather than guilt or regret.",
    x: 1185,
    y: 1690,
    w: 175,
    h: 50,
    era: "past",
  },

  // =========================================================================
  // DISCIPLINE & HEALTHY HABITS — PROMINENT 5:30 AM CLOCK (Left)
  // =========================================================================
  {
    id: "habit-530am",
    theme: "discipline",
    kind: "clock530",
    title: "5:30 AM Every Day",
    label: "5:30 AM",
    subtitle: "Quiet dawn · Owning the first hour",
    description:
      "Waking up at 5:30 AM every single day — consistent sleep in, steady rise before the world wakes, reclaiming calm mornings for prayer, focus, movement, and preparation.",
    x: 505,
    y: 970,
    w: 274,
    h: 228,
    image: "/images/dawn-window.jpg",
    imageAlt: "Quiet moody bedroom window in early pre-dawn light for 5:30 AM habit",
    prominent: true,
    rotation: -1,
    creditKey: "dawn-window",
    era: "present",
    details: [
      "Consistent bedtime & 5:30 AM wake-up",
      "No snooze drift — first promise of the day kept",
      "Quiet pre-dawn focus before classes",
    ],
  },
  {
    id: "habit-veg-prep",
    theme: "discipline",
    kind: "photo",
    title: "Vegetarian Meal Prep",
    label: "Nourish & Prep",
    subtitle: "Whole food · Less junk food · Nutrition awareness",
    description:
      "Learning vegetarian meal preparation from scratch — cooking clean, balanced bowls, understanding nutrition, and reducing junk food so energy stays steady all day.",
    x: 615,
    y: 1325,
    w: 255,
    h: 158,
    image: "/images/veg-bowl.jpg",
    imageAlt: "Fresh vegetarian bowl with edamame, cabbage, carrots, tomatoes, and cucumber",
    imagePosition: "50% 50%",
    imageFilter: "grayscale(0.18) contrast(1.08) brightness(0.9)",
    rotation: 1.5,
    creditKey: "veg-bowl",
    era: "present",
    details: [
      "Plant-forward vegetarian cooking",
      "Reduce junk food consumption",
      "Mindful nutrition awareness",
    ],
  },
  {
    id: "habit-morning-desk",
    theme: "discipline",
    kind: "photo",
    title: "Morning Stillness",
    label: "Follow Through",
    subtitle: "Peaceful workspace · Sustainable routines",
    description:
      "A clear desk bathed in morning light — breaking unwanted habits, following through on the plans I make, and building sustainable rhythms that hold even on hard weeks.",
    x: 275,
    y: 1210,
    w: 225,
    h: 155,
    image: "/images/morning-desk.jpg",
    imageAlt: "Minimalist wooden desk illuminated by soft morning sunlight",
    imagePosition: "50% 50%",
    imageFilter: METALLIC_GRADE,
    rotation: -1.5,
    creditKey: "morning-desk",
    era: "present",
    details: [
      "Break unwanted habits cleanly",
      "Follow through on commitments",
      "Build routines designed to last",
    ],
  },

  // =========================================================================
  // INTELLECTUAL, CREATIVE & APPLE HARDWARE (MacBook Pro + iPhone 18 Pro)
  // =========================================================================
  {
    id: "apple-ecosystem",
    theme: "intellectual",
    kind: "appleHardware",
    title: "MacBook Pro & iPhone 18 Pro",
    label: "MacBook Pro · iPhone 18 Pro",
    subtitle: "Sleek metallic engineering & creative toolkit",
    description:
      "Precision tools built for deep work — Space Black MacBook Pro for coding, ML research, and YouTube editing alongside the titanium-grade iPhone 18 Pro for minimalist capture and daily focus.",
    x: 470,
    y: 500,
    w: 344,
    h: 222,
    image: "/images/macbook-pro-clean.jpg",
    secondaryImage: "/images/iphone-pro-clean.jpg",
    imageAlt: "Space Black MacBook Pro and metallic blue Pro iPhone representing sleek Apple ecosystem",
    prominent: true,
    rotation: -1,
    creditKey: "macbook-pro-clean",
    era: "present",
    details: [
      "Space Black MacBook Pro — engineering, ML & video editing",
      "iPhone 18 Pro — minimalist daily tool & camera",
      "Intentional gunmetal & titanium workspace aesthetic",
    ],
  },
  {
    id: "creative-chess",
    theme: "intellectual",
    kind: "photo",
    title: "Chess & Strategy",
    label: "Chess",
    subtitle: "Pattern recognition · Patience",
    description:
      "Returning to chess — sharpening calculation, calm decision-making under pressure, and enjoying focused mental play.",
    x: 240,
    y: 720,
    w: 220,
    h: 148,
    image: "/images/chess.jpg",
    imageAlt: "Classic wooden Staunton chess set on board",
    imagePosition: "50% 55%",
    imageFilter: METALLIC_GRADE,
    rotation: -1.5,
    creditKey: "chess",
    era: "past",
  },
  {
    id: "creative-books",
    theme: "intellectual",
    kind: "photo",
    title: "Reading Deeper",
    label: "Read More",
    subtitle: "Books across math, thought & craft",
    description:
      "Reading more books intentionally — letting long-form ideas reshape how I think, write, and see the world.",
    x: 715,
    y: 300,
    w: 215,
    h: 144,
    image: "/images/oldbooks.jpg",
    imageAlt: "Stacked books on library shelves",
    imagePosition: "50% 50%",
    imageFilter: "grayscale(0.42) contrast(1.1) brightness(0.88)",
    rotation: 1.5,
    creditKey: "oldbooks",
    era: "present",
  },
  {
    id: "creative-camera",
    theme: "intellectual",
    kind: "photo",
    title: "YouTube & Editing",
    label: "Video Editing",
    subtitle: "MacBook · Camera craft · Storytelling",
    description:
      "Returning to YouTube video editing and camera work — building a creative outlet that balances analytical coursework and lets me document what I learn.",
    x: 205,
    y: 345,
    w: 205,
    h: 158,
    image: "/images/camera.jpg",
    imageAlt: "MacBook, camera, lens, and dark notebook on matte desk",
    imagePosition: "50% 45%",
    imageFilter: "grayscale(0.45) contrast(1.12) brightness(0.9)",
    rotation: -2,
    creditKey: "camera",
    era: "future",
  },
  {
    id: "creative-code",
    theme: "intellectual",
    kind: "photo",
    title: "Personal Projects",
    label: "Build & Ship",
    subtitle: "Coding practice · Problem solving",
    description:
      "Turning curiosity into working software — practicing algorithms, crafting tools, and growing into a more well-rounded builder.",
    x: 700,
    y: 665,
    w: 168,
    h: 158,
    image: "/images/code-laptop.jpg",
    imageAlt: "MacBook laptop displaying code editor in dim room",
    imagePosition: "50% 50%",
    imageFilter: "grayscale(0.35) contrast(1.1) brightness(0.92)",
    rotation: 1.5,
    creditKey: "code-laptop",
    era: "present",
  },

  // =========================================================================
  // UIUC & ACADEMIC GROWTH (Top Center — tightly connected to centerpiece)
  // =========================================================================
  {
    id: "uiuc-grainger",
    theme: "uiuc",
    kind: "photo",
    title: "Grainger Engineering Library",
    label: "Grainger",
    subtitle: "UIUC · Statistics & Computer Science",
    description:
      "Home base on the Engineering Quad. Long focused hours mastering probability, linear algebra, data structures, systems, and machine learning across both semesters of 2027.",
    x: 1625,
    y: 325,
    w: 265,
    h: 195,
    image: "/images/uiuc-grainger.jpg",
    imageAlt: "Grainger Engineering Library at the University of Illinois Urbana-Champaign",
    imagePosition: "50% 45%",
    imageFilter: METALLIC_BLUE_GRADE,
    prominent: true,
    rotation: -1,
    creditKey: "uiuc-grainger",
    era: "present",
    details: [
      "Thriving in Spring & Fall 2027",
      "Deep mastery over quick memorization",
      "Statistics & CS dual fluency",
    ],
  },
  {
    id: "uiuc-foellinger",
    theme: "uiuc",
    kind: "photo",
    title: "Foellinger Auditorium",
    label: "Main Quad",
    subtitle: "Dream university realized",
    description:
      "Walking the Main Quad as an Illinois student — embracing the academic tradition and energy I worked hard to reach.",
    x: 1955,
    y: 305,
    w: 235,
    h: 170,
    image: "/images/uiuc-foellinger.jpg",
    imageAlt: "Foellinger Auditorium on the Main Quad at UIUC",
    imagePosition: "50% 40%",
    imageFilter: METALLIC_GRADE,
    rotation: 1.5,
    creditKey: "uiuc-foellinger",
    era: "present",
  },
  {
    id: "uiuc-alma",
    theme: "uiuc",
    kind: "photo",
    title: "Alma Mater",
    label: "Past → Future",
    subtitle: "“To thy happy children of the future, those of the past send greetings.”",
    description:
      "Lorado Taft’s Alma Mater inscription captures the heart of 2027: honoring everything behind me while stepping boldly into what lies ahead.",
    x: 1380,
    y: 345,
    w: 162,
    h: 210,
    image: "/images/alma-mater.jpg",
    imageAlt: "Alma Mater statue at UIUC engraved with past and future greetings",
    imagePosition: "50% 25%",
    imageFilter: "grayscale(0.55) contrast(1.1) brightness(0.92)",
    rotation: -1.5,
    creditKey: "alma-mater",
    era: "past",
  },
  {
    id: "math-gaussian",
    theme: "uiuc",
    kind: "math",
    mathKind: "gaussian",
    title: "Probability & Statistics",
    label: "𝒩(μ, σ²)",
    subtitle: "Distributions · Inference · Uncertainty",
    description:
      "Embracing statistical thinking — modeling uncertainty, variance, likelihood, and signal across mathematics and real-world data.",
    x: 1475,
    y: 660,
    w: 210,
    h: 120,
    era: "present",
  },
  {
    id: "math-gradient",
    theme: "uiuc",
    kind: "math",
    mathKind: "gradient",
    title: "Optimization & Gradient Descent",
    label: "θₜ₊₁ = θₜ − η∇L",
    subtitle: "Iterative learning landscape",
    description:
      "The literal mathematics behind Iterative Improvement: measure loss, compute the gradient, step thoughtfully toward a better minimum.",
    x: 1935,
    y: 640,
    w: 215,
    h: 135,
    era: "present",
  },
  {
    id: "math-neural",
    theme: "uiuc",
    kind: "math",
    mathKind: "neural",
    title: "Neural Networks & Agentic AI",
    label: "ML · Agents",
    subtitle: "Architecture · Matrix ops · Graph theory",
    description:
      "Building intuition from matrix multiplication and graph theory up to modern deep learning, automation, and agentic AI systems.",
    x: 2135,
    y: 445,
    w: 225,
    h: 140,
    era: "future",
  },

  // =========================================================================
  // CAREER, RESEARCH & LEADERSHIP — PROMINENT BIG TECH SUMMER 2028 TARGET
  // =========================================================================
  {
    id: "target-big-tech-2028",
    theme: "career",
    kind: "target",
    title: "Big Tech Internship · Summer 2028",
    label: "Big Tech · Summer 2028",
    subtitle: "Primary North-Star Target (In Progress)",
    description:
      "A clear, ambitious goal I am actively preparing toward — NOT yet achieved. Earning a strong Big Tech Summer 2028 software engineering, ML, or data science internship through disciplined fundamentals, projects, problem-solving, and genuine connections.",
    x: 2745,
    y: 455,
    w: 325,
    h: 185,
    prominent: true,
    era: "future",
    details: [
      "Target horizon: Summer 2028 recruiting cycle",
      "Strong DSA, systems, ML & statistical fluency",
      "Shipped technical projects & hackathon builds",
      "Authentic networking & mentorship",
    ],
  },
  {
    id: "career-research",
    theme: "career",
    kind: "photo",
    title: "UIUC Research & Compute",
    label: "Research",
    subtitle: "NCSA · Prestigious undergraduate inquiry",
    description:
      "Pursuing meaningful, prestigious research opportunities at UIUC — applying statistics, machine learning, and automation to questions that matter. Goal ahead, ready to earn.",
    x: 2475,
    y: 655,
    w: 260,
    h: 180,
    image: "/images/uiuc-bluewaters.jpg",
    imageAlt: "NCSA Blue Waters supercomputing facility at the University of Illinois",
    imagePosition: "50% 45%",
    imageFilter: METALLIC_BLUE_GRADE,
    rotation: 1,
    prominent: true,
    creditKey: "uiuc-bluewaters",
    era: "future",
    details: [
      "Target meaningful research at UIUC",
      "AI/ML, optimization & automation",
      "Learn deeply from faculty & lab mentors",
    ],
  },
  {
    id: "career-code-craft",
    theme: "career",
    kind: "photo",
    title: "Engineering · FinTech · Quant",
    label: "ML · Quant · FinTech",
    subtitle: "Hackathons · Leadership · Campus Orgs",
    description:
      "Building technical depth through hackathons, campus engineering organizations, leadership roles I aim to earn, and exploration of FinTech and quantitative finance.",
    x: 2885,
    y: 785,
    w: 265,
    h: 180,
    image: "/images/code-monitor.jpg",
    imageAlt: "Dual monitors displaying code syntax in cool metallic lighting",
    imagePosition: "50% 50%",
    imageFilter: "grayscale(0.5) contrast(1.14) brightness(0.86)",
    rotation: -1.5,
    creditKey: "code-monitor",
    era: "future",
    details: [
      "Campus org involvement & earned leadership",
      "Hackathons & collaborative engineering",
      "Exploring FinTech & quantitative finance",
    ],
  },

  // =========================================================================
  // PHYSICAL GROWTH (Lower-Right — NO invented fitness numbers!)
  // =========================================================================
  {
    id: "phys-tennis",
    theme: "physical",
    kind: "photo",
    title: "Return to Tennis",
    label: "Tennis",
    subtitle: "Movement · Focus · Pure enjoyment",
    description:
      "Getting back on the court regularly — playing for competition, footwork, and the sheer joy of the sport.",
    x: 2645,
    y: 1215,
    w: 255,
    h: 195,
    image: "/images/tennis-racket.jpg",
    imageAlt: "Tennis racket and ball resting on a court with deep shadow",
    imagePosition: "50% 60%",
    imageFilter: "grayscale(0.28) contrast(1.12) brightness(0.9)",
    rotation: -1.5,
    prominent: true,
    creditKey: "tennis-racket",
    era: "present",
  },
  {
    id: "phys-weights",
    theme: "physical",
    kind: "photo",
    title: "Strength & Lifting",
    label: "Strength",
    subtitle: "Stronger physique · Consistent sessions",
    description:
      "Showing up consistently in the weight room and building strength gradually — no arbitrary numbers yet, just honest effort and steady form.",
    x: 2995,
    y: 1265,
    w: 245,
    h: 170,
    image: "/images/dumbbells.jpg",
    imageAlt: "Row of matte black dumbbells on a gunmetal weight rack",
    imagePosition: "50% 50%",
    imageFilter: "grayscale(0.6) contrast(1.14) brightness(0.92)",
    rotation: 1.5,
    creditKey: "dumbbells",
    era: "present",
  },
  {
    id: "phys-track",
    theme: "physical",
    kind: "photo",
    title: "Running & Endurance",
    label: "Endurance",
    subtitle: "Speed · Stamina · Empty track",
    description:
      "Improving running speed and endurance over the year — discovering calm momentum lap after lap.",
    x: 2770,
    y: 1555,
    w: 270,
    h: 180,
    image: "/images/running-track.jpg",
    imageAlt: "Empty athletics running track curving into the distance",
    imagePosition: "50% 65%",
    imageFilter: "grayscale(0.22) contrast(1.1) brightness(0.84)",
    rotation: -1,
    creditKey: "running-track",
    era: "present",
  },

  // =========================================================================
  // MEANINGFUL RELATIONSHIPS (Lower-Center-Right — Symbolic, NO random people!)
  // =========================================================================
  {
    id: "rel-table",
    theme: "relationships",
    kind: "photo",
    title: "A Small, Genuine Circle",
    label: "Small Circle",
    subtitle: "Long-lasting friendships · Campus spaces",
    description:
      "Building a small circle of real, trustworthy friends and reconnecting with elementary and middle school friends who are also at UIUC.",
    x: 2265,
    y: 1625,
    w: 250,
    h: 170,
    image: "/images/campus-tables.jpg",
    imageAlt: "Empty wooden gathering table and chairs overlooking a calm skyline",
    imagePosition: "50% 55%",
    imageFilter: METALLIC_GRADE,
    rotation: 1,
    prominent: true,
    creditKey: "campus-tables",
    era: "present",
    details: [
      "Reconnect with elementary & middle school friends at UIUC",
      "Reconnect with old family friends",
      "Quality over quantity",
    ],
  },
  {
    id: "rel-coffee",
    theme: "relationships",
    kind: "photo",
    title: "Mentors & Real Conversations",
    label: "Mentorship",
    subtitle: "Unrushed coffee · Authentic ties",
    description:
      "Making space for real conversations with mentors, peers, and family friends — building professional relationships rooted in respect, not transactions.",
    x: 2050,
    y: 1810,
    w: 195,
    h: 135,
    image: "/images/coffee-cups.jpg",
    imageAlt: "Minimal coffee cup resting on a quiet wooden table",
    imagePosition: "50% 50%",
    imageFilter: "grayscale(0.45) contrast(1.08) brightness(0.9)",
    rotation: -2,
    creditKey: "coffee-cups",
    era: "future",
  },

  // =========================================================================
  // SOUNDTRACK — TOP 3 ARTISTS (Sleek Gunmetal / Silver / Electric Blue)
  // =========================================================================
  {
    id: "artist-kanye",
    theme: "intellectual",
    kind: "photo",
    title: "Kanye West",
    label: "Kanye West",
    subtitle: "Top 3 Artist · Ambition & Scale",
    description:
      "Unapologetic sonic ambition and architectural minimalism — soundtrack to late-night building, locking in, and thinking larger.",
    x: 245,
    y: 1580,
    w: 176,
    h: 246,
    image: "/images/kanye-uc.jpg",
    imageAlt: "Kanye West silhouetted solo beneath a silver spotlight in pitch darkness",
    imagePosition: "50% 30%",
    imageFilter: "grayscale(0.92) contrast(1.18) brightness(0.96)",
    rotation: -1.5,
    prominent: true,
    creditKey: "kanye-uc",
    era: "present",
  },
  {
    id: "artist-tecca",
    theme: "intellectual",
    kind: "photo",
    title: "Lil Tecca — Dopamine",
    label: "Dopamine",
    subtitle: "Top 3 Artist · Lil Tecca (2025)",
    description:
      "Sleek black-and-titanium geometry echoing the energy of Dopamine — momentum, replay value, and clean confidence.",
    x: 470,
    y: 1650,
    w: 196,
    h: 196,
    image: "/images/lil-tecca-dopamine.jpg",
    imageAlt: "Lil Tecca Dopamine album cover in black and silver wireframe",
    imagePosition: "50% 50%",
    imageFilter: "contrast(1.14) brightness(0.98)",
    rotation: 1,
    prominent: true,
    creditKey: "lil-tecca-dopamine",
    era: "present",
  },
  {
    id: "artist-laroi",
    theme: "intellectual",
    kind: "photo",
    title: "The Kid LAROI",
    label: "The Kid LAROI",
    subtitle: "Top 3 Artist · Growth & Emotion",
    description:
      "Electric-blue stage atmosphere reflecting vulnerability, persistence, and turning hard chapters into forward energy.",
    x: 695,
    y: 1615,
    w: 172,
    h: 230,
    image: "/images/kid-laroi.jpg",
    imageAlt: "The Kid LAROI performing live under electric blue stage lighting",
    imagePosition: "50% 25%",
    imageFilter: "contrast(1.12) saturate(0.9) brightness(0.95)",
    rotation: 1.5,
    creditKey: "kid-laroi",
    era: "present",
  },
];

export const EDGES: VisionEdge[] = [
  // Primary hub spokes from Center Nexus
  { id: "e-c-uiuc", from: "center-nexus", to: "uiuc-grainger", strength: "primary", color: "orange", pulse: true, curveOffset: -30 },
  { id: "e-c-comp", from: "center-nexus", to: "quote-compound", strength: "primary", color: "orange", pulse: true, curveOffset: 25 },
  { id: "e-c-ganesha", from: "center-nexus", to: "ganesha-met", strength: "primary", color: "steel", pulse: true, curveOffset: -35 },
  { id: "e-c-grad", from: "center-nexus", to: "math-gradient", strength: "primary", color: "blue", pulse: true, curveOffset: 25 },
  { id: "e-c-gauss", from: "center-nexus", to: "math-gaussian", strength: "secondary", color: "blue", pulse: true, curveOffset: -25 },
  { id: "e-c-up", from: "center-nexus", to: "quote-only-way-up", strength: "primary", color: "orange", pulse: true, curveOffset: 30 },
  { id: "e-c-compc", from: "center-nexus", to: "quote-complacency", strength: "primary", color: "orange", pulse: false, curveOffset: 20 },
  { id: "e-c-family", from: "center-nexus", to: "family-table", strength: "secondary", color: "steel", pulse: false, curveOffset: 45 },
  { id: "e-c-career", from: "center-nexus", to: "career-research", strength: "primary", color: "blue", pulse: true, curveOffset: -25 },

  // Spirituality cluster (Solitary Lord Ganesha idols)
  { id: "e-sp-1", from: "ganesha-met", to: "ganesha-bronze", strength: "primary", color: "steel", pulse: false, curveOffset: -18 },
  { id: "e-sp-2", from: "ganesha-met", to: "ganesha-black-stone", strength: "primary", color: "steel", pulse: false, curveOffset: 18 },
  { id: "e-sp-fam", from: "ganesha-bronze", to: "family-table", strength: "subtle", color: "steel", pulse: false, curveOffset: 65 },
  { id: "e-sp-530", from: "ganesha-bronze", to: "habit-530am", strength: "secondary", color: "blue", pulse: true, curveOffset: -30 },
  { id: "e-sp-alma", from: "ganesha-black-stone", to: "uiuc-alma", strength: "subtle", color: "steel", pulse: false, curveOffset: -20 },

  // Discipline & 5:30 AM
  { id: "e-d-1", from: "habit-530am", to: "habit-morning-desk", strength: "primary", color: "blue", pulse: true, curveOffset: -20 },
  { id: "e-d-2", from: "habit-530am", to: "habit-veg-prep", strength: "primary", color: "orange", pulse: true, curveOffset: 25 },
  { id: "e-d-comp", from: "habit-530am", to: "quote-compound", strength: "primary", color: "orange", pulse: true, curveOffset: -35 },
  { id: "e-d-veg-comp", from: "habit-veg-prep", to: "quote-compound", strength: "secondary", color: "steel", pulse: false, curveOffset: 20 },
  { id: "e-d-desk-code", from: "habit-morning-desk", to: "creative-code", strength: "subtle", color: "blue", pulse: false, curveOffset: -40 },
  { id: "e-d-chess", from: "habit-530am", to: "creative-chess", strength: "subtle", color: "steel", pulse: false, curveOffset: -25 },
  { id: "e-d-fam", from: "habit-veg-prep", to: "family-table", strength: "secondary", color: "steel", pulse: false, curveOffset: 30 },

  // Consistency (1% better) radiates to major clusters
  { id: "e-comp-fam", from: "quote-compound", to: "family-table", strength: "secondary", color: "steel", pulse: false, curveOffset: -20 },
  { id: "e-comp-cc", from: "quote-compound", to: "quote-complacency", strength: "secondary", color: "orange", pulse: true, curveOffset: 35 },
  { id: "e-comp-gauss", from: "quote-compound", to: "math-gaussian", strength: "subtle", color: "blue", pulse: false, curveOffset: -20 },

  // Family & Gratitude
  { id: "e-f-proud", from: "family-table", to: "star-family-proud", strength: "secondary", color: "steel", pulse: false, curveOffset: 15 },
  { id: "e-f-cc", from: "star-family-proud", to: "quote-complacency", strength: "subtle", color: "steel", pulse: false, curveOffset: 25 },

  // Intellectual, Creative & Apple Tech (MacBook Pro + iPhone 18 Pro)
  { id: "e-i-1", from: "apple-ecosystem", to: "creative-camera", strength: "primary", color: "blue", pulse: true, curveOffset: -18 },
  { id: "e-i-2", from: "apple-ecosystem", to: "creative-books", strength: "secondary", color: "steel", pulse: false, curveOffset: -18 },
  { id: "e-i-3", from: "apple-ecosystem", to: "creative-chess", strength: "secondary", color: "steel", pulse: false, curveOffset: 18 },
  { id: "e-i-4", from: "apple-ecosystem", to: "creative-code", strength: "primary", color: "blue", pulse: true, curveOffset: 20 },
  { id: "e-i-5", from: "creative-code", to: "math-gaussian", strength: "secondary", color: "blue", pulse: true, curveOffset: -45 },
  { id: "e-i-6", from: "creative-books", to: "uiuc-alma", strength: "subtle", color: "steel", pulse: false, curveOffset: -30 },

  // UIUC & Academics
  { id: "e-u-1", from: "uiuc-grainger", to: "uiuc-alma", strength: "primary", color: "orange", pulse: false, curveOffset: -15 },
  { id: "e-u-2", from: "uiuc-grainger", to: "uiuc-foellinger", strength: "primary", color: "orange", pulse: false, curveOffset: -15 },
  { id: "e-u-3", from: "uiuc-grainger", to: "math-gaussian", strength: "primary", color: "blue", pulse: true, curveOffset: -20 },
  { id: "e-u-4", from: "uiuc-grainger", to: "math-gradient", strength: "primary", color: "orange", pulse: true, curveOffset: 20 },
  { id: "e-u-5", from: "uiuc-foellinger", to: "math-neural", strength: "secondary", color: "blue", pulse: true, curveOffset: -20 },
  { id: "e-u-6", from: "math-gaussian", to: "math-gradient", strength: "secondary", color: "blue", pulse: true, curveOffset: 15 },
  { id: "e-u-7", from: "math-gradient", to: "math-neural", strength: "primary", color: "blue", pulse: true, curveOffset: -20 },

  // Career, Research & Big Tech Summer 2028 Internship
  { id: "e-ca-1", from: "math-neural", to: "career-research", strength: "primary", color: "blue", pulse: true, curveOffset: -20 },
  { id: "e-ca-2", from: "math-neural", to: "target-big-tech-2028", strength: "primary", color: "orange", pulse: true, curveOffset: -45 },
  { id: "e-ca-3", from: "career-research", to: "target-big-tech-2028", strength: "primary", color: "orange", pulse: true, curveOffset: -25 },
  { id: "e-ca-4", from: "career-research", to: "career-code-craft", strength: "primary", color: "blue", pulse: true, curveOffset: 20 },
  { id: "e-ca-5", from: "target-big-tech-2028", to: "career-code-craft", strength: "primary", color: "orange", pulse: true, curveOffset: 25 },
  { id: "e-ca-up", from: "career-research", to: "quote-only-way-up", strength: "secondary", color: "blue", pulse: true, curveOffset: 40 },

  // Physical Growth
  { id: "e-p-1", from: "phys-tennis", to: "phys-weights", strength: "primary", color: "blue", pulse: false, curveOffset: -18 },
  { id: "e-p-2", from: "phys-tennis", to: "phys-track", strength: "primary", color: "orange", pulse: true, curveOffset: -22 },
  { id: "e-p-3", from: "phys-weights", to: "phys-track", strength: "secondary", color: "steel", pulse: false, curveOffset: 25 },
  { id: "e-p-up", from: "phys-tennis", to: "quote-only-way-up", strength: "secondary", color: "blue", pulse: false, curveOffset: -25 },
  { id: "e-p-craft", from: "phys-tennis", to: "career-code-craft", strength: "subtle", color: "steel", pulse: false, curveOffset: 30 },

  // Meaningful Relationships & Quality over Quantity
  { id: "e-r-1", from: "quote-quality", to: "rel-table", strength: "primary", color: "blue", pulse: true, curveOffset: -18 },
  { id: "e-r-2", from: "quote-quality", to: "rel-coffee", strength: "primary", color: "blue", pulse: false, curveOffset: 18 },
  { id: "e-r-3", from: "rel-table", to: "rel-coffee", strength: "secondary", color: "steel", pulse: false, curveOffset: 15 },
  { id: "e-r-cc", from: "quote-quality", to: "quote-complacency", strength: "secondary", color: "steel", pulse: false, curveOffset: 20 },
  { id: "e-r-up", from: "quote-quality", to: "quote-only-way-up", strength: "secondary", color: "blue", pulse: true, curveOffset: -18 },
  { id: "e-r-track", from: "rel-table", to: "phys-track", strength: "subtle", color: "steel", pulse: false, curveOffset: 45 },
  { id: "e-r-career", from: "rel-table", to: "career-code-craft", strength: "subtle", color: "steel", pulse: false, curveOffset: 65 },

  // Soundtrack trio (Kanye West · Lil Tecca Dopamine · The Kid LAROI)
  { id: "e-art-1", from: "artist-kanye", to: "artist-tecca", strength: "secondary", color: "steel", pulse: false, curveOffset: 18 },
  { id: "e-art-2", from: "artist-tecca", to: "artist-laroi", strength: "secondary", color: "blue", pulse: false, curveOffset: -15 },
  { id: "e-art-desk", from: "artist-kanye", to: "habit-morning-desk", strength: "subtle", color: "steel", pulse: false, curveOffset: -25 },
  { id: "e-art-veg", from: "artist-tecca", to: "habit-veg-prep", strength: "subtle", color: "steel", pulse: false, curveOffset: 18 },
  { id: "e-art-fam", from: "artist-laroi", to: "family-table", strength: "subtle", color: "blue", pulse: false, curveOffset: -20 },
  { id: "e-art-comp", from: "artist-laroi", to: "quote-compound", strength: "subtle", color: "steel", pulse: false, curveOffset: 30 },
];

export const IMAGE_CREDITS: ImageCredit[] = [
  {
    key: "user-photo",
    file: "uiuc-grainger-bob.jpg",
    title: "Computing a Future (Grainger Bob) portrait",
    artist: "User's personal photograph (preserved unmodified)",
    license: "All rights reserved (personal)",
    sourceUrl: "",
  },
  {
    key: "block-i",
    file: "uiuc-block-i.svg",
    title: "University of Illinois Block I Logo",
    artist: "University of Illinois Urbana-Champaign",
    license: "Public domain / Institutional mark",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Illinois_Fighting_Illini_logo.svg",
  },
  {
    key: "uiuc-grainger",
    file: "uiuc-grainger.jpg",
    title: "Grainger Engineering Library - UIUC",
    artist: "Wikimedia Commons contributor",
    license: "Public Domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Grainger_Engineering_Library_-_UIUC_-_DSC09165.JPG",
  },
  {
    key: "uiuc-foellinger",
    file: "uiuc-foellinger.jpg",
    title: "Foellinger Auditorium, UIUC",
    artist: "Beyond My Ken",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Foellinger_Auditorium_University_of_Illinois_at_Urbana-Champaign_closer.jpg",
  },
  {
    key: "alma-mater",
    file: "alma-mater.jpg",
    title: "Alma Mater - UIUC",
    artist: "Daderot",
    license: "Public Domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Alma_Mater_-_UIUC_-_DSC09095.JPG",
  },
  {
    key: "uiuc-bluewaters",
    file: "uiuc-bluewaters.jpg",
    title: "NCSA Blue Waters, UIUC",
    artist: "Wikimedia Commons contributor",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:NCSA_Blue_Waters.jpg",
  },
  {
    key: "ganesha-met",
    file: "ganesha-met.jpg",
    title: "Lord Ganesha metallic idol (Met Museum collection)",
    artist: "Florival fr",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:New_York,_Metropolitan_Museum_of_Art,_Ganesh,_India.JPG",
  },
  {
    key: "ganesha",
    file: "ganesha.jpg",
    title: "Four-armed Ganesha (Brass/Bronze, 17th c.)",
    artist: "Biswarup Ganguly",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Four-armed_Ganesha_-_Brass_or_Bronze_-_Circa_17th_Century_CE_-_ACCN_2000-3_-_Indian_Museum_-_Kolkata_2015-09-26_3985.JPG",
  },
  {
    key: "ganesha-black-stone",
    file: "ganesha-black-stone.jpg",
    title: "Ganesha — Black Stone (11th c.)",
    artist: "Biswarup Ganguly",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ganesha_-_Black_Stone_-_Circa_11th_Century_CE_-_Bihar_-_ACCN_A25162_-_Indian_Museum_-_Kolkata_2015-09-26_4005.JPG",
  },
  {
    key: "macbook-pro-clean",
    file: "macbook-pro-clean.jpg",
    title: "MacBook Pro 14-inch Space Black",
    artist: "AzureSaturn",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:MacBook_Pro_(14-inch,_M5,_Space_Black).jpg",
  },
  {
    key: "iphone-pro-clean",
    file: "iphone-pro-clean.jpg",
    title: "Deep Blue metallic iPhone Pro chassis (cropped reference for iPhone 18 Pro node)",
    artist: "茅野ふたば",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:IPhone_17_Pro.jpg",
  },
  {
    key: "dining-table",
    file: "dining-table.jpg",
    title: "Elegant dinner table",
    artist: "Annie Spratt (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Elegant_dinner_table_(Unsplash).jpg",
  },
  {
    key: "dawn-window",
    file: "dawn-window.jpg",
    title: "Bedroom window (pre-dawn backdrop)",
    artist: "Viktoria Hall-Waldhauser (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bedroom_window_(Unsplash).jpg",
  },
  {
    key: "veg-bowl",
    file: "veg-bowl.jpg",
    title: "Vegan Buddha Bowl",
    artist: "FitTasteTic",
    license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Vegan_Buddha_Bowl.jpg",
  },
  {
    key: "morning-desk",
    file: "morning-desk.jpg",
    title: "Laptop and books morning desk",
    artist: "Kari Shea (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Laptop_and_books_(Unsplash).jpg",
  },
  {
    key: "chess",
    file: "chess.jpg",
    title: "Wooden chess set",
    artist: "Mikkel Houmøller",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chess_set.jpg",
  },
  {
    key: "oldbooks",
    file: "oldbooks.jpg",
    title: "Stacked books",
    artist: "Eli Francis (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Old_books_(Unsplash).jpg",
  },
  {
    key: "camera",
    file: "camera.jpg",
    title: "Laptop, camera, phone, notebook",
    artist: "Héctor Martínez (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Laptop_camera_phone_notebook_(Unsplash).jpg",
  },
  {
    key: "code-laptop",
    file: "code-laptop.jpg",
    title: "Coding laptop workspace",
    artist: "Goran Ivos (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Coding_(Unsplash).jpg",
  },
  {
    key: "code-monitor",
    file: "code-monitor.jpg",
    title: "Code on computer monitor",
    artist: "Markus Spiske (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg",
  },
  {
    key: "tennis-racket",
    file: "tennis-racket.jpg",
    title: "Tennis racket and ball on court",
    artist: "StockSnap contributor",
    license: "CC0",
    sourceUrl: "https://stocksnap.io/",
  },
  {
    key: "dumbbells",
    file: "dumbbells.jpg",
    title: "Gym dumbbell rack",
    artist: "Rawpixel contributor",
    license: "CC0",
    sourceUrl: "https://www.rawpixel.com/",
  },
  {
    key: "running-track",
    file: "running-track.jpg",
    title: "Empty running track",
    artist: "Rawpixel contributor",
    license: "CC0",
    sourceUrl: "https://www.rawpixel.com/",
  },
  {
    key: "campus-tables",
    file: "campus-tables.jpg",
    title: "Dining table with view",
    artist: "Rik van der Kroon (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dining_with_a_view_(Unsplash).jpg",
  },
  {
    key: "coffee-cups",
    file: "coffee-cups.jpg",
    title: "Coffee cup on wooden table",
    artist: "Daniel Robert (Unsplash)",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Espresso_with_whipped_cream_(Unsplash).jpg",
  },
  {
    key: "kanye-uc",
    file: "kanye-uc.jpg",
    title: "Kanye West live at United Center (2013)",
    artist: "Zavala",
    license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kanye_West_United_Center_2013.jpg",
  },
  {
    key: "lil-tecca-dopamine",
    file: "lil-tecca-dopamine.jpg",
    title: "Dopamine album cover — Lil Tecca (2025)",
    artist: "Galactic / Republic Records (editorial reference)",
    license: "Fair use / Album cover",
    sourceUrl: "https://en.wikipedia.org/wiki/File:Dopamine_(Lil_Tecca_album).jpg",
  },
  {
    key: "kid-laroi",
    file: "kid-laroi.jpg",
    title: "The Kid LAROI live performance (2022)",
    artist: "Jack Hayes",
    license: "CC BY 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Kid_Laroi_2022.png",
  },
];
