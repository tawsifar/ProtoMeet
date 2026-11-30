// Synthetic demo data. Not real projects, people, events or numbers.
import type { HackathonEntry, MonthlyMetric, Project } from "@/lib/data/types";
import { PHOTO_CREDITS } from "@/lib/reference/photo-credits";

const DHAKA = "Dhaka";

// users[i] is total users for consecutive months ending 2026-10. MAU ratio and revenue are optional.
function series(users: number[], mauRatio = 0.62, revenue: number[] = []): MonthlyMetric[] {
  return users.map((u, i) => {
    const m = 10 - (users.length - 1 - i);
    return {
      month: `2026-${String(m).padStart(2, "0")}`,
      totalUsers: u,
      mau: Math.round(u * mauRatio),
      ...(revenue[i] !== undefined && { revenueBdt: revenue[i] }),
    };
  });
}

function hack(eventName: string, year: number, placement: HackathonEntry["placement"], verified = false): HackathonEntry[] {
  return [{ eventName, year, placement, verified }];
}

type Seed = Omit<Project, "id" | "slug" | "coverSeed" | "outsideDhaka">;

const SEEDS: Seed[] = [
  {
    name: "DokanKhata",
    pitch: "A baki-khata credit ledger for mudi shops that settles dues over bKash.",
    sectors: ["FinTech", "Retail & FMCG"], stage: "Live", district: "Rangpur", isLive: true, hasRepo: true,
    tags: ["Next.js", "PostgreSQL", "bKash API"], openFlags: 0, listedAt: "2026-09-04",
    hackathons: hack("Bay of Bengal Buildathon", 2025, "Winner", true), metrics: series([212, 486, 803, 1247], 0.63), readiness: 74,
  },
  {
    name: "KrishiRadar",
    pitch: "SMS crop-disease alerts for paddy farmers, built on district weather feeds.",
    sectors: ["Agritech", "Climate & Energy"], stage: "Prototype", district: "Bogura", isLive: false, hasRepo: true,
    tags: ["Python", "TensorFlow", "SMS gateway"], openFlags: 0, listedAt: "2026-10-12",
    hackathons: hack("Padma Hack", 2025, "Finalist"), metrics: [], readiness: 41,
  },
  {
    name: "Shohoj Clinic",
    pitch: "Queue tokens and follow-up reminders for upazila health complexes.",
    sectors: ["Health & MedTech", "GovTech & Civic"], stage: "Live", district: "Sylhet", isLive: true, hasRepo: true,
    tags: ["Flutter", "Firebase"], openFlags: 0, listedAt: "2026-08-21",
    hackathons: hack("Sylhet Startup Weekend", 2025, "Runner-up", true), metrics: series([3140, 3982, 4630], 0.61), readiness: 68,
  },
  {
    name: "Porashona Pod",
    pitch: "Offline-first SSC revision packs that sync when a phone finds signal.",
    sectors: ["EdTech", "Social Impact"], stage: "Earning revenue", district: DHAKA, isLive: true, hasRepo: true,
    tags: ["React Native", "SQLite"], openFlags: 0, listedAt: "2026-09-18",
    hackathons: hack("Aethermind", 2026, "Finalist", true), metrics: series([902, 1311, 1688], 0.66, [18400, 27900, 36250]), readiness: 81,
  },
  {
    name: "GhatLink",
    pitch: "Live launch and ferry seat tracking for river routes out of Sadarghat.",
    sectors: ["Logistics & Mobility"], stage: "Demo only", district: "Barishal", isLive: false, hasRepo: false,
    tags: ["Kotlin", "Google Maps"], openFlags: 0, listedAt: "2026-11-02",
    hackathons: hack("Jamuna Datathon", 2026, "Participant"), metrics: [], readiness: 36,
  },
  {
    name: "TantShilpo",
    pitch: "Direct-to-buyer storefronts for Tangail handloom weavers.",
    sectors: ["E-commerce", "Social Impact"], stage: "Earning revenue", district: "Tangail", isLive: true, hasRepo: true,
    tags: ["Next.js", "Tailwind", "SSLCommerz"], openFlags: 0, listedAt: "2026-07-30",
    hackathons: hack("Bay of Bengal Buildathon", 2025, "Winner", true), metrics: series([418, 571, 736], 0.55, [52300, 71850, 94120]), readiness: 77,
  },
  {
    name: "BakiBox",
    pitch: "A digital due-book for neighbourhood grocers, with SMS reminders to customers.",
    sectors: ["FinTech", "Retail & FMCG"], stage: "Prototype", district: "Cumilla", isLive: true, hasRepo: true,
    tags: ["Flutter", "Firebase"], openFlags: 0, listedAt: "2026-10-27",
    hackathons: hack("Padma Hack", 2025, "Participant"), metrics: series([64, 121], 0.7), readiness: 48,
  },
  {
    name: "MeghBarta",
    pitch: "Flood early warnings pushed to community radio and phones in haor villages.",
    sectors: ["Climate & Energy", "Social Impact"], stage: "Live", district: "Sunamganj", isLive: true, hasRepo: true,
    tags: ["Python", "FastAPI", "React"], openFlags: 0, listedAt: "2026-08-09",
    hackathons: hack("Aethermind", 2026, "Runner-up", true), metrics: series([1530, 2210, 2894, 3405], 0.48), readiness: 72,
  },
  {
    name: "RickshawPay",
    pitch: "Tap-to-pay fares for battery rickshaws, settled to drivers every evening.",
    sectors: ["FinTech", "Logistics & Mobility"], stage: "Earning revenue", district: DHAKA, isLive: true, hasRepo: true,
    tags: ["Node.js", "NFC", "PostgreSQL"], openFlags: 3, listedAt: "2026-10-03",
    hackathons: hack("Chattogram Code Sprint", 2025, "Winner"), metrics: series([2100, 3900, 9800, 41200], 0.4), readiness: 52,
  },
  {
    name: "CholoShikhi",
    pitch: "Bangla video lessons on spreadsheets and email for first-job seekers.",
    sectors: ["EdTech"], stage: "Live", district: "Rajshahi", isLive: true, hasRepo: true,
    tags: ["React", "Supabase"], openFlags: 0, listedAt: "2026-09-11",
    hackathons: hack("Rajshahi IT Carnival", 2025, "Finalist"), metrics: series([740, 820, 905], 0.52), readiness: 63,
  },
  {
    name: "SafeNari",
    pitch: "One-tap alert band that shares live location with three trusted contacts.",
    sectors: ["Security & Cybersecurity", "Social Impact"], stage: "Prototype", district: "Chattogram", isLive: false, hasRepo: true,
    tags: ["Kotlin", "Bluetooth LE"], openFlags: 0, listedAt: "2026-11-08",
    hackathons: hack("Aethermind", 2026, "Participant"), metrics: [], readiness: 44,
  },
  {
    name: "DorDam",
    pitch: "Daily wholesale vegetable prices from 40 haats, sent to farmers before they sell.",
    sectors: ["Agritech", "GovTech & Civic"], stage: "Live", district: "Jashore", isLive: true, hasRepo: true,
    tags: ["Next.js", "Scrapy", "SMS gateway"], openFlags: 0, listedAt: "2026-07-14",
    hackathons: hack("Padma Hack", 2025, "Winner", true), metrics: series([5200, 6100, 6850], 0.57), readiness: 70,
  },
  {
    name: "KhabarGhor",
    pitch: "Lunch tiffins from home cooks, delivered to office blocks in Motijheel.",
    sectors: ["Food & Restaurant", "E-commerce"], stage: "Earning revenue", district: DHAKA, isLive: true, hasRepo: true,
    tags: ["Laravel", "MySQL"], openFlags: 0, listedAt: "2026-08-02",
    hackathons: hack("Bay of Bengal Buildathon", 2025, "Finalist"), metrics: series([1200, 1450, 1610], 0.71, [64000, 78500, 90200]), readiness: 75,
  },
  {
    name: "SolarShare Char",
    pitch: "Peer-to-peer solar power sharing between households on char islands.",
    sectors: ["Climate & Energy"], stage: "Prototype", district: "Kurigram", isLive: false, hasRepo: true,
    tags: ["ESP32", "Node.js", "IoT"], openFlags: 0, listedAt: "2026-10-19",
    hackathons: hack("Aethermind", 2026, "Finalist", true), metrics: [], readiness: 39,
  },
  {
    name: "FactoryPulse",
    pitch: "Clip-on sensors that log machine downtime on garment sewing lines.",
    sectors: ["Industry & Automation"], stage: "Demo only", district: "Gazipur", isLive: false, hasRepo: true,
    tags: ["ESP32", "Go", "Grafana"], openFlags: 0, listedAt: "2026-09-26",
    hackathons: hack("Chattogram Code Sprint", 2025, "Runner-up"), metrics: [], readiness: 46,
  },
  {
    name: "NagorikDak",
    pitch: "Photo reports of potholes and waterlogging, routed to the right ward office.",
    sectors: ["GovTech & Civic"], stage: "Live", district: "Khulna", isLive: true, hasRepo: true,
    tags: ["React", "PostGIS"], openFlags: 0, listedAt: "2026-08-28",
    hackathons: hack("Khulna Civic Hack", 2025, "Winner", true), metrics: series([880, 1310, 1720], 0.44), readiness: 66,
  },
  {
    name: "PhishGuard BD",
    pitch: "Flags Bangla phishing SMS before the user taps the link.",
    sectors: ["Security & Cybersecurity"], stage: "Live", district: DHAKA, isLive: true, hasRepo: true,
    tags: ["Python", "scikit-learn", "Android"], openFlags: 1, listedAt: "2026-10-06",
    hackathons: hack("Aethermind", 2026, "Participant"), metrics: series([3300, 3410], 0.5), readiness: 49,
  },
  {
    name: "GaanGhor",
    pitch: "Royalty tracking for independent Bangla musicians across streaming apps.",
    sectors: ["Media & Entertainment"], stage: "Idea", district: DHAKA, isLive: false, hasRepo: false,
    tags: [], openFlags: 0, listedAt: "2026-11-15",
    hackathons: hack("Jamuna Datathon", 2026, "Participant"), metrics: [], readiness: 18,
  },
  {
    name: "DevDesh",
    pitch: "Compiler errors and docs explained in Bangla, inside the student's editor.",
    sectors: ["Developer Tools", "EdTech"], stage: "Live", district: "Sylhet", isLive: true, hasRepo: true,
    tags: ["TypeScript", "VS Code API"], openFlags: 0, listedAt: "2026-09-07",
    hackathons: hack("Sylhet Startup Weekend", 2025, "Finalist"), metrics: series([410, 690, 1020], 0.59), readiness: 58,
  },
  {
    name: "AmarAmbulance",
    pitch: "Dispatch board that finds the nearest free ambulance for district hospitals.",
    sectors: ["Health & MedTech", "Logistics & Mobility"], stage: "Prototype", district: "Mymensingh", isLive: false, hasRepo: true,
    tags: ["Flutter", "OSRM"], openFlags: 1, listedAt: "2026-10-22",
    hackathons: hack("Padma Hack", 2025, "Runner-up"), metrics: [], readiness: 42,
  },
  {
    name: "MachhLink",
    pitch: "Pond-to-restaurant orders for fish farmers around Khulna.",
    sectors: ["Agritech", "E-commerce"], stage: "Live", district: "Khulna", isLive: true, hasRepo: true,
    tags: ["Next.js", "Firebase"], openFlags: 0, listedAt: "2026-09-29",
    hackathons: hack("Bay of Bengal Buildathon", 2025, "Participant"), metrics: series([150, 260, 420], 0.68), readiness: 55,
  },
  {
    name: "PoshuDoctor",
    pitch: "Video consults with vets for cattle and goat farmers.",
    sectors: ["Agritech", "Health & MedTech"], stage: "Paused", district: "Sirajganj", isLive: false, hasRepo: true,
    tags: ["React Native", "WebRTC"], openFlags: 0, listedAt: "2026-06-17",
    hackathons: hack("Rajshahi IT Carnival", 2025, "Winner"), metrics: series([600, 540, 480], 0.35), readiness: 37,
  },
  {
    name: "ShishuPusti",
    pitch: "Child growth tracker for community health workers that works without signal.",
    sectors: ["Health & MedTech", "Social Impact"], stage: "Prototype", district: "Rangamati", isLive: false, hasRepo: true,
    tags: ["PWA", "IndexedDB"], openFlags: 0, listedAt: "2026-11-01",
    hackathons: hack("Aethermind", 2026, "Finalist"), metrics: [], readiness: 45,
  },
  {
    name: "LoanLens",
    pitch: "Repayment calendar for microfinance field officers.",
    sectors: ["FinTech"], stage: "Demo only", district: "Noakhali", isLive: false, hasRepo: false,
    tags: ["Vue", "Firebase"], openFlags: 0, listedAt: "2026-11-11",
    hackathons: hack("Chattogram Code Sprint", 2025, "Participant"), metrics: [], readiness: 22,
  },  // Second batch (Nov 2026): fills thin sectors, stages, divisions and events so every Browse filter has results.
  {
    name: "LoomSense",
    pitch: "Clip-on sensors that report power-loom downtime to the floor manager's phone.",
    sectors: ["Industry & Automation"], stage: "Live", district: "Narayanganj", isLive: true, hasRepo: true,
    tags: ["ESP32", "MQTT", "Grafana"], openFlags: 0, listedAt: "2026-08-28",
    hackathons: hack("Bay of Bengal Buildathon", 2025, "Runner-up", true), metrics: series([42, 77, 118], 0.92), readiness: 66,
  },
  {
    name: "JuteGrade",
    pitch: "Camera-based grading of raw jute fibre at mill gates, so farmers get paid by quality.",
    sectors: ["Industry & Automation", "Agritech"], stage: "Prototype", district: "Faridpur", isLive: false, hasRepo: true,
    tags: ["Python", "OpenCV", "Raspberry Pi"], openFlags: 0, listedAt: "2026-10-19",
    hackathons: hack("Padma Hack", 2025, "Runner-up"), metrics: [], readiness: 47,
  },
  {
    name: "KarkhanaSafe",
    pitch: "Anonymous safety-hazard reports from factory floors, routed to compliance officers.",
    sectors: ["Industry & Automation", "Social Impact"], stage: "Idea", district: "Chattogram", isLive: false, hasRepo: false,
    tags: ["Figma"], openFlags: 0, listedAt: "2026-11-20",
    hackathons: hack("Aethermind", 2026, "Finalist", true), metrics: [], readiness: 18,
  },
  {
    name: "BhattaWatch",
    pitch: "Satellite and sensor map of brick-kiln smoke for district environment offices.",
    sectors: ["Climate & Energy", "Industry & Automation"], stage: "Demo only", district: "Munshiganj", isLive: false, hasRepo: true,
    tags: ["Python", "Sentinel-2", "Leaflet"], openFlags: 0, listedAt: "2026-09-30",
    hackathons: hack("Jamuna Datathon", 2026, "Winner", true), metrics: [], readiness: 55,
  },
  {
    name: "Golpo Station",
    pitch: "Bangla audio stories and podcasts for commuters, with offline downloads.",
    sectors: ["Media & Entertainment", "EdTech"], stage: "Earning revenue", district: DHAKA, isLive: true, hasRepo: true,
    tags: ["Next.js", "HLS", "SSLCommerz"], openFlags: 0, listedAt: "2026-07-22",
    hackathons: hack("Chattogram Code Sprint", 2025, "Winner", true), metrics: series([2600, 3900, 5400], 0.58, [21000, 33500, 47800]), readiness: 79,
  },
  {
    name: "JatraLive",
    pitch: "Ticket booking for jatra and folk-theatre troupes touring district towns.",
    sectors: ["Media & Entertainment", "E-commerce"], stage: "Paused", district: "Kushtia", isLive: false, hasRepo: true,
    tags: ["Laravel", "MySQL"], openFlags: 0, listedAt: "2026-06-15",
    hackathons: hack("Khulna Civic Hack", 2025, "Finalist"), metrics: series([380, 410, 290], 0.4), readiness: 34,
  },
  {
    name: "Mela Map",
    pitch: "Stall maps, show times and lost-and-found for Boishakhi and district fairs.",
    sectors: ["Other", "Media & Entertainment"], stage: "Live", district: "Dinajpur", isLive: true, hasRepo: true,
    tags: ["Flutter", "Firebase", "Google Maps"], openFlags: 0, listedAt: "2026-10-06",
    hackathons: hack("Rajshahi IT Carnival", 2025, "Winner", true), metrics: series([4100, 6900], 0.35), readiness: 58,
  },
  {
    name: "Rannaghor POS",
    pitch: "Ordering and kitchen display for small biryani and kacchi restaurants.",
    sectors: ["Food & Restaurant"], stage: "Live", district: "Chattogram", isLive: true, hasRepo: true,
    tags: ["React Native", "Node.js"], openFlags: 0, listedAt: "2026-09-07",
    hackathons: hack("Chattogram Code Sprint", 2025, "Runner-up", true), metrics: series([640, 910, 1180], 0.6), readiness: 64,
  },
  {
    name: "HaatFresh",
    pitch: "Next-morning wholesale produce for restaurants, bought at Karwan Bazar overnight.",
    sectors: ["Food & Restaurant", "Retail & FMCG"], stage: "Earning revenue", district: DHAKA, isLive: true, hasRepo: true,
    tags: ["Next.js", "PostgreSQL"], openFlags: 0, listedAt: "2026-08-14",
    hackathons: hack("Padma Hack", 2025, "Finalist"), metrics: series([150, 210, 265], 0.8, [118000, 164000, 201500]), readiness: 69,
  },
  {
    name: "Khaddo Nirapod",
    pitch: "Hygiene ratings for street-food stalls, collected by trained student inspectors.",
    sectors: ["Food & Restaurant", "GovTech & Civic"], stage: "Prototype", district: "Jamalpur", isLive: false, hasRepo: true,
    tags: ["Kotlin", "Supabase"], openFlags: 0, listedAt: "2026-11-05",
    hackathons: hack("Mymensingh Hack Night", 2026, "Winner"), metrics: [], readiness: 43,
  },
  {
    name: "AkkhorKit",
    pitch: "Open-source Bangla tokenizer, spell-checker and transliteration for developers.",
    sectors: ["Developer Tools"], stage: "Live", district: DHAKA, isLive: true, hasRepo: true,
    tags: ["Rust", "Python", "WebAssembly"], openFlags: 0, listedAt: "2026-07-10",
    hackathons: hack("Aethermind", 2026, "Runner-up", true), metrics: series([820, 1340, 2015], 0.44), readiness: 73,
  },
  {
    name: "PaySandbox BD",
    pitch: "A local sandbox that mimics bKash, Nagad and SSLCommerz callbacks for testing.",
    sectors: ["Developer Tools", "FinTech"], stage: "Demo only", district: "Sylhet", isLive: false, hasRepo: true,
    tags: ["Go", "Docker"], openFlags: 0, listedAt: "2026-10-24",
    hackathons: hack("Sylhet Startup Weekend", 2025, "Finalist"), metrics: [], readiness: 39,
  },
  {
    name: "ShikhoCode",
    pitch: "Browser coding exercises in Bangla for school and madrasa students.",
    sectors: ["EdTech", "Developer Tools"], stage: "Archived", district: "Pabna", isLive: false, hasRepo: true,
    tags: ["Django", "PostgreSQL"], openFlags: 0, listedAt: "2026-03-12",
    hackathons: hack("Rajshahi IT Carnival", 2024, "Participant"), metrics: series([310, 260, 140], 0.3), readiness: 21,
  },
  {
    name: "SIMShield",
    pitch: "Warns mobile-wallet users when their SIM is swapped, before money can move.",
    sectors: ["Security & Cybersecurity", "FinTech"], stage: "Prototype", district: DHAKA, isLive: false, hasRepo: true,
    tags: ["Kotlin", "Node.js"], openFlags: 0, listedAt: "2026-10-30",
    hackathons: hack("Aethermind", 2026, "Finalist", true), metrics: [], readiness: 51,
  },
  {
    name: "ScamCheck BD",
    pitch: "Check a Facebook seller's number against scam reports before you pay.",
    sectors: ["Security & Cybersecurity", "E-commerce"], stage: "Live", district: "Cumilla", isLive: true, hasRepo: true,
    tags: ["Next.js", "Redis"], openFlags: 0, listedAt: "2026-09-26",
    hackathons: hack("Chattogram Code Sprint", 2025, "Finalist"), metrics: series([3300, 5200, 7900], 0.37), readiness: 60,
  },
  {
    name: "ShelfScan",
    pitch: "Photo shelf audits for FMCG sales reps, counting facings on the phone.",
    sectors: ["Retail & FMCG"], stage: "Live", district: "Narsingdi", isLive: true, hasRepo: true,
    tags: ["Flutter", "TensorFlow Lite"], openFlags: 0, listedAt: "2026-08-19",
    hackathons: hack("Jamuna Datathon", 2026, "Runner-up", true), metrics: series([95, 160, 240], 0.9), readiness: 62,
  },
  {
    name: "MudiStock",
    pitch: "Group ordering so village grocers can buy from distributors at wholesale prices.",
    sectors: ["Retail & FMCG", "E-commerce"], stage: "Idea", district: "Thakurgaon", isLive: false, hasRepo: false,
    tags: ["Figma"], openFlags: 0, listedAt: "2026-11-22",
    hackathons: hack("Padma Hack", 2025, "Participant"), metrics: [], readiness: 15,
  },
  {
    name: "GhorKhoj",
    pitch: "Verified mess and sublet listings for students near public universities.",
    sectors: ["Other"], stage: "Live", district: "Mymensingh", isLive: true, hasRepo: true,
    tags: ["Next.js", "Supabase", "Mapbox"], openFlags: 0, listedAt: "2026-09-15",
    hackathons: hack("Mymensingh Hack Night", 2026, "Runner-up"), metrics: series([1450, 2300, 3100], 0.5), readiness: 57,
  },
  {
    name: "TruckSathi",
    pitch: "Return-trip loads for mango and vegetable trucks leaving the north-west.",
    sectors: ["Logistics & Mobility", "Agritech"], stage: "Earning revenue", district: "Chapainawabganj", isLive: true, hasRepo: true,
    tags: ["Node.js", "React Native", "PostgreSQL"], openFlags: 0, listedAt: "2026-07-05",
    hackathons: hack("Rajshahi IT Carnival", 2025, "Runner-up", true), metrics: series([520, 690, 880], 0.66, [42000, 58500, 73400]), readiness: 71,
  },
  {
    name: "DhanGola",
    pitch: "Warehouse receipts so haor farmers can store paddy and borrow against it.",
    sectors: ["Agritech", "FinTech"], stage: "Idea", district: "Netrokona", isLive: false, hasRepo: false,
    tags: ["Figma"], openFlags: 0, listedAt: "2026-11-18",
    hackathons: hack("Mymensingh Hack Night", 2026, "Participant"), metrics: [], readiness: 20,
  },
  {
    name: "NodiNet",
    pitch: "LoRa water-level sensors that trigger cyclone-shelter alerts in coastal unions.",
    sectors: ["Climate & Energy", "GovTech & Civic"], stage: "Prototype", district: "Patuakhali", isLive: false, hasRepo: true,
    tags: ["LoRa", "Python", "SMS gateway"], openFlags: 0, listedAt: "2026-10-15",
    hackathons: hack("Barishal Riverhack", 2026, "Winner", true), metrics: [], readiness: 49,
  },
  {
    name: "IlishTrace",
    pitch: "QR traceability for hilsa catches, from Bhola landing ghats to Dhaka buyers.",
    sectors: ["Agritech", "E-commerce"], stage: "Live", district: "Bhola", isLive: true, hasRepo: true,
    tags: ["Next.js", "QR codes"], openFlags: 0, listedAt: "2026-08-25",
    hackathons: hack("Barishal Riverhack", 2026, "Runner-up"), metrics: series([260, 480, 730], 0.5), readiness: 56,
  },
  {
    name: "Kaajer Lok",
    pitch: "Book verified electricians, plumbers and masons by the hour in district towns.",
    sectors: ["Other", "Social Impact"], stage: "Live", district: "Sherpur", isLive: true, hasRepo: true,
    tags: ["Laravel", "Vue"], openFlags: 0, listedAt: "2026-10-10",
    hackathons: hack("Mymensingh Hack Night", 2026, "Finalist"), metrics: series([900, 1500], 0.6), readiness: 46,
  },
  {
    name: "ChaKhata",
    pitch: "Daily plucking weights and wage slips for tea-garden workers, in their own language.",
    sectors: ["Agritech", "Social Impact"], stage: "Demo only", district: "Moulvibazar", isLive: false, hasRepo: false,
    tags: ["Flutter"], openFlags: 0, listedAt: "2026-11-09",
    hackathons: hack("Sylhet Startup Weekend", 2025, "Participant"), metrics: [], readiness: 30,
  },
];

export const PROJECTS: Project[] = SEEDS.map((s, i) => {
  const slug = s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return { ...s, id: `p${String(i + 1).padStart(2, "0")}`, slug, coverSeed: slug, cover: PHOTO_CREDITS[slug] && `/images/covers/${slug}.jpg`, outsideDhaka: s.district !== DHAKA };
});

export const PROMOTED_SLUGS = ["porashona-pod", "meghbarta"];
