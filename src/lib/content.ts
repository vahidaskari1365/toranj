/* ============================================================
   AUTO-GENERATED from toranjcapital.com crawl — real content.
   Client-safe exports live here. The heavy sections (POSTS,
   FUND_CONTENT, ABOUT_BLOCKS, SERVICE_CONTENT) are gzipped into
   src/lib/content-data/*.b64.ts and decoded in content-server.ts
   (server-only). Regenerate via scripts/gen_content.py +
   scripts/split_content.py
   ============================================================ */

export type CBlock =
  | { t: "p" | "h2" | "h3" | "li"; x: string }
  | { t: "img"; src: string; alt: string }
  | { t: "tr"; cells: string[] }
  | { t: "gallery"; items: { src: string; alt: string }[] };

export type FundKnow = { h: string; ps: string[]; lis: string[] };

export type FundGlance = { h: string; ps: string[]; rows: string[][] };

export type FundContent = {
  heroImg: string;
  heroSub: string;
  intro: string[];
  know: FundKnow[];
  perf: string[];
  composition: string[];
  buySteps: string[];
  brokers: { src: string; alt: string }[];
  glance: FundGlance[];
  faq: { q: string; a: string }[];
};

export type Post = {
  slug: string;
  title: string;
  cat: string;
  image: string;
  excerpt: string;
  isoDate: string;
  date: string;
  read: string;
  blocks: CBlock[];
};

export type StoryCat = {
  id: string;
  name: string;
  photo: string;
  items: { src: string; link: string; linkText: string }[];
};

export type BoardMember = {
  name: string;
  role: string;
  photo: string;
  bio: string[];
};

export type License = { title: string; img: string };
