/**
 * All of the site's copy lives in this file.
 *
 * Edit text, links and images here; no component needs to change.
 * - Leave a link as "" to hide its button (e.g. `live: ""`).
 * - Image paths point into /public (e.g. "/images/vex-robot.jpg").
 * - `readout` entries drive the fixed speed readout in the corner. Each one
 *   has a display label and `v`, a speed in m/s that places the marker on the
 *   log-scale rail (10⁻¹ m/s … c).
 */

export type Readout = {
  /** Big monospace value, e.g. "μ → 0.998c". */
  label: string;
  /** Small caption under the value. */
  caption: string;
  /** Characteristic speed in m/s, used for the rail position. */
  v: number;
};

export type Link = { label: string; href: string };

export type Experience = {
  id: string;
  org: string;
  role: string;
  dates: string;
  location?: string;
  summary: string;
  bullets: string[];
  note?: string;
  readout: Readout;
};

export type Stat = {
  /** Number to count up to. */
  value: number;
  /** Text after the number, e.g. "M+" or "%". */
  suffix?: string;
  /** Text before the number, e.g. "". */
  prefix?: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  /** One-line role or context, shown above the title. */
  kicker: string;
  /** Two sentences. */
  description: string;
  tags: string[];
  /** The speed / scale the project belongs to. */
  scale: string;
  image: { src: string; alt: string };
  /** Optional small inset image shown over the corner of the main one. */
  inset?: { src: string; alt: string };
  links: { code: string; live: string };
  /** Shown when there is no code link, e.g. "coming soon". */
  codeNote?: string;
  stats?: Stat[];
  readout: Readout;
};

export type Research = {
  id: string;
  org: string;
  role: string;
  dates: string;
  title: string;
  description: string;
  details: string[];
  advisors?: string;
  /** Which small figure to draw next to the entry. */
  figure: "decay" | "rotation" | "muon";
  /** Optional photos shown in a row under the entry. */
  gallery?: { src: string; alt: string; caption: string }[];
  /** Shape of the gallery photos as [width, height]. Defaults to [3, 4]. */
  galleryAspect?: [number, number];
  readout: Readout;
};

export const site = {
  name: "Samarth Abhisheak",
  shortName: "Samarth",
  tagline: "I build things that move fast.",
  /** Used for <title>, search results and link previews. */
  description:
    "Samarth Abhisheak studies computer science at Penn. He builds software and has a background in physics research.",
  /** Change this to your real domain once it is set up. */
  url: "https://samarth-abhisheak.vercel.app",
  school: "University of Pennsylvania · B.S.E. Computer Science · 2030",
  email: "samarthabhi2210@gmail.com",
  links: {
    github: "https://github.com/saitheguy-ops",
    linkedin: "https://linkedin.com/in/samarth-abhisheak-b896a2321",
    resume: "/resume.pdf",
  },
};

export const nav: Link[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Penn Engineering · CS '30",
  title: site.name,
  line: site.tagline,
  scrollHint: "Scroll",
  readout: {
    label: "μ → 0.998c",
    caption: "cosmic-ray muon, sea level",
    v: 2.992e8,
  } satisfies Readout,
  /** Small instrument annotations around the hero canvas. */
  annotations: ["CMOS · dark-frame subtracted", "exp 1/30 s"],
};

export const about = {
  heading: "Hi, I'm Samarth.",
  paragraphs: [
    "I study computer science at Penn. I got into programming through physics.",
    "In high school I timed electrons in quantum dots with a pump–probe laser setup, measured how fast the Milky Way spins with a radio telescope, and built a muon detector out of a Raspberry Pi. Each project turned into a coding problem, and that's how I ended up in CS.",
    "These days I mostly write software, like data pipelines, robot code and some finance tools.",
  ],
  headshot: {
    src: "/images/headshot.jpg",
    alt: "Portrait of Samarth Abhisheak",
  },
  readout: {
    label: "v ≈ 1.4 m/s",
    caption: "walking down Locust Walk",
    v: 1.4,
  } satisfies Readout,
};

export const experience: Experience[] = [
  {
    id: "invita",
    org: "InVita Healthcare Technologies",
    role: "AI Summer Intern",
    dates: "Jun – Aug 2026",
    summary: "Built the pipeline that moves InVita's legacy donor data into production.",
    bullets: [
      "Built a Git-tracked SQL ETL pipeline that parses, cleans and validates 1M+ legacy donor records in under a second; it now runs in production.",
      "InVita's software serves 1,300+ healthcare organizations in 30+ countries.",
      "Built a dashboard so non-technical coordinators can run the pipeline themselves.",
      "Reported directly to the CTO.",
    ],
    note: "The code is private.",
    readout: {
      label: "10⁶ rows < 1 s",
      caption: "legacy records, parsed + validated",
      v: 2.0e8,
    },
  },
  {
    id: "kindling",
    org: "Johns Hopkins Kindling Venture Program",
    role: "Venture Fellow",
    dates: "Feb – Jun 2026",
    summary:
      "Did customer discovery and tested the pitch for a startup using AI and cameras to give EMTs a live picture of the scene.",
    bullets: [],
    readout: {
      label: "v ≈ 30 m/s",
      caption: "an ambulance, en route",
      v: 30,
    },
  },
];

export const experienceHeading = "Where I've worked.";

export const experienceStats: Stat[] = [
  { value: 1, suffix: "M+", label: "donor records per run" },
  { value: 1300, suffix: "+", label: "healthcare organizations" },
  { value: 30, suffix: "+", label: "countries" },
];

export const projectsIntro = {
  heading: "Stuff I've built.",
  body: "Sorted by speed, fastest first.",
  readout: {
    label: "0.998c → 0",
    caption: "five projects, fastest first",
    v: 2.992e8,
  } satisfies Readout,
};

export const projects: Project[] = [
  {
    id: "cosmic",
    title: "CMOS Cosmic Ray Detector",
    kicker: "Founder, Cosmic Ray Club",
    description:
      "A muon detector built from a Raspberry Pi 5 and a CMOS camera. A Python/C++ pipeline uses dark-frame subtraction to separate particle tracks from sensor noise.",
    tags: ["Python", "C++", "Raspberry Pi 5", "CMOS", "image processing"],
    scale: "0.998c · cosmic",
    image: {
      src: "/images/cosmic-ray-detector.jpg",
      alt: "The Raspberry Pi 5 and CMOS camera cosmic-ray detector",
    },
    links: { code: "", live: "" },
    codeNote: "The code is on my Raspberry Pi for now. Coming soon.",
    readout: {
      label: "Φ ≈ 1 μ/cm²/min",
      caption: "muon flux at sea level",
      v: 2.992e8,
    },
  },
  {
    id: "vex",
    title: "VEX Robotics",
    kicker: "Captain, Main Programmer & Driver · 7+ seasons",
    description:
      "I rebuilt our autonomous code from scripted motion to odometry-based position tracking with path-following and path-finding. I was primary driver at the VEX World Championship, where we qualified four times.",
    tags: ["C++", "odometry", "path following", "path finding"],
    scale: "≈ 2 m/s · robots",
    image: {
      src: "/images/vex-robot.jpg",
      alt: "Our VEX competition robot",
    },
    links: { code: "", live: "" },
    codeNote: "Code coming soon.",
    stats: [
      { value: 4, suffix: "×", label: "Worlds qualifier" },
      { value: 80, suffix: "%", label: "avg. win rate" },
    ],
    readout: {
      label: "v ≈ 2 m/s",
      caption: "drivetrain at full tilt",
      v: 2,
    },
  },
  {
    id: "joby",
    title: "JOBY Stock Pitch Builder",
    kicker: "Stock research",
    description:
      "An investment pitch on Joby Aviation, an air-taxi company with no revenue yet. It pulls SEC filings and market data, values the company with a scenario DCF and a reverse DCF, and writes a briefing I can refresh when new data comes in.",
    tags: ["Next.js", "TypeScript", "Recharts", "SEC EDGAR"],
    scale: "≈ 320 km/h · air taxis",
    image: {
      src: "/images/joby.webp",
      alt: "Screenshot of the JOBY Stock Pitch Builder briefing page",
    },
    links: {
      code: "https://github.com/saitheguy-ops/joby-stock-pitch",
      live: "",
    },
    readout: {
      label: "v ≈ 320 km/h",
      caption: "eVTOL air taxi, cruise",
      v: 89,
    },
  },
  {
    id: "finance",
    title: "AI Finance Assistant",
    kicker: "Stock research chat",
    description:
      "A chat app for researching stocks. It shows live quotes, charts and news, and makes paper trades when you ask. Every number comes from a tool call, so it can't make up a price.",
    tags: ["Next.js", "TypeScript", "Claude API", "tool use"],
    scale: "Δt ≈ 1 ms · markets",
    image: {
      src: "/images/finance-assistant.webp",
      alt: "Screenshot of the AI Finance Assistant chat",
    },
    links: {
      code: "https://github.com/saitheguy-ops/ai-finance-assistant",
      live: "",
    },
    readout: {
      label: "Δt ≈ 1 ms",
      caption: "one market-data tick",
      v: 2.0e8,
    },
  },
  {
    id: "sprint",
    title: "Sprint",
    kicker: "A sprint coach",
    description:
      "A sprint coach for staying productive. You pick one task, start a short timer and keep a streak going. I built it because starting is the hard part, and a countdown makes it easier.",
    tags: ["Next.js", "Supabase", "Prisma", "mobile-first"],
    scale: "Δt = 15 min · focus",
    image: {
      src: "/images/sprint.webp",
      alt: "Screenshots of the Sprint focus app",
    },
    links: { code: "https://github.com/saitheguy-ops/sprint", live: "" },
    readout: {
      label: "Δt = 15 min",
      caption: "one sprint, sitting still on purpose",
      v: 0.1,
    },
  },
];

export const researchHeading = "Physics research.";

export const research: Research[] = [
  {
    id: "umbc",
    org: "UMBC",
    role: "Physics Researcher",
    dates: "Feb – Sep 2023",
    title: "Picosecond carriers in CsPbI₃ quantum dots",
    description:
      "We used transient absorption spectroscopy on CsPbI₃ perovskite quantum dots. A pump pulse excites the dots, a delayed white-light probe measures how their absorption changes, and repeating that at different delays shows how fast they relax. We found lifetimes of 1.0, 13.6 and 69 ps with a 470 nm pump, and 53 ps with a 640 nm pump.",
    details: [
      "Pump–probe setup with a motorized delay line",
      "Chirp correction and background subtraction in Surface Xplorer",
      "Plots in Python with pandas, NumPy and Matplotlib",
    ],
    advisors: "Advised by Profs. Rachel Gelfand and Juzar Thingna",
    figure: "decay",
    gallery: [
      {
        src: "/images/umbc/spectra-470nm.webp",
        alt: "Change in absorption vs. wavelength for the three lifetimes found with a 470 nm pump",
        caption: "470 nm pump",
      },
      {
        src: "/images/umbc/spectra-640nm.webp",
        alt: "Change in absorption vs. wavelength for the 53 ps lifetime found with a 640 nm pump",
        caption: "640 nm pump",
      },
      {
        src: "/images/umbc/ta-map.webp",
        alt: "Transient absorption map after chirp correction, wavelength against pump-probe delay",
        caption: "Chirp-corrected TA map",
      },
    ],
    galleryAspect: [4, 3],
    readout: {
      label: "τ ≈ 1–69 ps",
      caption: "carrier lifetimes we measured",
      v: 1.0e5,
    },
  },
  {
    id: "quarknet",
    org: "QuarkNet",
    role: "Student Researcher",
    dates: "Feb – Jun 2024",
    title: "Timing cosmic-ray muons with a QuarkNet detector",
    description:
      "A few classmates and I put together a QuarkNet cosmic-ray detector, four scintillator paddles read out by photomultiplier tubes, and calibrated each one before running our own experiments. From six days of data, we measured the muon lifetime at 2.08 ± 0.06 μs, about 5% under the accepted 2.20 μs. We also ran it through the April 2024 total solar eclipse, when the sky went from afternoon to dusk in a few minutes, shared the flux data with a university in Japan, and presented the work to QuarkNet and Johns Hopkins.",
    details: [
      "Voltage plateau calibration for each PMT",
      "Muon lifetime from an exponential fit to decay times",
      "Flux through the April 2024 eclipse, shared with a university in Japan",
      "Muon speed from time of flight between stacked paddles",
    ],
    figure: "muon",
    gallery: [
      {
        src: "/images/quarknet/detector.webp",
        alt: "Scintillator paddles and photomultiplier tubes wired to the readout board",
        caption: "Paddles and PMTs",
      },
      {
        src: "/images/quarknet/time-of-flight.webp",
        alt: "Detector paddles stacked on a metal cart for the time-of-flight run",
        caption: "Time-of-flight stack",
      },
      {
        src: "/images/quarknet/eclipse-sky.webp",
        alt: "Me watching the sky go dark over a field during the eclipse",
        caption: "Dusk in the afternoon",
      },
      {
        src: "/images/quarknet/eclipse-totality.webp",
        alt: "The Sun's corona during totality on April 8, 2024",
        caption: "Totality, Apr 8 2024",
      },
    ],
    readout: {
      label: "τ = 2.08 μs",
      caption: "muon lifetime we measured",
      v: 2.16e8,
    },
  },
  {
    id: "jhu",
    org: "Johns Hopkins",
    role: "Advanced Physics Research Student",
    dates: "Jul 2024 – Sep 2025",
    title: "Mapping the Milky Way's rotation with a radio telescope",
    description:
      "I mapped the Milky Way's rotation curve with a Small Radio Telescope, using Doppler shifts of the 21-cm hydrogen line. The curve stays flat far from the center, even though visible matter alone says it should drop off. That's evidence for dark matter.",
    details: ["Doppler shifts of the 21-cm H I line", "Rotation curve vs. a Keplerian falloff"],
    figure: "rotation",
    gallery: [
      {
        src: "/images/jhu/spectrum-l30.webp",
        alt: "21-cm hydrogen spectrum toward galactic longitude 30 degrees, with emission out to about +100 km/s",
        caption: "H I spectrum, l = 30°",
      },
      {
        src: "/images/jhu/spectrum-l110.webp",
        alt: "21-cm hydrogen spectrum toward galactic longitude 110 degrees, with peaks at negative velocities",
        caption: "H I spectrum, l = 110°",
      },
    ],
    galleryAspect: [4, 3],
    readout: {
      label: "v ≈ 220 km/s",
      caption: "the Sun's orbit around the galaxy",
      v: 2.2e5,
    },
  },
];

export const leadership = {
  heading: "Leadership & honors",
  roles: [
    { title: "CS Club", detail: "President" },
    {
      title: "Mu Alpha Theta",
      detail: "President · peer tutoring for 400+ students",
    },
    { title: "Varsity Badminton", detail: "Captain" },
  ],
  honors: [
    { title: "JHU Future Scholar", detail: "1 of 10 statewide" },
    { title: "Carson Scholar", detail: "3×" },
    { title: "Chess Team Championship", detail: "Gold, 4×" },
    { title: "Physics Olympics", detail: "Gold" },
  ],
  readout: {
    label: "v ≈ 90 m/s",
    caption: "a badminton smash, off the racquet",
    v: 90,
  } satisfies Readout,
};

export const skills = {
  heading: "Tools",
  groups: [
    {
      label: "languages",
      items: ["Python", "C++", "Java", "SQL", "OCaml", "JavaScript", "HTML/CSS"],
    },
    {
      label: "practice",
      items: ["Git", "ETL / data validation", "data analysis", "Raspberry Pi", "LLMs"],
    },
  ],
  readout: {
    label: "f ≈ 3 GHz",
    caption: "one clock tick ≈ 0.3 ns",
    v: 2.0e8,
  } satisfies Readout,
};

export const contact = {
  heading: "Say hi.",
  body: "Happy to talk about software, physics, robots or markets. Email is the best way to reach me.",
  readout: {
    label: "v ≈ 0.67c",
    caption: "your email, over fiber",
    v: 2.0e8,
  } satisfies Readout,
};

export const footer = {
  note: "Built with Next.js.",
};
