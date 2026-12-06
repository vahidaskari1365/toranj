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

export const FUND_META: Record<string, { name: string; short: string; image: string }> = {
 "sarv": {
  "name": "صندوق سهامی سرو",
  "short": "صندوق سرمایه‌گذاری سهامی سرو برای افراد ریسک‌پذیر مناسب است. افرادی که هیجان نوسانات بازار را برای کسب بازدهی بالاتر می‌پذیرند.",
  "image": "/images/main/c520b9bced.png"
 },
 "afran": {
  "name": "صندوق درآمد ثابت افران",
  "short": "صندوق افران، فرصتی برای رشد سرمایه با سود روزشمار و ریسک پایین است. اگر به دنبال سرمایه‌گذاری کم‌ریسک و نقدشوندگی بالا هستید، افران انتخاب مناسبی برای",
  "image": "/images/main/9d495a0ca7.png"
 },
 "rose-gold": {
  "name": "صندوق طلای رز ترنج",
  "short": "",
  "image": "/images/main/c666fdaea0.png"
 },
 "yas": {
  "name": "صندوق نقره یاس",
  "short": "",
  "image": "/images/main/97edb43bb9.webp"
 },
 "zeytoon": {
  "name": "صندوق مختلط زیتون",
  "short": "",
  "image": "/images/main/2978de25fb.png"
 },
 "anar": {
  "name": "صندوق سهامی انار",
  "short": "",
  "image": "/images/main/944fd27e8b.png"
 },
 "tameshk": {
  "name": "صندوق در صندوق تمشک",
  "short": "",
  "image": "/images/main/bac18448c8.png"
 },
 "toranj-fixed": {
  "name": "صندوق درآمد ثابت ترنج",
  "short": "",
  "image": "/images/main/1bafafa1f7.png"
 },
 "narenj": {
  "name": "صندوق اهرمی نارنج",
  "short": "در اینجا می‌توانید محاسبه کنید که اگر در نارنج اهرم سرمایه‌گذاری کرده بودید، در بازه‌های زمانی مختلف چه میزان بازدهی داشته بود.",
  "image": "/images/main/8326ca5209.png"
 },
 "sarv-vc": {
  "name": "صندوق جسورانه سرو",
  "short": "",
  "image": "/images/main/f13819141b.png"
 },
 "currency": {
  "name": "صندوق سرمایه‌گذاری ارزی ترنج",
  "short": "رونمایی از صندوق ارزی و کارگزاری ترنج؛ ابزار سرمایه‌گذاری در دارایی‌های ارزی با پشتوانه تیم تحلیل ترنج.",
  "image": "/images/main/2a96df7626.jpg"
 }
};
