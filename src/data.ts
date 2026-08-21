/* AQUA mock data layer — a client-side stand-in for the Prisma models
   (User, Post, Comment, Relationship, Community, WikiArticle, Book, Product,
   Store, Campaign, AnalyticsEvent, Notification, Conversation, Wallet…) */

export const IMG = {
  reef: "https://image.qwenlm.ai/generated-images/3fcddbc0-a341-4ea5-8e07-5fb27a142670/_result.png",
  lake: "https://image.qwenlm.ai/generated-images/18a91533-0507-4a72-b827-ea896b62e3e9/_result.png",
  vessel: "https://image.qwenlm.ai/generated-images/48788a22-ce57-431a-8597-70d07be3cf7f/_result.png",
  bottle: "https://image.qwenlm.ai/generated-images/4859c8c0-c766-4fff-878c-f90a7403d131/_result.png",
  city: "https://image.qwenlm.ai/generated-images/a9655875-ad77-4240-8054-58df95027350/_result.png",
  drop: "https://image.qwenlm.ai/generated-images/140eb479-5a9a-49be-98bb-2db98afc3160/_result.png",
};

/* ---------------- people ---------------- */
export interface User {
  id: string;
  name: string;
  handle: string;
  role: string;
  bio: string;
  hue: [string, string]; // avatar gradient
  followers: number;
  following: number;
  verified?: boolean;
  focus: string;
  cover?: string;
}

export const ME = "u1";

export const USERS: User[] = [
  { id: "u1", name: "Marina Costa", handle: "marina", role: "Product Lead, AQUA", bio: "Building the layer where relationships live. Diver, reader, map-maker.", hue: ["#0077b6", "#00b4d8"], followers: 12840, following: 903, verified: true, focus: "Infrastructure", cover: IMG.lake },
  { id: "u2", name: "Teo Lindqvist", handle: "teo", role: "Ocean Data Scientist", bio: "Turning sensor noise into signal. 4,000 dives and counting.", hue: ["#02639a", "#48cae4"], followers: 8312, following: 411, verified: true, focus: "Science", cover: IMG.reef },
  { id: "u3", name: "Amara Diallo", handle: "amara", role: "Independent Bookseller", bio: "Curating shelves from Dakar to Lisbon. Ask me about small presses.", hue: ["#05507d", "#90e0ef"], followers: 22109, following: 1204, focus: "Books", cover: IMG.city },
  { id: "u4", name: "Kenji Watanabe", handle: "kenji", role: "Documentary Filmmaker", bio: "Filming the blue economy, one coastline at a time.", hue: ["#083f61", "#00b4d8"], followers: 45230, following: 377, verified: true, focus: "Film", cover: IMG.vessel },
  { id: "u5", name: "Sofia Marchetti", handle: "sofia", role: "Sound Designer", bio: "Field recordings from tide pools to train stations.", hue: ["#2188c6", "#ade4f2"], followers: 6719, following: 512, focus: "Music", cover: IMG.drop },
  { id: "u6", name: "Noah Bergström", handle: "noah", role: "Commerce Strategist", bio: "Unifying storefronts so makers can just make.", hue: ["#0096c7", "#caf0f8"], followers: 9874, following: 655, focus: "Commerce" },
  { id: "u7", name: "Priya Raman", handle: "priya", role: "Wiki Editor-in-Chief", bio: "Citations or it didn't happen. Keeper of the popular canon.", hue: ["#0277a8", "#90e0ef"], followers: 15422, following: 890, verified: true, focus: "Knowledge", cover: IMG.lake },
  { id: "u8", name: "Jonas Keller", handle: "jonas", role: "Event Producer", bio: "If it happens near water, I probably staged it.", hue: ["#4ba7db", "#062a42"], followers: 4310, following: 289, focus: "Events" },
  { id: "u9", name: "Lena Okafor", handle: "lena", role: "Growth Analyst", bio: "Charts that tell the truth. CTR whisperer.", hue: ["#00b4d8", "#05507d"], followers: 7150, following: 342, focus: "Analytics", cover: IMG.city },
  { id: "u10", name: "Rui Almeida", handle: "rui", role: "Live Streamer", bio: "Broadcasting research vessels and reef cams, 24/7.", hue: ["#02639a", "#ade4f2"], followers: 31870, following: 154, verified: true, focus: "Live", cover: IMG.vessel },
];

export const userById = (id: string) => USERS.find((u) => u.id === id)!;

/* ---------------- posts ---------------- */
export interface Comment { id: string; author: string; text: string; time: string }

export interface Post {
  id: string;
  author: string;
  time: string;
  kind: "text" | "photo" | "poll" | "product" | "book" | "article" | "music" | "live" | "repost" | "external";
  text: string;
  module?: string;
  image?: string;
  tall?: boolean;
  poll?: { question: string; options: string[]; votes: number[] };
  product?: { name: string; price: number; store: string; image: string };
  book?: { title: string; author: string; pages: number; tint: [string, string]; rating: number };
  article?: { title: string; source: string; read: string; category: string };
  track?: { title: string; artist: string; length: string; plays: string };
  live?: { title: string; viewers: number; image: string; tag: string };
  repostOf?: { author: string; text: string };
  external?: { title: string; domain: string; via: string };
  likes: number;
  comments: Comment[];
  reposts: number;
  views: string;
  tags: string[];
}

export const POSTS: Post[] = [
  {
    id: "p1", author: "u2", time: "12m", kind: "photo", module: "Photos",
    text: "Morning survey at Cedar Reef. Visibility 30m, coral cover up 4% year over year. The graph is finally bending the right way. #oceandata #restoration",
    image: IMG.reef, likes: 1284, reposts: 213, views: "48.2K", tags: ["oceandata", "restoration"],
    comments: [
      { id: "c1", author: "u7", text: "This belongs in the popular wiki — submitting it as a source.", time: "9m" },
      { id: "c2", author: "u5", text: "The light in this is unreal. Print it.", time: "4m" },
    ],
  },
  {
    id: "p2", author: "u1", time: "38m", kind: "text", module: "Infrastructure",
    text: "A simple idea keeps guiding AQUA: store relationships, not possessions. Your audience, your store, your articles — they stay where you built them. We just remember how everything connects. Writing up the architecture notes this week.",
    likes: 942, reposts: 301, views: "31.7K", tags: ["infrastructure", "socialgraph"],
    comments: [{ id: "c3", author: "u6", text: "The connected-stores graph is the best part. One inventory, six platforms.", time: "21m" }],
  },
  {
    id: "p3", author: "u3", time: "1h", kind: "poll", module: "Community",
    text: "Settling a shop debate: how do you decide what to shelve next?",
    poll: { question: "What should drive next month's shelf?", options: ["Reader requests", "Award longlists", "Small-press deep dives", "Staff wildcards"], votes: [342, 218, 451, 289] },
    likes: 512, reposts: 74, views: "19.4K", tags: ["books", "community"],
    comments: [{ id: "c4", author: "u8", text: "Staff wildcards produced my two favourite events last year.", time: "40m" }],
  },
  {
    id: "p4", author: "u6", time: "2h", kind: "product", module: "Marketplace",
    text: "The Tide Bottle v2 just landed in the unified shop — insulated 24h, 1% to reef restoration. Synced from Shopify, Wix and Mercado Libre in one listing.",
    product: { name: "Tide Bottle v2 · 750ml", price: 34, store: "North Current Supply", image: IMG.bottle },
    likes: 703, reposts: 96, views: "27.1K", tags: ["marketplace", "sustainable"],
    comments: [{ id: "c5", author: "u2", text: "Bought one. The matte finish survives a dive bag.", time: "1h" }],
  },
  {
    id: "p5", author: "u7", time: "3h", kind: "article", module: "Wiki",
    text: "New in the popular wiki: “How tidal turbines actually work”, fully sourced, three versions peer-reviewed this week. History tab is live — every edit is a citation.",
    article: { title: "How tidal turbines actually work", source: "AQUA Wiki · Popular", read: "8 min", category: "Energy" },
    likes: 634, reposts: 187, views: "24.9K", tags: ["wiki", "energy"],
    comments: [],
  },
  {
    id: "p6", author: "u5", time: "4h", kind: "music", module: "Music",
    text: "Field recording session → finished track. “Low Tide Choir” mixed entirely from hydrophone stems recorded off the Azores.",
    track: { title: "Low Tide Choir", artist: "Sofia Marchetti", length: "4:12", plays: "182K" },
    likes: 892, reposts: 141, views: "36.0K", tags: ["music", "fieldrecording"],
    comments: [{ id: "c6", author: "u10", text: "Using this as the bed for tonight's stream intro.", time: "2h" }],
  },
  {
    id: "p7", author: "u10", time: "5h", kind: "live", module: "Live",
    text: "We are live from the research vessel Meridian — ROV descent to the seamount begins in minutes. Teo is on comms.",
    live: { title: "ROV descent · Meridian Seamount", viewers: 3412, image: IMG.vessel, tag: "Science" },
    likes: 1531, reposts: 402, views: "91.3K", tags: ["live", "expedition"],
    comments: [{ id: "c7", author: "u4", text: "Shot a segment with this crew last month — best run in the fleet.", time: "3h" }],
  },
  {
    id: "p8", author: "u4", time: "6h", kind: "repost", module: "Film",
    repostOf: { author: "u2", text: "We published the full sensor methodology behind the reef recovery graphs. Reproducible, open, boring on purpose." },
    text: "Reposting because “boring on purpose” is the highest compliment methodology can get.",
    likes: 388, reposts: 59, views: "12.8K", tags: ["openscience"],
    comments: [],
  },
  {
    id: "p9", author: "u9", time: "7h", kind: "text", module: "Analytics",
    text: "Weekly insight from the event graph: reading time on certified wiki articles is 2.4× the platform average, and 38% of those readers convert to follows. Knowledge is the best growth channel we have. #analytics",
    likes: 466, reposts: 118, views: "17.5K", tags: ["analytics", "growth"],
    comments: [{ id: "c8", author: "u3", text: "Matches what we see on the book side — depth sells.", time: "5h" }],
  },
  {
    id: "p10", author: "u1", time: "8h", kind: "photo", module: "Photos",
    text: "The city that approved the seawall garden. Infrastructure as habitat. Shot on the harbor line this morning.",
    image: IMG.city, tall: false, likes: 1102, reposts: 240, views: "40.6K", tags: ["cities", "climate"],
    comments: [{ id: "c9", author: "u8", text: "Hosting a walk-through here for the next community meetup.", time: "6h" }],
  },
  {
    id: "p11", author: "u3", time: "9h", kind: "book", module: "Books",
    text: "Staff pick of the week. 212 pages you will underline until the spine gives out.",
    book: { title: "The Salt Archive", author: "Iris Halloran", pages: 212, tint: ["#05507d", "#00b4d8"], rating: 4.8 },
    likes: 758, reposts: 132, views: "28.3K", tags: ["books", "staffpick"],
    comments: [{ id: "c10", author: "u7", text: "Referenced in two popular articles this week already.", time: "7h" }],
  },
  {
    id: "p12", author: "u6", time: "10h", kind: "external", module: "Commerce",
    text: "Our Wix storefront just synced 1,204 SKUs into the AQUA product graph. One catalog, every channel, zero copy-paste.",
    external: { title: "Spring catalog — 1,204 SKUs synced", domain: "northcurrent.shop", via: "Wix" },
    likes: 344, reposts: 61, views: "11.2K", tags: ["commerce", "sync"],
    comments: [],
  },
  {
    id: "p13", author: "u5", time: "12h", kind: "photo", module: "Photos",
    text: "Macro study №7 — one droplet, one whole ocean inside it. Printed at A2 for the harbor gallery show.",
    image: IMG.drop, tall: true, likes: 987, reposts: 176, views: "33.9K", tags: ["macro", "gallery"],
    comments: [{ id: "c11", author: "u4", text: "Opening shot material. Name your price.", time: "9h" }],
  },
  {
    id: "p14", author: "u2", time: "14h", kind: "text", module: "Science",
    text: "PSA for anyone publishing sensor data here: attach the calibration file to the article version. Future-you — and every citing paper — will say thanks. Certification queue is fast this week.",
    likes: 421, reposts: 97, views: "14.1K", tags: ["openscience", "wiki"],
    comments: [],
  },
];

/* infinite-scroll variation pool */
export const FEED_LOOP_AUTHORS = ["u4", "u7", "u9", "u5", "u8", "u3", "u10", "u6"];
export const FEED_LOOP_TEXTS = [
  "Small update, big graph: connected three more community archives to the event pipeline today. History keeps getting heavier in the best way.",
  "Spent the afternoon annotating the coastline dataset with the wiki crew. 340 new citations, zero paywalls.",
  "Reminder that your AQUA wallet settles creator tips in under a minute. Checked the ledger myself — it's boringly reliable.",
  "New audience insight: evening readers finish 2.1× more long-form than morning readers. Schedule accordingly.",
  "The marketplace team shipped affiliate links for connected stores. Makers keep their margins, we keep the graph honest.",
  "Field note: a quiet harbor at 6am sounds exactly like the track Sofia mixed last month. Art imitates hydrophones.",
];

/* ---------------- trending / topics ---------------- */
export interface Topic { tag: string; posts: string; delta: string; spark: number[] }
export const TOPICS: Topic[] = [
  { tag: "oceandata", posts: "12.4K", delta: "+38%", spark: [3, 5, 4, 7, 6, 9, 12] },
  { tag: "socialgraph", posts: "8.9K", delta: "+21%", spark: [4, 4, 6, 5, 8, 7, 9] },
  { tag: "tidalenergy", posts: "6.1K", delta: "+54%", spark: [2, 3, 3, 5, 7, 8, 12] },
  { tag: "smallpress", posts: "4.7K", delta: "+12%", spark: [5, 4, 4, 6, 5, 7, 7] },
  { tag: "reefcams", posts: "3.8K", delta: "+9%", spark: [3, 4, 3, 4, 6, 5, 6] },
];

/* ---------------- wiki ---------------- */
export interface WikiArticle {
  id: string;
  kind: "scientific" | "popular";
  title: string;
  summary: string;
  institution?: string;
  authors: string[];
  review: "Certified" | "In review" | "Community edited";
  version: string;
  citations: number;
  tags: string[];
  category: string;
  updated: string;
  sections: { h: string; body: string }[];
  references: string[];
  history: { v: string; note: string; by: string; when: string }[];
}

export const WIKI: WikiArticle[] = [
  {
    id: "w1", kind: "scientific", title: "Acoustic telemetry of reef fish recovery zones",
    summary: "A 36-month telemetry study across 14 recovery zones shows acoustic activity returning to baseline 2.3× faster where substrate complexity was restored first.",
    institution: "Institute for Coastal Systems", authors: ["T. Lindqvist", "M. Ferreira", "A. Sato"],
    review: "Certified", version: "v3.2", citations: 187, tags: ["telemetry", "restoration"], category: "Marine Biology", updated: "2d",
    sections: [
      { h: "Abstract", body: "We tracked 1,120 tagged individuals across 14 recovery zones using a fixed acoustic array. Zones with restored substrate complexity recovered acoustic diversity 2.3× faster than controls, with the strongest signal in the 2–6 kHz band associated with damselfish and wrasse activity." },
      { h: "Method", body: "Arrays logged presence every 30 seconds for 36 months. Indices were normalized against pre-degradation baselines archived in the AQUA event graph, allowing cross-site comparison without raw-data transfer." },
      { h: "Findings", body: "Complexity-first restoration outperformed stocking-first strategies in 12 of 14 zones. Night acoustic richness correlated with juvenile survival (r = 0.71)." },
    ],
    references: ["Ferreira et al., 2023 — Substrate budgets", "AQUA Event Graph Whitepaper", "Sato & Klein, 2022 — Acoustic baselines"],
    history: [
      { v: "v3.2", note: "Added night-richness correlation table", by: "T. Lindqvist", when: "2d" },
      { v: "v3.1", note: "Corrected array calibration constants", by: "A. Sato", when: "3w" },
      { v: "v3.0", note: "Peer review round 2 certified", by: "Review Board", when: "2mo" },
    ],
  },
  {
    id: "w2", kind: "scientific", title: "Latency economics of edge-rendered social graphs",
    summary: "Edge-rendered relationship reads cut p95 latency from 340ms to 61ms while keeping write consistency intact across nine regions.",
    institution: "AQUA Research Group", authors: ["M. Costa", "L. Okafor"],
    review: "Certified", version: "v2.0", citations: 94, tags: ["infrastructure", "edge"], category: "Systems", updated: "5d",
    sections: [
      { h: "Abstract", body: "Relationship graphs are read-heavy: 98.6% of queries in our event sample were reads of edges, not content. Replicating edges — not content — to the edge yields p95 reads of 61ms with a single global write ledger." },
      { h: "Architecture", body: "Identities, relationships, metadata and permissions replicate to 34 edge nodes. Content remains where owners host it; AQUA stores only references and interaction events." },
      { h: "Results", body: "Cross-region follower reads stay under 80ms at 99.9% availability; storage cost scales with graph size, not media volume." },
    ],
    references: ["AQUA Infrastructure Notes, ch. 4", "Okafor, 2024 — Event sampling at scale", "Edge replication field manual"],
    history: [
      { v: "v2.0", note: "Added nine-region measurements", by: "L. Okafor", when: "5d" },
      { v: "v1.4", note: "Rewrote consistency section", by: "M. Costa", when: "1mo" },
    ],
  },
  {
    id: "w3", kind: "scientific", title: "Tidal turbine arrays and sediment transport",
    summary: "Array-scale modeling shows sediment plume displacement stays within natural variance at spacing ratios above 4.2 rotor diameters.",
    institution: "North Atlantic Energy Lab", authors: ["P. Raman (ed.)", "J. Brandt", "K. Watanabe"],
    review: "In review", version: "v1.3", citations: 41, tags: ["energy", "modeling"], category: "Energy", updated: "1w",
    sections: [
      { h: "Abstract", body: "We modeled 220 array configurations against 12 years of bathymetric surveys. Plume displacement remains inside natural variance when rotor spacing exceeds 4.2 diameters, independent of turbine brand." },
      { h: "Caveats", body: "Models assume cohesive sediment fractions below 18%. Gravel-bed sites require separate validation currently in review." },
    ],
    references: ["Brandt, 2023 — Bathymetric archive", "Energy Lab annual, vol. 11"],
    history: [{ v: "v1.3", note: "Expanded caveats after reviewer 2", by: "J. Brandt", when: "1w" }],
  },
  {
    id: "w4", kind: "popular", title: "How tidal turbines actually work",
    summary: "The plain-language guide to underwater windmills — why they spin slowly, where the energy goes, and what the seabed thinks about it.",
    authors: ["Priya Raman"], review: "Community edited", version: "v7", citations: 0,
    tags: ["energy", "explainer"], category: "Energy", updated: "2d",
    sections: [
      { h: "The short version", body: "Tides push water the way wind pushes air. Turbines catch that push with fat, slow blades — around 12 rpm — because water is 800× denser than air and doesn't need to be convinced twice." },
      { h: "Where the power goes", body: "Each array feeds a converter on shore, usually within 8 km. A single well-sited array powers roughly 30,000 homes without ever burning anything or making much noise." },
      { h: "What the seabed thinks", body: "Mostly: nothing changes. The linked scientific article on sediment transport shows plume effects stay inside natural variance at sensible spacing." },
    ],
    references: ["Brandt & Watanabe — sediment study (linked)", "Community photo set: Orkney array"],
    history: [
      { v: "v7", note: "Rewrote intro after reader feedback", by: "P. Raman", when: "2d" },
      { v: "v6", note: "Added seabed section", by: "community", when: "3w" },
    ],
  },
  {
    id: "w5", kind: "popular", title: "The quiet history of lighthouse keepers' libraries",
    summary: "From traveling book boxes to the first inter-island lending network — how keepers built a social graph a century early.",
    authors: ["Amara Diallo"], review: "Community edited", version: "v4", citations: 0,
    tags: ["books", "history"], category: "Culture", updated: "6d",
    sections: [
      { h: "Book boxes at sea", body: "In the 1870s, lighthouse services began rotating sealed book boxes between stations quarterly. Keepers annotated margins, and the next keeper answered — an asynchronous book club at the edge of the map." },
      { h: "A graph before graphs", body: "The lending ledgers survive: who read what, who recommended what to whom. Digitized into the AQUA wiki, they form one of the oldest relationship datasets we host." },
    ],
    references: ["Maritime Archive, ledger scans 1874–1911", "Diallo — Small shelves, long distances"],
    history: [{ v: "v4", note: "Linked digitized ledgers", by: "A. Diallo", when: "6d" }],
  },
  {
    id: "w6", kind: "popular", title: "Why your feed feels different when it stores relationships",
    summary: "An explainer of AQUA's core idea: infrastructure over inventory, and what changes when platforms remember connections instead of owning content.",
    authors: ["Marina Costa"], review: "Community edited", version: "v11", citations: 0,
    tags: ["infrastructure", "explainer"], category: "Platform", updated: "1d",
    sections: [
      { h: "Possessions vs. relationships", body: "Classic platforms own your content, so your graph dies when you leave. AQUA stores the edges — who follows whom, what cites what, which store sold which product — and leaves the content where you built it." },
      { h: "What you notice first", body: "Your bookshelf, your storefront and your articles appear in one profile even though they live on three platforms. The platform becomes a map, not a warehouse." },
    ],
    references: ["AQUA Event Graph Whitepaper", "Costa — Infrastructure notes"],
    history: [{ v: "v11", note: "Clarified permissions section", by: "M. Costa", when: "1d" }],
  },
];

/* ---------------- books & articles ---------------- */
export interface Book { id: string; title: string; author: string; pages: number; tint: [string, string]; rating: number; readers: string; shelf: string }
export const BOOKS: Book[] = [
  { id: "b1", title: "The Salt Archive", author: "Iris Halloran", pages: 212, tint: ["#05507d", "#00b4d8"], rating: 4.8, readers: "18.2K", shelf: "Staff pick" },
  { id: "b2", title: "Graphs of the Tide", author: "N. Osei-Bonsu", pages: 344, tint: ["#083f61", "#48cae4"], rating: 4.6, readers: "9.7K", shelf: "Science" },
  { id: "b3", title: "Small Shelves, Long Distances", author: "Amara Diallo", pages: 178, tint: ["#02639a", "#90e0ef"], rating: 4.9, readers: "22.0K", shelf: "Memoir" },
  { id: "b4", title: "The Keeper's Ledger", author: "H. Vantalen", pages: 265, tint: ["#0077b6", "#ade4f2"], rating: 4.4, readers: "6.3K", shelf: "History" },
  { id: "b5", title: "Signal & Brine", author: "R. Achterberg", pages: 301, tint: ["#05507d", "#90e0ef"], rating: 4.7, readers: "11.9K", shelf: "Essays" },
  { id: "b6", title: "Harbor Economics", author: "L. Okafor", pages: 238, tint: ["#0277a8", "#caf0f8"], rating: 4.5, readers: "8.1K", shelf: "Analytics" },
];

export const ARTICLES: { id: string; title: string; author: string; minutes: number; category: string; reads: string }[] = [
  { id: "a1", title: "Reading the event graph like a tide chart", author: "Lena Okafor", minutes: 9, category: "Analytics", reads: "14.2K" },
  { id: "a2", title: "One catalog, six storefronts: a field report", author: "Noah Bergström", minutes: 12, category: "Commerce", reads: "11.8K" },
  { id: "a3", title: "Certification without gatekeeping", author: "Priya Raman", minutes: 7, category: "Knowledge", reads: "19.6K" },
  { id: "a4", title: "What 30 days of reef cams taught our editors", author: "Rui Almeida", minutes: 6, category: "Live", reads: "8.4K" },
  { id: "a5", title: "Permissions are the product", author: "Marina Costa", minutes: 11, category: "Infrastructure", reads: "23.1K" },
  { id: "a6", title: "Field recording as civic memory", author: "Sofia Marchetti", minutes: 8, category: "Music", reads: "7.7K" },
];

/* ---------------- media ---------------- */
export const PHOTOS: { id: string; src: string; by: string; title: string; h: number }[] = [
  { id: "ph1", src: IMG.reef, by: "Teo Lindqvist", title: "Cedar Reef survey, 07:40", h: 300 },
  { id: "ph2", src: IMG.drop, by: "Sofia Marchetti", title: "Macro study №7", h: 420 },
  { id: "ph3", src: IMG.city, by: "Marina Costa", title: "Seawall garden, harbor line", h: 280 },
  { id: "ph4", src: IMG.lake, by: "Kenji Watanabe", title: "Still water, first light", h: 340 },
  { id: "ph5", src: IMG.vessel, by: "Rui Almeida", title: "Meridian, underway", h: 260 },
  { id: "ph6", src: IMG.bottle, by: "North Current Supply", title: "Tide Bottle v2", h: 360 },
];

export const VIDEOS: { id: string; title: string; by: string; length: string; views: string; tint: [string, string] }[] = [
  { id: "v1", title: "ROV descent — full archive", by: "Kenji Watanabe", length: "42:10", views: "128K", tint: ["#083f61", "#00b4d8"] },
  { id: "v2", title: "How we sync six storefronts", by: "Noah Bergström", length: "8:44", views: "64K", tint: ["#02639a", "#48cae4"] },
  { id: "v3", title: "Hydrophone mixing, live session", by: "Sofia Marchetti", length: "19:02", views: "51K", tint: ["#05507d", "#90e0ef"] },
  { id: "v4", title: "Wiki certification, explained", by: "Priya Raman", length: "6:31", views: "88K", tint: ["#0077b6", "#ade4f2"] },
];

export const MOVIES: { id: string; title: string; director: string; year: number; runtime: string; tint: [string, string] }[] = [
  { id: "m1", title: "The Blue Ledger", director: "K. Watanabe", year: 2025, runtime: "1h 34m", tint: ["#062a42", "#0096c7"] },
  { id: "m2", title: "Harbor, 6 A.M.", director: "I. Costa", year: 2024, runtime: "1h 12m", tint: ["#083f61", "#48cae4"] },
  { id: "m3", title: "Every Edge a Tide", director: "Collective Meridian", year: 2025, runtime: "58m", tint: ["#05507d", "#90e0ef"] },
];

export const TRACKS: { id: string; title: string; artist: string; length: number; plays: string }[] = [
  { id: "t1", title: "Low Tide Choir", artist: "Sofia Marchetti", length: 252, plays: "182K" },
  { id: "t2", title: "Hydrophone Waltz", artist: "Sofia Marchetti", length: 198, plays: "96K" },
  { id: "t3", title: "Meridian Theme", artist: "Rui Almeida", length: 174, plays: "71K" },
  { id: "t4", title: "Ledger Lines", artist: "Brine & Signal", length: 226, plays: "54K" },
  { id: "t5", title: "Seawall Garden", artist: "I. Costa", length: 243, plays: "47K" },
  { id: "t6", title: "Reef Static", artist: "Brine & Signal", length: 311, plays: "39K" },
];

export const LIVES: { id: string; title: string; host: string; viewers: number; image: string; tag: string }[] = [
  { id: "l1", title: "ROV descent · Meridian Seamount", host: "Rui Almeida", viewers: 3412, image: IMG.vessel, tag: "Science" },
  { id: "l2", title: "Reef cam — Cedar Reef, east wall", host: "Ocean Observatories", viewers: 1208, image: IMG.reef, tag: "Nature" },
  { id: "l3", title: "Bookseller Q&A — spring shelf", host: "Amara Diallo", viewers: 486, image: IMG.city, tag: "Books" },
  { id: "l4", title: "Storefront sync workshop", host: "Noah Bergström", viewers: 231, image: IMG.bottle, tag: "Commerce" },
];

/* ---------------- communities & events ---------------- */
export const COMMUNITIES: { id: string; name: string; members: string; desc: string; icon: string; hue: string }[] = [
  { id: "cm1", name: "Open Ocean Science", members: "48.2K", desc: "Shared datasets, open methods, honest caveats.", icon: "flask", hue: "#0077b6" },
  { id: "cm2", name: "Small Press Booksellers", members: "21.7K", desc: "Shelves, margins and the long tail of publishing.", icon: "book", hue: "#02639a" },
  { id: "cm3", name: "Field Recordists", members: "12.9K", desc: "Hydrophones, windshields and the art of standing still.", icon: "music", hue: "#0096c7" },
  { id: "cm4", name: "Coastal City Makers", members: "33.4K", desc: "Infrastructure as habitat — builders, planners, divers.", icon: "globe", hue: "#05507d" },
  { id: "cm5", name: "Commerce Builders", members: "18.1K", desc: "Unified stores, honest attribution, fewer tabs.", icon: "store", hue: "#0277a8" },
  { id: "cm6", name: "Wiki Certifiers", members: "9.6K", desc: "Peer review as a craft. Bring citations.", icon: "wiki", hue: "#2188c6" },
];

export const EVENTS: { id: string; title: string; date: string; place: string; going: number; kind: string; hue: string }[] = [
  { id: "e1", title: "Reef Restoration Walk-through", date: "Sat · Apr 18 · 09:00", place: "Cedar Reef pier", going: 214, kind: "In person", hue: "#0077b6" },
  { id: "e2", title: "Event Graph Office Hours", date: "Wed · Apr 22 · 17:00", place: "AQUA Live", going: 1083, kind: "Live", hue: "#0096c7" },
  { id: "e3", title: "Small Press Spring Fair", date: "Sun · Apr 26 · 11:00", place: "Harbor Hall", going: 452, kind: "Marketplace", hue: "#05507d" },
  { id: "e4", title: "Hydrophone Listening Night", date: "Fri · May 1 · 20:30", place: "Gallery Nord", going: 167, kind: "In person", hue: "#02639a" },
  { id: "e5", title: "Connected Stores AMA", date: "Thu · May 7 · 15:00", place: "AQUA Live", going: 2390, kind: "Live", hue: "#0277a8" },
];

/* ---------------- notifications ---------------- */
export const NOTIFS: { id: string; kind: string; actor: string; text: string; time: string; unread: boolean }[] = [
  { id: "n1", kind: "follow", actor: "Lena Okafor", text: "followed you", time: "4m", unread: true },
  { id: "n2", kind: "like", actor: "Teo Lindqvist", text: "liked your post “Store relationships, not possessions”", time: "18m", unread: true },
  { id: "n3", kind: "comment", actor: "Amara Diallo", text: "commented: “Depth sells — same on the book side.”", time: "1h", unread: true },
  { id: "n4", kind: "repost", actor: "Kenji Watanabe", text: "reposted your infrastructure notes", time: "3h", unread: false },
  { id: "n5", kind: "system", actor: "AQUA Wallet", text: "Payout of $1,240.00 settled to •• 4821", time: "6h", unread: false },
  { id: "n6", kind: "mention", actor: "Priya Raman", text: "cited your article in “Permissions are the product”", time: "9h", unread: false },
  { id: "n7", kind: "event", actor: "Event Graph Office Hours", text: "starts tomorrow at 17:00 — 1,083 going", time: "1d", unread: false },
  { id: "n8", kind: "store", actor: "Wix · North Current", text: "synced 1,204 products successfully", time: "1d", unread: false },
];

/* ---------------- messages ---------------- */
export const CONVOS: { id: string; user: string; last: string; time: string; unread: number; messages: { me: boolean; text: string; time: string }[] }[] = [
  {
    id: "cv1", user: "u2", last: "Calibration files attached ✅", time: "12m", unread: 2,
    messages: [
      { me: false, text: "Marina — the reef dataset is ready for the wiki pipeline.", time: "09:41" },
      { me: true, text: "Amazing. Did you attach the calibration files this time?", time: "09:44" },
      { me: false, text: "Calibration files attached ✅", time: "09:52" },
    ],
  },
  {
    id: "cv2", user: "u6", last: "Sync window moved to 02:00 UTC", time: "1h", unread: 1,
    messages: [
      { me: false, text: "Heads up: moving the Wix sync window to 02:00 UTC.", time: "08:12" },
      { me: true, text: "Works for us. Keep the webhook retries at 5.", time: "08:20" },
      { me: false, text: "Sync window moved to 02:00 UTC", time: "08:31" },
    ],
  },
  {
    id: "cv3", user: "u7", last: "Sending you the review queue", time: "3h", unread: 0,
    messages: [
      { me: true, text: "How's the certification queue looking this week?", time: "Yesterday" },
      { me: false, text: "Fast. Sending you the review queue", time: "Yesterday" },
    ],
  },
  {
    id: "cv4", user: "u5", last: "Stems for the harbor show?", time: "1d", unread: 0,
    messages: [
      { me: false, text: "Would you host the hydrophone stems for the harbor show?", time: "Mon" },
      { me: true, text: "On the AQUA storage bucket — link incoming.", time: "Mon" },
      { me: false, text: "Stems for the harbor show?", time: "Mon" },
    ],
  },
];

/* ---------------- money ---------------- */
export const TXNS: { id: string; label: string; kind: "in" | "out"; amount: number; time: string; icon: string }[] = [
  { id: "t1", label: "Marketplace sale · Tide Bottle v2", kind: "in", amount: 34.0, time: "Today · 09:12", icon: "store" },
  { id: "t2", label: "Creator tips · Low Tide Choir", kind: "in", amount: 118.5, time: "Today · 07:48", icon: "music" },
  { id: "t3", label: "Ad revenue share · March", kind: "in", amount: 642.1, time: "Yesterday", icon: "ads" },
  { id: "t4", label: "Withdrawal to •• 4821", kind: "out", amount: -1240.0, time: "Yesterday", icon: "withdraw" },
  { id: "t5", label: "Affiliate commission · Harbor Economics", kind: "in", amount: 96.4, time: "Apr 2", icon: "link" },
  { id: "t6", label: "Subscription · AQUA Pro", kind: "out", amount: -12.0, time: "Apr 1", icon: "card" },
  { id: "t7", label: "Book sale · The Salt Archive (e-book)", kind: "in", amount: 18.9, time: "Mar 30", icon: "book" },
  { id: "t8", label: "Withdrawal to •• 4821", kind: "out", amount: -800.0, time: "Mar 28", icon: "withdraw" },
];

export const PRODUCTS: { id: string; name: string; store: string; price: number; stock: number; sold: string; status: "Live" | "Low stock" | "Draft" }[] = [
  { id: "pr1", name: "Tide Bottle v2 · 750ml", store: "Shopify", price: 34, stock: 412, sold: "2.1K", status: "Live" },
  { id: "pr2", name: "Reef Survey Print · A2", store: "Etsy", price: 48, stock: 88, sold: "640", status: "Live" },
  { id: "pr3", name: "Hydrophone Starter Kit", store: "Own site", price: 129, stock: 23, sold: "310", status: "Low stock" },
  { id: "pr4", name: "The Salt Archive · signed", store: "WooCommerce", price: 26, stock: 154, sold: "1.4K", status: "Live" },
  { id: "pr5", name: "Harbor Field Tote", store: "Wix", price: 22, stock: 0, sold: "920", status: "Draft" },
  { id: "pr6", name: "ROV Descent · digital rental", store: "AQUA Movies", price: 6, stock: 9999, sold: "3.8K", status: "Live" },
  { id: "pr7", name: "Meridian Theme · lossless", store: "AQUA Music", price: 3, stock: 9999, sold: "5.2K", status: "Live" },
  { id: "pr8", name: "Seawall Garden Zine", store: "Mercado Libre", price: 14, stock: 61, sold: "280", status: "Live" },
];

export const STORES: { id: string; name: string; platform: string; status: "Connected" | "Syncing" | "Paused"; products: number; revenue: string; lastSync: string; hue: string }[] = [
  { id: "s1", name: "North Current Supply", platform: "Shopify", status: "Connected", products: 214, revenue: "$18.4K", lastSync: "2m ago", hue: "#0077b6" },
  { id: "s2", name: "Diallo Books", platform: "WooCommerce", status: "Connected", products: 1204, revenue: "$9.2K", lastSync: "14m ago", hue: "#02639a" },
  { id: "s3", name: "Harbor Prints", platform: "Etsy", status: "Connected", products: 36, revenue: "$4.8K", lastSync: "1h ago", hue: "#0096c7" },
  { id: "s4", name: "northcurrent.shop", platform: "Wix", status: "Syncing", products: 1204, revenue: "$6.1K", lastSync: "just now", hue: "#00b4d8" },
  { id: "s5", name: "Corriente Sur", platform: "Mercado Libre", status: "Connected", products: 58, revenue: "$2.3K", lastSync: "3h ago", hue: "#05507d" },
  { id: "s6", name: "marina.press", platform: "Own website", status: "Paused", products: 12, revenue: "$940", lastSync: "2d ago", hue: "#48cae4" },
];

export const ORDERS: { id: string; customer: string; item: string; store: string; total: number; state: "Paid" | "Shipped" | "Processing" }[] = [
  { id: "#8412", customer: "E. Vasquez", item: "Tide Bottle v2 ×2", store: "Shopify", total: 68, state: "Shipped" },
  { id: "#8411", customer: "M. Ito", item: "The Salt Archive · signed", store: "WooCommerce", total: 26, state: "Paid" },
  { id: "#8409", customer: "R. Nyberg", item: "Reef Survey Print · A2", store: "Etsy", total: 48, state: "Processing" },
  { id: "#8406", customer: "J. Ferreira", item: "Hydrophone Starter Kit", store: "Own site", total: 129, state: "Shipped" },
  { id: "#8402", customer: "A. Klein", item: "Seawall Garden Zine ×3", store: "Mercado Libre", total: 42, state: "Paid" },
];

export const CAMPAIGNS: { id: string; name: string; objective: string; spend: number; budget: number; ctr: string; state: "Active" | "Paused" }[] = [
  { id: "cp1", name: "Spring catalog launch", objective: "Conversions", spend: 1240, budget: 2000, ctr: "3.1%", state: "Active" },
  { id: "cp2", name: "Wiki — tidal energy series", objective: "Traffic", spend: 420, budget: 600, ctr: "2.4%", state: "Active" },
  { id: "cp3", name: "Reef cam awareness", objective: "Reach", spend: 860, budget: 860, ctr: "1.2%", state: "Paused" },
  { id: "cp4", name: "Signed edition restock", objective: "Conversions", spend: 95, budget: 400, ctr: "4.0%", state: "Active" },
];

/* ---------------- analytics ---------------- */
export const genSeries = (seed: number, n: number, base: number, vol: number) => {
  const out: number[] = [];
  let v = base;
  let s = seed;
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    v = Math.max(base * 0.4, v + (r - 0.42) * vol);
    out.push(Math.round(v));
  }
  return out;
};

export const ANALYTICS = {
  views: genSeries(7, 30, 5200, 900),
  engagement: genSeries(13, 30, 900, 220),
  revenue: genSeries(29, 30, 210, 70),
  followers: genSeries(41, 30, 120, 40),
};

export const TOP_CONTENT: { title: string; kind: string; views: string; ctr: string; time: string }[] = [
  { title: "ROV descent · Meridian Seamount", kind: "Live", views: "91.3K", ctr: "6.8%", time: "42m avg watch" },
  { title: "Permissions are the product", kind: "Article", views: "23.1K", ctr: "4.9%", time: "9m avg read" },
  { title: "Cedar Reef morning survey", kind: "Photo", views: "48.2K", ctr: "3.4%", time: "—" },
  { title: "Tide Bottle v2 launch", kind: "Product", views: "27.1K", ctr: "5.7%", time: "214 conversions" },
  { title: "How tidal turbines actually work", kind: "Wiki", views: "24.9K", ctr: "4.1%", time: "8m avg read" },
];

/* ---------------- connections / infrastructure ---------------- */
export const CONNECTIONS = {
  websites: [
    { domain: "marina.press", status: "Verified", ssl: true, traffic: "12.4K/mo" },
    { domain: "northcurrent.shop", status: "Verified", ssl: true, traffic: "34.8K/mo" },
    { domain: "cedarreef.org", status: "Pending DNS", ssl: false, traffic: "—" },
  ],
  networks: [
    { name: "X / Twitter", handle: "@marina_aqua", connected: true },
    { name: "Instagram", handle: "@marina.builds", connected: true },
    { name: "YouTube", handle: "Meridian Films", connected: false },
    { name: "Mastodon", handle: "@marina@ocean.social", connected: false },
  ],
  apis: [
    { name: "Event Graph API", key: "aq_live_••••••••4f2a", calls: "1.2M/day" },
    { name: "Product Sync API", key: "aq_live_••••••••91cd", calls: "84K/day" },
    { name: "Wiki Read API", key: "aq_pub_••••••••07bb", calls: "310K/day" },
  ],
  storage: { used: 184, total: 500, cdn: 34, regions: ["fra1", "sfo1", "syd1", "gru1"] },
};

/* ---------------- search index ---------------- */
export const SEARCH_INDEX: { type: string; label: string; sub: string; route: string; param?: string }[] = [
  ...USERS.map((u) => ({ type: "People", label: u.name, sub: "@" + u.handle + " · " + u.role, route: "profile", param: u.handle })),
  ...TOPICS.map((t) => ({ type: "Topics", label: "#" + t.tag, sub: t.posts + " posts", route: "home" })),
  ...WIKI.map((w) => ({ type: "Wiki", label: w.title, sub: w.category + " · " + w.kind, route: "wiki", param: w.id })),
  ...BOOKS.map((b) => ({ type: "Books", label: b.title, sub: b.author, route: "books" })),
  ...COMMUNITIES.map((c) => ({ type: "Communities", label: c.name, sub: c.members + " members", route: "communities" })),
];
