// Mabin Computer proposal deck — Devriazul theme (black / red / white).
// Build: NODE_PATH=<dir with pptxgenjs, react, react-dom, react-icons, sharp> node build_deck.js
const SP = "/private/tmp/claude-501/s/071205989717/scratchpad";
const pptxgen = require("pptxgenjs");
const React = require("react");
const RDS = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { applyTheme } = require("/Users/riazul/.claude/skills/synced/158de660-849c-4629-ae00-3c8f86fd3ee2_187a110b-0ff5-490b-8d18-8561fe03bd61/pptx/scripts/apply_theme.js");

const ROOT = "/Users/riazul/Desktop/Mabin Computer";
const OUT = ROOT + "/deck/Mabin-Computer-Digital-Store-Proposal-Bangla.pptx";
const DEMO_URL = "devriazul.github.io/mabin-computer";
const ME = {
  name: "রিয়াজুল ইসলাম", brand: "Devriazul",
  email: "dev.riazul@gmail.com", phone: "01722-754100", wa: "https://wa.me/8801722754100",
  github: "github.com/devriazul", web: "devriazul.pro.bd",
  addr1: "৪বি, নিচতলা, মুক্তিযোদ্ধা কমপ্লেক্স", addr2: "ভেদরগঞ্জ, শরীয়তপুর",
};

// Devriazul palette: black dominant, one sharp red accent, white.
const HEX = {
  black: "111111", char: "1C1C1F", char2: "2A2A2E", red: "FF2A1F", redD: "D11A10", white: "FFFFFF",
  paper: "F4F4F5", line: "E4E4E7", muted: "6B6B73", mutedDk: "A1A1AA", soft: "FFECEA",
};
const THEME = {
  name: "Devriazul",
  headFontFace: "Nirmala UI",
  bodyFontFace: "Nirmala UI",
  colors: { dk1: HEX.black, lt1: HEX.white, dk2: HEX.char, lt2: HEX.paper, accent1: HEX.red, accent2: HEX.char2, accent3: HEX.redD, accent4: "71717A", accent5: "D4D4D8", accent6: "52525B", hlink: HEX.red, folHlink: HEX.redD },
};
const MONO = "Courier New";
const LBL = "Nirmala UI";
const bnD = s => String(s).replace(/[0-9]/g, d => "০১২৩৪৫৬৭৮৯"[d]);

async function icon(Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  return "image/png;base64," + (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
  pres.title = "মাবিন কম্পিউটার — শরীয়তপুরের প্রথম অনলাইন কম্পিউটার শপ";
  pres.subject = "Proposal: e-commerce store and digital growth plan, by Devriazul";
  pres.author = "Devriazul";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;
  const W = 13.333, M = 0.6;

  const LOGO_MARK = ROOT + "/assets/logo-mark-512.png";
  const P = n => ROOT + "/assets/products/" + n + ".jpg";
  const shopImg = ROOT + "/assets/storefront.jpg";
  const siteImg = SP + "/site-hero.png";
  const mobImg = SP + "/site-mobile.png";

  // Devriazul logo drawn with native shapes (sharp at any size, no image artefacts).
  // Proportions follow the badge: "Dev" block ~39%, "riazul" block ~61%.
  const devParts = (x, y, h, dark) => {
    const w = h * 3.83, a = w * 0.39, fs = Math.round(h * 72 * 0.52);
    const devFill = dark ? HEX.char2 : HEX.black;
    return [
      { rect: { x, y, w: a, h, fill: { color: devFill }, line: { color: devFill } } },
      { rect: { x: x + a, y, w: w - a, h, fill: { color: HEX.red }, line: { color: HEX.red } } },
      { text: { text: "Dev", options: { x, y, w: a, h, fontFace: MONO, fontSize: fs, color: HEX.white, align: "center", valign: "middle", margin: 0 } } },
      { text: { text: "riazul", options: { x: x + a, y, w: w - a, h, fontFace: MONO, fontSize: fs, color: HEX.white, align: "center", valign: "middle", margin: 0 } } },
    ];
  };
  const devLogo = (s, x, y, h, dark) => devParts(x, y, h, dark).forEach(o => {
    if (o.rect) s.addShape(pres.shapes.RECTANGLE, Object.assign({ objectName: "Devriazul logo block" }, o.rect));
    else s.addText(o.text.text, Object.assign({ isTextBox: true, objectName: "Devriazul logo text" }, o.text.options));
  });

  // ---------- layouts ----------
  const footerObjs = (dark) => [
    ...devParts(M, 6.98, 0.24, dark),
    { text: { text: "মাবিন কম্পিউটার · ডিজিটাল স্টোর প্রস্তাবনা", options: { x: M + 1.08, y: 6.96, w: 5, h: 0.28, fontSize: 10, fontFace: LBL, color: dark ? HEX.mutedDk : HEX.muted, valign: "middle" } } },
  ];
  const titlePh = (color) => ({ placeholder: { options: { name: "title", type: "title", x: M, y: 0.88, w: W - 2 * M, h: 0.85, fontSize: 28, bold: true, fontFace: LBL, color, valign: "middle", align: "left" }, text: "" } });
  pres.defineSlideMaster({
    title: "TITLE_DARK", background: { color: HEX.black },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 2.05, w: 6.1, h: 1.55, fontSize: 34, bold: true, fontFace: LBL, color: C.background1, valign: "top", align: "left" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: M, y: 3.75, w: 5.8, h: 0.9, fontSize: 17, fontFace: LBL, lineSpacingMultiple: 1.15, color: HEX.mutedDk, valign: "top", align: "left" }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "DARK", background: { color: HEX.black },
    objects: [titlePh(C.background1), ...footerObjs(true)],
    slideNumber: { x: W - M - 0.6, y: 6.96, w: 0.6, h: 0.28, fontSize: 10, color: HEX.mutedDk, align: "right" },
  });
  pres.defineSlideMaster({
    title: "LIGHT", background: { color: HEX.white },
    objects: [titlePh(C.text1), ...footerObjs(false)],
    slideNumber: { x: W - M - 0.6, y: 6.96, w: 0.6, h: 0.28, fontSize: 10, color: HEX.muted, align: "right" },
  });

  const IC = {};
  const ICONS = { store: fa.FaStore, cart: fa.FaShoppingCart, mobile: fa.FaMobileAlt, cog: fa.FaTools, desktop: fa.FaDesktop, lang: fa.FaLanguage, wa: fa.FaWhatsapp, search: fa.FaSearch, chart: fa.FaChartLine, box: fa.FaBoxes, sms: fa.FaSms, users: fa.FaUsers, fb: fa.FaFacebookF, google: fa.FaGoogle, star: fa.FaStar, check: fa.FaCheck, times: fa.FaTimes, map: fa.FaMapMarkerAlt, bolt: fa.FaBolt, tag: fa.FaTag, mail: fa.FaEnvelope, phone: fa.FaPhoneAlt, github: fa.FaGithub, globe: fa.FaGlobe, code: fa.FaCode, paint: fa.FaPaintBrush, plug: fa.FaPlug, headset: fa.FaHeadset };
  for (const [k, Comp] of Object.entries(ICONS)) IC[k] = await icon(Comp, HEX.white);

  const circleIcon = (s, data, x, y, d, fill, name) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: name + " circle" });
    s.addImage({ data, x: x + d * 0.27, y: y + d * 0.27, w: d * 0.46, h: d * 0.46, objectName: name + " icon", altText: name });
  };
  const txt = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: LBL, lineSpacingMultiple: 1.12, fontSize: 15, color: C.text1, valign: "top" }, o));
  // Logo-inspired kicker: [ 01 ][ SECTION ] — black block + red block, monospace.
  const kicker = (s, num, label, dark, y = 0.42) => {
    const lw = 0.4 + label.length * 0.12;
    s.addShape(pres.shapes.RECTANGLE, { x: M, y, w: 0.52, h: 0.34, fill: { color: dark ? HEX.char2 : HEX.black }, line: { color: dark ? HEX.char2 : HEX.black }, objectName: "Kicker number" });
    txt(s, num, { x: M, y, w: 0.52, h: 0.34, fontFace: LBL, fontSize: 12, bold: true, color: HEX.white, align: "center", valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: M + 0.52, y, w: lw, h: 0.34, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Kicker label" });
    txt(s, label, { x: M + 0.52, y, w: lw, h: 0.34, fontFace: LBL, fontSize: 12, bold: true, color: HEX.white, align: "center", valign: "middle" });
  };
  // Contact rows: icon in a circle + linked text.
  const contactRows = (s, x, y, dark, gap = 0.58, fs = 16) => {
    [
      [IC.mail, ME.email, "mailto:" + ME.email],
      [IC.wa, ME.phone + "  (হোয়াটসঅ্যাপ / ফোন)", ME.wa],
      [IC.globe, ME.web, "https://" + ME.web],
    ].forEach(([ic, label, url], i) => {
      const yy = y + i * gap;
      circleIcon(s, ic, x, yy, 0.42, i === 1 ? HEX.red : (dark ? HEX.char2 : HEX.black), "Contact " + (i + 1));
      txt(s, [{ text: label, options: { hyperlink: { url }, color: dark ? HEX.white : HEX.black, bold: i < 2 } }], { x: x + 0.58, y: yy, w: 4.4, h: 0.42, fontSize: fs, valign: "middle" });
    });
    const ya = y + 3 * gap;
    circleIcon(s, IC.map, x, ya, 0.42, dark ? HEX.char2 : HEX.black, "Contact address");
    txt(s, [
      { text: ME.addr1, options: { breakLine: true } },
      { text: ME.addr2 },
    ], { x: x + 0.58, y: ya - 0.07, w: 4.4, h: 0.56, fontSize: fs - 2, color: dark ? HEX.white : HEX.black, valign: "middle" });
  };

  // ---------- 1. Title ----------
  pres.addSection({ title: "Opening" });
  let s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Opening" });
  s.addImage({ path: LOGO_MARK, x: M, y: 0.6, w: 0.72, h: 0.72, objectName: "Mabin logo", altText: "Mabin Computer logo" });
  kicker(s, "MC", "শরীয়তপুর সদর", true, 1.5);
  s.addText([{ text: "শরীয়তপুরের " }, { text: "প্রথম", options: { color: HEX.red } }, { text: " অনলাইন কম্পিউটার শপ" }], { placeholder: "title" });
  s.addText("সম্পূর্ণ ই-কমার্স স্টোর ও ডিজিটাল গ্রোথ প্ল্যান, সঙ্গে আজই চালিয়ে দেখার মতো একটি লাইভ ডেমো", { placeholder: "body" });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 4.85, w: 5.0, h: 0.62, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Demo link block" });
  txt(s, [{ text: "লাইভ ডেমো  ", options: { fontFace: LBL, bold: true } }, { text: DEMO_URL, options: { bold: true, hyperlink: { url: "https://" + DEMO_URL } } }], { x: M + 0.2, y: 4.85, w: 4.7, h: 0.62, fontSize: 14, color: C.background1, valign: "middle" });
  txt(s, "প্রস্তুত করেছেন", { x: M, y: 5.85, w: 2, h: 0.3, fontFace: LBL, fontSize: 11, bold: true, color: HEX.mutedDk });
  devLogo(s, M, 6.2, 0.4, true);
  txt(s, [
    { text: ME.email, options: { hyperlink: { url: "mailto:" + ME.email }, color: HEX.white, breakLine: true } },
    { text: "হোয়াটসঅ্যাপ " + ME.phone, options: { hyperlink: { url: ME.wa }, color: HEX.white, breakLine: true } },
    { text: ME.web, options: { hyperlink: { url: "https://" + ME.web }, color: HEX.white, bold: true } },
  ], { x: M + 1.8, y: 6.05, w: 3.6, h: 0.8, fontSize: 13, valign: "middle" });
  // product showcase panel (official product photos on white)
  s.addShape(pres.shapes.RECTANGLE, { x: 7.05, y: 0.6, w: 5.68, h: 6.3, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "Product showcase panel" });
  s.addImage({ path: P(4), x: 7.8, y: 1.2, w: 4.2, h: 3.29, objectName: "ROG Strix laptop", altText: "ASUS ROG Strix G16 laptop" });
  s.addImage({ path: P(7), x: 7.35, y: 4.5, w: 2.1, h: 2.11, objectName: "Router", altText: "TP-Link Archer C6 router" });
  s.addImage({ path: P(11), x: 9.85, y: 4.95, w: 2.6, h: 1.64, objectName: "Printer", altText: "Epson EcoTank L3210 printer" });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.3, y: 0.85, w: 2.45, h: 0.42, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Location chip" });
  txt(s, "শরীয়তপুর সদর", { x: 7.3, y: 0.85, w: 2.45, h: 0.42, fontFace: LBL, fontSize: 11, bold: true, color: HEX.white, align: "center", valign: "middle" });
  s.addShape(pres.shapes.RECTANGLE, { x: 10.6, y: 0.85, w: 1.88, h: 0.42, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Online chip" });
  txt(s, "অনলাইনে অর্ডার", { x: 10.6, y: 0.85, w: 1.88, h: 0.42, fontFace: LBL, fontSize: 11, bold: true, color: HEX.white, align: "center", valign: "middle" });
  s.addNotes("শুরুতেই মূল কথা বলুন: মাবিন হবে শরীয়তপুরের প্রথম কম্পিউটার শপ, যেখান থেকে ক্রেতারা অনলাইনে অর্ডার করতে পারবেন। ডেমো লাইভ আছে; মিটিংয়ের সময় তারা নিজের ফোনেই চালিয়ে দেখতে পারবেন। আপনার যোগাযোগের তথ্য এই স্লাইডে এবং শেষ দুটি স্লাইডে আছে।");

  // ---------- 2. The gap (original store photo) ----------
  pres.addSection({ title: "Today" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Today" });
  kicker(s, "০১", "বর্তমান", false);
  s.addText("রাস্তায় শক্তিশালী ব্র্যান্ড, অনলাইনে অদৃশ্য", { placeholder: "title" });
  s.addImage({ path: shopImg, x: M, y: 1.95, w: 5.6, h: 4.2, sizing: { type: "cover", w: 5.6, h: 4.2 }, objectName: "Shop photo", altText: "Mabin Computer storefront at night" });
  txt(s, "আজকের মাবিন কম্পিউটার: তিনটি আলোকিত সাইনবোর্ড, ROG ব্র্যান্ডিং আর পূর্ণ শোকেস", { x: M, y: 6.25, w: 5.6, h: 0.5, fontSize: 12, color: HEX.muted });
  [
    ["বিশ্বস্ত ব্র্যান্ডের পণ্য", "ASUS, ROG, TP-Link, Tenda, Epson ও Canon তাকে সাজানো"],
    ["নিজস্ব সার্ভিস সেন্টার", "রিপেয়ার ও সাপোর্ট, যা শুধু-অনলাইন প্রতিযোগীরা দিতে পারে না"],
    ["দুটি হটলাইন ও ইমেইল", "ক্রেতারা এখনই ফোনে দোকানে যোগাযোগ করেন"],
  ].forEach((r, i) => {
    const y = 2.0 + i * 1.0;
    circleIcon(s, IC.check, 6.75, y, 0.55, HEX.black, "Strength " + (i + 1));
    txt(s, r[0], { x: 7.5, y: y - 0.02, w: 5.2, h: 0.35, fontSize: 17, bold: true });
    txt(s, r[1], { x: 7.5, y: y + 0.34, w: 5.2, h: 0.4, fontSize: 14, color: HEX.muted });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.75, y: 5.05, w: 5.98, h: 1.1, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Gap callout" });
  circleIcon(s, IC.times, 6.95, 5.32, 0.56, HEX.red, "Gap");
  txt(s, [{ text: "ঘাটতি: ", options: { bold: true, color: HEX.red } }, { text: "ওয়েব সার্চে মাবিন কম্পিউটারের কোনো ওয়েবসাইট, অনলাইন ক্যাটালগ বা অনলাইন অর্ডারের ব্যবস্থা পাওয়া যায়নি", options: { color: HEX.white } }], { x: 7.7, y: 5.05, w: 4.85, h: 1.1, fontSize: 15, valign: "middle" });
  s.addNotes("শক্তির দিকগুলো দোকানের সামনে থেকেই দেখা যায়: ব্র্যান্ড সাইনবোর্ড, শোকেসের পণ্য, সার্ভিস সেন্টারের সাইন আর মূল সাইনবোর্ডে যোগাযোগের তথ্য। ঘাটতি: দোকানের নাম দিয়ে ওয়েব সার্চ করে কিছুই পাওয়া যায়নি।");

  // ---------- 3. Market ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Today" });
  kicker(s, "০২", "বাজার", true);
  s.addText("বাংলাদেশের ক্রেতারা প্রযুক্তিপণ্য আগে অনলাইনে খোঁজেন", { placeholder: "title" });
  [
    ["$৬.০ বিলিয়ন", "বাংলাদেশের ই-কমার্স আয়, ২০২৫", "ECDB"],
    ["$১.৪ বিলিয়ন", "এর মধ্যে ইলেকট্রনিক্স থেকে, ২০২৫", "ECDB"],
    ["৫৭ লাখ", "স্টার টেকের ওয়েবসাইটে মাসিক ভিজিট (ফেব্রুয়ারি ২০২৫)", "ঢাকা ট্রিবিউন (SEMrush-এর তথ্য)"],
  ].forEach((st, i) => {
    const x = M + i * 4.1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 3.8, h: 2.75, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Stat card " + (i + 1) });
    txt(s, st[0], { x: x + 0.3, y: 2.2, w: 3.3, h: 1.0, fontSize: 36, bold: true, color: HEX.red });
    txt(s, st[1], { x: x + 0.3, y: 3.3, w: 3.3, h: 0.75, fontSize: 16, color: HEX.white });
    txt(s, "সূত্র: " + st[2], { x: x + 0.3, y: 4.2, w: 3.3, h: 0.35, fontSize: 11, color: HEX.mutedDk });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.05, w: W - 2 * M, h: 1.3, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "So-what banner" });
  circleIcon(s, IC.search, M + 0.3, 5.35, 0.7, HEX.red, "Search");
  txt(s, [{ text: "এর অর্থ: ", options: { bold: true, color: HEX.redD } }, { text: "ক্রেতা দোকানে যাওয়ার আগে ফোনে দাম ও স্টক দেখে নেন। সেই সার্চ রেজাল্টে মাবিন না থাকলে বিক্রিটা চলে যায় অন্য দোকানে।", options: { color: HEX.black } }], { x: M + 1.3, y: 5.05, w: 10.5, h: 1.3, fontSize: 17, valign: "middle" });
  s.addNotes("বাজারের আকার ECDB-এর হিসাব; অন্য গবেষণা প্রতিষ্ঠানের হিসাব কিছুটা আলাদা, তাই 'প্রায়' বলে উপস্থাপন করুন। স্টার টেকের সংখ্যা দেখায় একটি অনলাইন কম্পিউটার দোকানে কত ভিজিটর আসে।");

  // ---------- 4. Competitors ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Today" });
  kicker(s, "০৩", "প্রতিযোগিতা", false);
  s.addText("চেইন শপ অনলাইনে এগিয়ে; মাবিন জিততে পারে আস্থায়", { placeholder: "title" });
  const hdr = (t, red) => ({ text: t, options: { bold: true, color: HEX.white, fill: { color: red ? HEX.red : HEX.black }, align: "center", valign: "middle" } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ align: "center", valign: "middle", color: HEX.black }, o) });
  const Y = (t = "হ্যাঁ") => cell(t, { bold: true }), N = (t = "না") => cell(t, { color: HEX.redD, bold: true });
  const hi = (t = "হ্যাঁ") => cell(t, { bold: true, fill: { color: HEX.soft } });
  s.addTable([
    [hdr("সুবিধা"), hdr("জাতীয় অনলাইন চেইন"), hdr("মাবিন এখন"), hdr("নতুন স্টোরসহ মাবিন", true)],
    [cell("দামসহ অনলাইন ক্যাটালগ", { align: "left" }), Y(), N(), hi()],
    [cell("বিকাশ / নগদ / ক্যাশ অন ডেলিভারি", { align: "left" }), Y(), N("শুধু দোকানে"), hi()],
    [cell("কম্প্যাটিবিলিটি চেকসহ পিসি বিল্ডার", { align: "left" }), Y(), N(), hi()],
    [cell("লোকাল দোকান থেকে একই দিনে পিকআপ", { align: "left" }), cell("সীমিত শাখা"), Y(), hi("হ্যাঁ + অনলাইনে রিজার্ভ")],
    [cell("ব্যক্তিগত সেবা ও নিজস্ব রিপেয়ার সেন্টার", { align: "left" }), cell("লাইনে অপেক্ষা"), Y(), hi("হ্যাঁ + অনলাইন টিকিট")],
    [cell("বাংলা-প্রথম, হোয়াটসঅ্যাপ সাপোর্ট", { align: "left" }), cell("আংশিক"), Y("ফোনে"), hi()],
  ], { x: M, y: 1.95, w: W - 2 * M, colW: [4.0, 2.7, 2.6, 2.833], rowH: 0.6, fontSize: 15, fontFace: LBL, border: { type: "solid", pt: 1, color: HEX.line }, fill: { color: HEX.white }, objectName: "Comparison table" });
  txt(s, "জাতীয় চেইন বলতে স্টার টেক, রায়ানস ও টেক ল্যান্ড। এটি সাধারণ সুবিধার তুলনা, পূর্ণ অডিট নয়।", { x: M, y: 6.35, w: W - 2 * M, h: 0.35, fontSize: 11, color: HEX.muted });
  s.addNotes("মূল বার্তা: আকারে চেইন শপকে হারানোর দরকার নেই। মাবিন তাদের অনলাইন সুবিধার সঙ্গে নিজের যা আছে তা যোগ করবে: লোকাল দোকান, সার্ভিস সেন্টার আর ব্যক্তিগত সম্পর্ক।");

  // ---------- 5. First mover ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Today" });
  kicker(s, "০৪", "সুযোগ", true);
  s.addText("শরীয়তপুরে প্রথম অনলাইনে বিক্রি শুরু করুন", { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 1.95, w: 4.3, h: 4.6, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "First mover card" });
  circleIcon(s, IC.map, M + 0.4, 2.25, 0.85, HEX.black, "Location");
  txt(s, "#১", { x: M + 0.4, y: 3.2, w: 3.6, h: 1.3, fontSize: 84, bold: true, color: HEX.white });
  txt(s, "শরীয়তপুর সদরে কোনো কম্পিউটার শপ এখনো অনলাইনে অর্ডার নেয় না। যে প্রথম শুরু করবে, লোকাল সার্চ তারই দখলে।", { x: M + 0.4, y: 4.6, w: 3.6, h: 1.7, fontSize: 16, color: HEX.white });
  [
    [IC.search, "লোকাল সার্চে এক নম্বর", "গুগল ও ম্যাপসে 'laptop shop Shariatpur' ও 'computer shop near me' সার্চে সবার আগে থাকুন"],
    [IC.bolt, "ঢাকার চেয়ে দ্রুত ডেলিভারি", "ঢাকার সাইট থেকে অর্ডার করলে ২–৩ দিন লাগে। মাবিন সদরে একই দিনে ডেলিভারি দেবে"],
    [IC.users, "আগেভাগে রিভিউ জমান", "যে দোকান আগে গুগল রিভিউ আর ফেসবুক ফলোয়ার জমায়, তাকে ধরা কঠিন"],
  ].forEach((f, i) => {
    const y = 2.05 + i * 1.5;
    circleIcon(s, f[0], 5.45, y, 0.75, HEX.char2, f[1]);
    txt(s, f[1], { x: 6.45, y: y + 0.02, w: 6.2, h: 0.42, fontSize: 20, bold: true, color: HEX.white });
    txt(s, f[2], { x: 6.45, y: y + 0.48, w: 6.2, h: 0.75, fontSize: 15, color: HEX.mutedDk });
  });
  s.addNotes("মূল লোকাল পয়েন্ট: পূর্ণ অনলাইন স্টোরসহ মাবিন হবে শরীয়তপুর সদরের প্রথম কম্পিউটার শপ। লোকাল সার্চ আর রিভিউ সময়ের সঙ্গে জমে, তাই যে আগে শুরু করে সে এগিয়ে থাকে। ঢাকার সাইটের ডেলিভারি সময় সাধারণ অনুমান; মালিকের নিজের অভিজ্ঞতা জেনে নিন।");

  // ---------- 6. Features ----------
  pres.addSection({ title: "Solution" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Solution" });
  kicker(s, "০৫", "সমাধান", false);
  s.addText("মাবিন অনলাইন স্টোর: ক্রেতার যা যা দরকার", { placeholder: "title" });
  [
    [IC.cart, "পূর্ণ অনলাইন ক্যাটালগ", "ল্যাপটপ, গেমিং, রাউটার, প্রিন্টার ও এক্সেসরিজ, লাইভ দাম ও স্টকসহ"],
    [IC.mobile, "লোকাল পেমেন্ট", "বিকাশ, নগদ, রকেট, কার্ড ও ক্যাশ অন ডেলিভারি, নির্দিষ্ট কার্ডে EMI"],
    [IC.desktop, "পিসি বিল্ডার", "পার্টস বাছাই, অটো কম্প্যাটিবিলিটি চেক, দোকানে অ্যাসেম্বল"],
    [IC.cog, "সার্ভিস বুকিং", "অনলাইনে রিপেয়ার টিকিট, SMS-এ স্ট্যাটাস আপডেট"],
    [IC.lang, "বাংলা + ইংরেজি", "এক ট্যাপে ভাষা বদল, মোবাইল-ফার্স্ট ডিজাইন"],
    [IC.wa, "হোয়াটসঅ্যাপ ও ফেসবুক", "কেনার আগে চ্যাট; পণ্য সরাসরি সোশ্যালে শেয়ার"],
  ].forEach((f, i) => {
    const x = M + (i % 3) * 4.1, y = 1.95 + Math.floor(i / 3) * 2.4;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.8, h: 2.15, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Feature card " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, y + 0.28, 0.62, i % 2 ? HEX.black : HEX.red, f[1]);
    txt(s, f[1], { x: x + 0.3, y: y + 1.0, w: 3.3, h: 0.4, fontSize: 18, bold: true });
    txt(s, f[2], { x: x + 0.3, y: y + 1.4, w: 3.3, h: 0.7, fontSize: 14, color: HEX.muted });
  });
  s.addNotes("এই সব ফিচার ডেমোতে কাজ করে, শুধু পেমেন্ট গেটওয়ে, SMS আর আসল হোয়াটসঅ্যাপ লিংক ছাড়া; এগুলোর জন্য দোকানের মার্চেন্ট অ্যাকাউন্ট লাগবে।");

  // ---------- 7. Demo ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Solution" });
  kicker(s, "০৬", "লাইভ ডেমো", true);
  s.addText("এখনই চালিয়ে দেখুন: ডেমো লাইভ", { placeholder: "title" });
  txt(s, [{ text: DEMO_URL, options: { bold: true, color: HEX.red, hyperlink: { url: "https://" + DEMO_URL } } }], { x: 6.5, y: 0.88, w: 6.23, h: 0.85, fontSize: 18, align: "right", valign: "middle" });
  s.addImage({ path: siteImg, x: M, y: 1.95, w: 7.36, h: 4.6, objectName: "Desktop screenshot", altText: "Screenshot of the demo store homepage on desktop" });
  s.addImage({ path: mobImg, x: 8.3, y: 1.95, w: 2.3, h: 4.6, objectName: "Mobile screenshot", altText: "Screenshot of the demo store on a phone" });
  txt(s, "ডেস্কটপ", { x: M, y: 6.62, w: 2, h: 0.25, fontSize: 11, color: HEX.mutedDk });
  txt(s, "ফোন", { x: 8.3, y: 6.62, w: 2, h: 0.25, fontSize: 11, color: HEX.mutedDk });
  s.addShape(pres.shapes.RECTANGLE, { x: 10.85, y: 1.95, w: 1.88, h: 4.6, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Try this card" });
  txt(s, "চালিয়ে দেখুন", { x: 11.05, y: 2.15, w: 1.5, h: 0.3, fontFace: LBL, fontSize: 12, bold: true, color: HEX.red });
  ["পণ্যে ট্যাপ করে কুইক ভিউ", "কার্টে যোগ করে চেকআউট", "বাংলায় বদলান", "পিসি বিল্ড করুন", "রিপেয়ার বুক করুন"].forEach((t, i) => {
    txt(s, bnD("0" + (i + 1)), { x: 11.05, y: 2.6 + i * 0.75, w: 0.4, h: 0.3, fontFace: LBL, fontSize: 11, bold: true, color: HEX.mutedDk });
    txt(s, t, { x: 11.05, y: 2.85 + i * 0.75, w: 1.55, h: 0.45, fontSize: 12, color: HEX.white });
  });
  s.addNotes("ডেমো খোলা অবস্থায় তাদের হাতে একটি ফোন দিন। ধাপগুলো: ROG ল্যাপটপে ট্যাপ করে কুইক ভিউ, কার্টে যোগ, বাংলায় বদল, ভুল CPU দিয়ে পিসি বিল্ড করে কম্প্যাটিবিলিটি সতর্কতা দেখান, তারপর একটি সার্ভিস টিকিট বুক করুন। সবকিছু নমুনা ডেটায় চলে; কোনো টাকা কাটে না।");

  // ---------- 8. Admin ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Solution" });
  kicker(s, "০৭", "ড্যাশবোর্ড", false);
  s.addText("পর্দার আড়ালে: দোকান চালানোর একটি ড্যাশবোর্ড", { placeholder: "title" });
  [
    [IC.box, "ইনভেন্টরি ও দাম", "কাউন্টার থেকেই স্টক আপডেট, তাই ওয়েবসাইট সবসময় সঠিক"],
    [IC.cart, "অর্ডার ও ডেলিভারি", "নতুন অর্ডার অ্যালার্ট, কুরিয়ার বুকিং (পাঠাও, স্টেডফাস্ট, রেডএক্স) ও ইনভয়েস"],
    [IC.sms, "কাস্টমার মেসেজ", "অর্ডার কনফার্ম, শিপড ও রিপেয়ার রেডি হলে অটো SMS"],
    [IC.chart, "দৈনিক বিক্রির রিপোর্ট", "বেস্ট সেলার, কম স্টক এবং অনলাইন বনাম দোকানের বিক্রি এক নজরে"],
  ].forEach((a, i) => {
    const y = 1.95 + i * 1.15;
    circleIcon(s, a[0], M, y, 0.78, HEX.black, a[1]);
    txt(s, a[1], { x: M + 1.05, y: y + 0.02, w: 5.3, h: 0.38, fontSize: 18, bold: true });
    txt(s, a[2], { x: M + 1.05, y: y + 0.42, w: 5.3, h: 0.45, fontSize: 14, color: HEX.muted });
  });
  const dx = 7.2, dy = 1.95;
  s.addShape(pres.shapes.RECTANGLE, { x: dx, y: dy, w: 5.53, h: 4.55, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Dashboard mock frame" });
  txt(s, "আজ মাবিন কম্পিউটারে", { x: dx + 0.3, y: dy + 0.22, w: 5, h: 0.4, fontSize: 15, bold: true, color: HEX.white });
  [["২৪", "অনলাইন অর্ডার"], ["১৮", "পণ্যের স্টক কম"], ["৬", "রিপেয়ার টিকিট"]].forEach((k, i) => {
    const kx = dx + 0.3 + i * 1.7;
    s.addShape(pres.shapes.RECTANGLE, { x: kx, y: dy + 0.75, w: 1.5, h: 1.1, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "KPI tile " + (i + 1) });
    txt(s, k[0], { x: kx + 0.12, y: dy + 0.83, w: 1.3, h: 0.55, fontSize: 24, bold: true, color: HEX.red });
    txt(s, k[1], { x: kx + 0.12, y: dy + 1.42, w: 1.3, h: 0.35, fontSize: 11, color: HEX.mutedDk });
  });
  s.addChart(pres.charts.BAR, [{ name: "Orders", labels: ["সোম", "মঙ্গল", "বুধ", "বৃহঃ", "শুক্র", "শনি", "রবি"], values: [14, 18, 16, 21, 12, 29, 24] }], {
    x: dx + 0.2, y: dy + 2.0, w: 5.1, h: 2.4, barDir: "col", chartColors: [HEX.red], showLegend: false, showTitle: true, title: "এই সপ্তাহের অনলাইন অর্ডার (নমুনা)",
    titleColor: HEX.mutedDk, titleFontSize: 11, titleFontFace: LBL, catAxisLabelColor: HEX.mutedDk, valAxisLabelColor: HEX.mutedDk, catAxisLabelFontSize: 10, valAxisLabelFontSize: 10,
    catAxisLabelFontFace: LBL, valAxisLabelFontFace: LBL, valGridLine: { color: HEX.char2, size: 0.5 }, catGridLine: { style: "none" }, valAxisHidden: true,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: HEX.mutedDk, dataLabelFontSize: 10, dataLabelFontFace: LBL, objectName: "Sample orders chart",
  });
  txt(s, "নমুনা সংখ্যাসহ ড্যাশবোর্ড প্রিভিউ", { x: dx, y: 6.55, w: 5.5, h: 0.3, fontSize: 11, color: HEX.muted });
  s.addNotes("এটি অ্যাডমিন ভিউয়ের একটি নমুনা। সংখ্যাগুলো লেআউট দেখানোর জন্য, পূর্বাভাস নয়।");

  // ---------- 9. Growth ----------
  pres.addSection({ title: "Plan" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "০৮", "প্রবৃদ্ধি", false);
  s.addText("ক্রেতারা কীভাবে স্টোর খুঁজে পাবেন", { placeholder: "title" });
  [
    [IC.google, "খুঁজে পাওয়া", "গুগল বিজনেস প্রোফাইল, ম্যাপস আর 'laptop shop near me'-এর মতো সার্চে SEO"],
    [IC.fb, "নজরে আসা", "ফেসবুক ও ইনস্টাগ্রাম শপ, সাপ্তাহিক ডিল পোস্ট ও বুস্টেড অফার"],
    [IC.cart, "বিক্রি", "দ্রুত মোবাইল চেকআউট, ক্যাশ অন ডেলিভারি ও হোয়াটসঅ্যাপ চ্যাট"],
    [IC.star, "ফিরিয়ে আনা", "লয়্যালটি পয়েন্ট, রিভিউ ও সার্ভিস রিমাইন্ডার"],
  ].forEach((f, i) => {
    const x = M + i * 3.1, on = i === 2;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 2.8, h: 3.1, fill: { color: on ? HEX.black : HEX.paper }, line: { color: on ? HEX.black : HEX.paper }, objectName: "Funnel step " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, 2.25, 0.72, on ? HEX.red : HEX.black, f[1]);
    txt(s, bnD("0" + (i + 1)), { x: x + 1.8, y: 2.3, w: 0.7, h: 0.6, fontFace: LBL, fontSize: 22, bold: true, color: HEX.red, align: "right" });
    txt(s, f[1], { x: x + 0.3, y: 3.2, w: 2.25, h: 0.45, fontSize: 20, bold: true, color: on ? HEX.white : HEX.black });
    txt(s, f[2], { x: x + 0.3, y: 3.72, w: 2.25, h: 1.25, fontSize: 14, color: on ? HEX.mutedDk : HEX.muted });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.35, w: W - 2 * M, h: 1.1, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Funnel takeaway" });
  txt(s, [{ text: "দ্রুত ফল  ", options: { bold: true, fontFace: LBL } }, { text: "ছবি ও দুটি ফোন নম্বরসহ ভেরিফায়েড গুগল ম্যাপস লিস্টিং স্টোর চালুর আগেই প্রথম সপ্তাহে কল আনতে পারে।" }], { x: M + 0.3, y: 5.35, w: W - 2 * M - 0.6, h: 1.1, fontSize: 16, color: HEX.white, valign: "middle" });
  s.addNotes("ওয়েবসাইট কেন্দ্রে, কিন্তু ভিজিটর আসে প্রথমে গুগল ম্যাপস আর ফেসবুক থেকে। তৃতীয় ধাপে নতুন স্টোর আসল কাজটা করে।");

  // ---------- 10. Roadmap ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "০৯", "রোডম্যাপ", false);
  s.addText("তিন ধাপে ১২ সপ্তাহে লাইভ", { placeholder: "title" });
  s.addShape(pres.shapes.LINE, { x: M + 0.3, y: 2.6, w: W - 2 * M - 0.6, h: 0, line: { color: HEX.line, width: 3 }, objectName: "Timeline line" });
  [
    ["সপ্তাহ ১–৪", "স্টোর চালু", ["পণ্যের ছবি ও ক্যাটালগ", "ডোমেইন, হোস্টিং ও SSL", "ক্যাশ অন ডেলিভারি ও পিকআপ", "গুগল বিজনেস প্রোফাইল"]],
    ["সপ্তাহ ৫–৮", "পেমেন্ট ও সার্ভিস", ["বিকাশ, নগদ ও কার্ড গেটওয়ে", "কুরিয়ার ইন্টিগ্রেশন", "অনলাইন রিপেয়ার টিকিট ও SMS", "অ্যাডমিন ড্যাশবোর্ড ট্রেনিং"]],
    ["সপ্তাহ ৯–১২", "প্রবৃদ্ধি", ["ফেসবুক ও ইনস্টাগ্রাম শপ", "লোকাল সার্চের জন্য SEO", "লয়্যালটি পয়েন্ট ও রিভিউ", "মাসিক বিক্রির রিপোর্ট"]],
  ].forEach((p, i) => {
    const x = M + i * 4.1;
    txt(s, p[0], { x, y: 1.95, w: 3.8, h: 0.35, fontFace: LBL, fontSize: 13, bold: true, color: HEX.redD });
    s.addShape(pres.shapes.OVAL, { x: x + 0.1, y: 2.37, w: 0.46, h: 0.46, fill: { color: i === 0 ? HEX.red : HEX.black }, line: { color: HEX.white, width: 3 }, objectName: "Milestone " + (i + 1) });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 3.1, w: 3.8, h: 2.55, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Phase card " + (i + 1) });
    txt(s, p[1], { x: x + 0.3, y: 3.32, w: 3.3, h: 0.45, fontSize: 20, bold: true });
    txt(s, p[2].map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < p[2].length - 1 } })), { x: x + 0.3, y: 3.9, w: 3.3, h: 1.65, fontSize: 15, color: HEX.black, paraSpaceAfter: 6 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.9, w: W - 2 * M, h: 0.75, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Roadmap takeaway" });
  txt(s, [{ text: "৪র্থ সপ্তাহ থেকেই বিক্রি  ", options: { bold: true, fontFace: LBL, color: HEX.red } }, { text: "আগে ক্যাশ অন ডেলিভারি ও দোকান পিকআপ চালু হবে, তাই পেমেন্ট গেটওয়ের অনুমোদনের অপেক্ষা নেই।", options: { color: HEX.white } }], { x: M + 0.3, y: 5.9, w: W - 2 * M - 0.6, h: 0.75, fontSize: 15, valign: "middle" });
  s.addNotes("প্রথম ধাপেই ক্যাশ অন ডেলিভারি ও পিকআপ দিয়ে বিক্রি শুরু, তাই পেমেন্ট গেটওয়ের অনুমোদনের (যাতে কয়েক সপ্তাহ লাগতে পারে) জন্য অপেক্ষা করতে হয় না।");

  // ---------- 11. Packages (20% off) ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Plan" });
  kicker(s, "১০", "মূল্য", true);
  s.addText("প্যাকেজ বেছে নিন: মাবিন কম্পিউটারের জন্য ২০% ছাড়", { placeholder: "title" });
  const bdt = n => "৳" + bnD(n.toLocaleString("en-IN"));
  const off = n => Math.round(n * 0.8);
  [
    ["স্টার্টার", 45000, 3000, ["৩০০ পণ্যের অনলাইন ক্যাটালগ", "ক্যাশ অন ডেলিভারি ও পিকআপ", "হোয়াটসঅ্যাপে অর্ডার", "গুগল প্রোফাইল সেটআপ"], "ছোট পরিসরে শুরুর জন্য সেরা"],
    ["গ্রোথ", 85000, 5000, ["স্টার্টারের সবকিছু", "বিকাশ, নগদ ও কার্ড পেমেন্ট", "পিসি বিল্ডার ও সার্ভিস টিকিট", "ড্যাশবোর্ড ও SMS অ্যালার্ট"], "মাবিনের জন্য প্রস্তাবিত"],
    ["প্রো", 150000, 8000, ["গ্রোথের সবকিছু", "কুরিয়ার ও স্টক সিঙ্ক", "৩ মাস ফেসবুক শপ ও SEO", "লয়্যালটি পয়েন্ট ও রিপোর্ট"], "পূর্ণ গ্রোথ প্যাকেজ"],
  ].forEach(([name, one, mon, feats, foot], i) => {
    const x = M + i * 4.1, y = 1.95, hl = i === 1;
    const fg = hl ? HEX.black : HEX.white, mt = hl ? HEX.muted : HEX.mutedDk;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.8, h: 4.45, fill: { color: hl ? HEX.white : HEX.char }, line: { color: hl ? HEX.white : HEX.char2 }, objectName: "Package " + name });
    txt(s, name, { x: x + 0.3, y: y + 0.25, w: 2, h: 0.45, fontSize: 22, bold: true, color: fg });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 2.55, y: y + 0.28, w: 0.95, h: 0.34, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Discount tag" });
    txt(s, "২০% ছাড়", { x: x + 2.55, y: y + 0.28, w: 0.95, h: 0.34, fontFace: LBL, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
    txt(s, bdt(one), { x: x + 0.3, y: y + 0.85, w: 3.3, h: 0.32, fontSize: 14, color: mt, strike: "sngStrike" });
    txt(s, bdt(off(one)), { x: x + 0.3, y: y + 1.15, w: 3.3, h: 0.6, fontSize: 30, bold: true, color: HEX.red });
    txt(s, [{ text: "এককালীন + " }, { text: bdt(mon), options: { strike: "sngStrike" } }, { text: " " + bdt(off(mon)) + "/মাস", options: { bold: true, color: fg } }], { x: x + 0.3, y: y + 1.8, w: 3.3, h: 0.32, fontSize: 12, color: mt });
    s.addShape(pres.shapes.LINE, { x: x + 0.3, y: y + 2.3, w: 3.2, h: 0, line: { color: hl ? HEX.line : HEX.char2, width: 1 }, objectName: "Divider" });
    txt(s, feats.map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < feats.length - 1 } })), { x: x + 0.3, y: y + 2.45, w: 3.3, h: 1.45, fontSize: 13, color: fg, paraSpaceAfter: 3 });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: y + 3.95, w: 3.2, h: 0.32, fill: { color: hl ? HEX.black : HEX.char2 }, line: { color: hl ? HEX.black : HEX.char2 }, objectName: "Package label" });
    txt(s, foot, { x: x + 0.3, y: y + 3.95, w: 3.2, h: 0.32, fontFace: LBL, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
  });
  txt(s, "মাসিক ফি-তে হোস্টিং, সিকিউরিটি আপডেট ও সাপোর্ট অন্তর্ভুক্ত। ছাড় এককালীন ও মাসিক দুই মূল্যেই প্রযোজ্য।", { x: M, y: 6.52, w: W - 2 * M - 0.8, h: 0.3, fontSize: 11, color: HEX.mutedDk });
  s.addNotes("সব দাম মূল তালিকার চেয়ে ২০% কম: স্টার্টার ৳৩৬,০০০ + ৳২,৪০০/মাস, গ্রোথ ৳৬৮,০০০ + ৳৪,০০০/মাস, প্রো ৳১,২০,০০০ + ৳৬,৪০০/মাস। গ্রোথ দিয়ে শুরু করুন, কারণ এটাই তারা ডেমোতে দেখেছেন। বাজেট কম হলে স্টার্টার বিকল্প।");

  // ---------- 12. About me ----------
  pres.addSection({ title: "Close" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Close" });
  kicker(s, "১১", "আমার পরিচয়", false);
  s.addText("আপনার স্টোর কে বানাবেন", { placeholder: "title" });
  // left: identity card
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 1.95, w: 4.6, h: 4.7, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "About card" });
  devLogo(s, M + 0.4, 2.3, 0.6, true);
  txt(s, ME.name, { x: M + 0.4, y: 3.12, w: 3.9, h: 0.5, fontSize: 23, bold: true, color: HEX.white });
  txt(s, "প্রিন্সিপাল সফটওয়্যার ইঞ্জিনিয়ার", { x: M + 0.4, y: 3.62, w: 3.9, h: 0.3, fontFace: LBL, fontSize: 11, bold: true, color: HEX.red });
  txt(s, "ফুল-স্ট্যাক ইঞ্জিনিয়ার ও সিস্টেম আর্কিটেক্ট। বাংলাদেশ, যুক্তরাজ্য, অস্ট্রেলিয়া ও ইউরোপের ব্যবসার জন্য অনলাইন স্টোর, কাস্টম CRM, বুকিং প্ল্যাটফর্ম ও মোবাইল অ্যাপ তৈরি করি।", { x: M + 0.4, y: 4.0, w: 3.9, h: 1.1, fontSize: 12, color: HEX.mutedDk });
  txt(s, [
    { text: ME.web, options: { hyperlink: { url: "https://" + ME.web }, color: HEX.red, bold: true, breakLine: true } },
    { text: ME.email, options: { hyperlink: { url: "mailto:" + ME.email }, color: HEX.white, bold: true, breakLine: true } },
    { text: "হোয়াটসঅ্যাপ " + ME.phone, options: { hyperlink: { url: ME.wa }, color: HEX.white, bold: true, breakLine: true } },
    { text: ME.addr1 + ", " + ME.addr2, options: { color: HEX.mutedDk } },
  ], { x: M + 0.4, y: 5.15, w: 3.9, h: 1.35, fontSize: 12, valign: "top", paraSpaceAfter: 3 });
  // right: what I do
  txt(s, "মাবিনের জন্য যা করব", { x: 5.7, y: 1.95, w: 6, h: 0.3, fontFace: LBL, fontSize: 12, bold: true, color: HEX.redD });
  [
    [IC.code, "অনলাইন স্টোর তৈরি", "ক্যাটালগ, কার্ট, চেকআউট, পিসি বিল্ডার ও সার্ভিস বুকিং, ফোনে দ্রুত"],
    [IC.paint, "ডিজাইন ও ব্র্যান্ডিং", "লোগো, পণ্যের ছবি আর দোকানের সঙ্গে মানানসই পরিচ্ছন্ন লুক"],
    [IC.plug, "পেমেন্ট ও ডেলিভারি সংযোগ", "বিকাশ, নগদ, কার্ড, কুরিয়ার বুকিং ও SMS অ্যালার্ট"],
    [IC.headset, "লঞ্চ ও সাপোর্ট", "গুগল লিস্টিং, ফেসবুক শপ, ট্রেনিং এবং লঞ্চের পরেও নিয়মিত সহায়তা"],
  ].forEach((r, i) => {
    const y = 2.4 + i * 0.88;
    circleIcon(s, r[0], 5.7, y, 0.62, i === 0 ? HEX.red : HEX.black, r[1]);
    txt(s, r[1], { x: 6.5, y: y - 0.02, w: 6.2, h: 0.38, fontSize: 18, bold: true });
    txt(s, r[2], { x: 6.5, y: y + 0.36, w: 6.2, h: 0.4, fontSize: 14, color: HEX.muted });
  });
  // proof row
  [
    ["৪৫+", "সম্পন্ন প্রজেক্ট"],
    ["ফুল-স্ট্যাক", "Laravel, Next.js, Flutter, AWS"],
    ["নির্দিষ্ট মূল্য", "কোডের মালিক আপনি"],
  ].forEach((st, i) => {
    const x = 5.7 + i * 2.37;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 5.95, w: 2.24, h: 0.7, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Proof " + (i + 1) });
    txt(s, st[0], { x: x + 0.15, y: 5.99, w: 2.0, h: 0.32, fontSize: 15, bold: true, color: i === 0 ? HEX.red : HEX.black });
    txt(s, st[1], { x: x + 0.15, y: 6.3, w: 2.05, h: 0.28, fontSize: 10, color: HEX.muted });
  });
  s.addNotes("সংক্ষেপে নিজের পরিচয় দিন: আপনি কে, আজ যা দেখলেন সবই আপনার তৈরি, আর কীভাবে যোগাযোগ করবেন। চাইলে এখানে অভিজ্ঞতার বছর বা আগের প্রজেক্ট যোগ করুন।");

  // ---------- 13. Next steps + contact ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Close" });
  kicker(s, "১২", "পরবর্তী ধাপ", true);
  s.addText("চলুন মাবিনকে অনলাইনে আনি", { placeholder: "title" });
  [
    ["একসঙ্গে ডেমো দেখা", "দোকানে ৩০ মিনিট, আপনার নিজের ফোনে"],
    ["পণ্যের তালিকা ও দাম শেয়ার করুন", "একটি এক্সেল শিট বা দামের তালিকার ছবিই শুরুর জন্য যথেষ্ট"],
    ["প্যাকেজ বেছে নিয়ে শুরু", "৪ সপ্তাহের মধ্যে ক্যাশ অন ডেলিভারিসহ স্টোর লাইভ"],
  ].forEach((st, i) => {
    const y = 2.05 + i * 1.4;
    s.addShape(pres.shapes.RECTANGLE, { x: M, y, w: 0.85, h: 0.85, fill: { color: i === 0 ? HEX.red : HEX.char2 }, line: { color: i === 0 ? HEX.red : HEX.char2 }, objectName: "Step " + (i + 1) + " block" });
    txt(s, bnD("0" + (i + 1)), { x: M, y, w: 0.85, h: 0.85, fontFace: LBL, fontSize: 24, bold: true, color: HEX.white, align: "center", valign: "middle" });
    txt(s, st[0], { x: M + 1.15, y: y + 0.02, w: 5.6, h: 0.42, fontSize: 21, bold: true, color: HEX.white });
    txt(s, st[1], { x: M + 1.15, y: y + 0.46, w: 5.6, h: 0.38, fontSize: 15, color: HEX.mutedDk });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.55, y: 1.95, w: 5.18, h: 4.7, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "Contact card" });
  txt(s, "যোগাযোগ", { x: 7.95, y: 2.25, w: 3, h: 0.3, fontFace: LBL, fontSize: 12, bold: true, color: HEX.redD });
  devLogo(s, 7.95, 2.7, 0.55, false);
  txt(s, ME.name + " · সফটওয়্যার ইঞ্জিনিয়ার", { x: 7.95, y: 3.4, w: 4.4, h: 0.4, fontSize: 16, bold: true, color: HEX.black });
  contactRows(s, 7.95, 3.85, false, 0.5, 15);
  s.addShape(pres.shapes.RECTANGLE, { x: 7.95, y: 6.1, w: 4.38, h: 0.4, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Demo link block closing" });
  txt(s, [{ text: "লাইভ ডেমো  ", options: { fontFace: LBL, bold: true } }, { text: DEMO_URL, options: { bold: true, hyperlink: { url: "https://" + DEMO_URL } } }], { x: 8.1, y: 6.1, w: 4.2, h: 0.4, fontSize: 12, color: HEX.white, valign: "middle" });
  s.addNotes("শেষে চুক্তি নয়, ৩০ মিনিটের ডেমো দেখার সময় চান। ডেমো লিংক আর আপনার যোগাযোগের তথ্য তাদের কাছে রেখে আসুন।");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch(e => { console.error(e); process.exit(1); });
