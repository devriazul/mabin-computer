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
const OUT = ROOT + "/deck/Mabin-Computer-Digital-Store-Proposal.pptx";
const DEMO_URL = "devriazul.github.io/mabin-computer";
const ME = {
  name: "Riazul Islam", brand: "Devriazul",
  email: "dev.riazul@gmail.com", phone: "01722-754100", wa: "https://wa.me/8801722754100",
  github: "github.com/devriazul", web: "devriazul.pro.bd",
  addr1: "4B, Ground Floor, Muktijoddha Complex", addr2: "Bhedarganj, Shariatpur",
};

// Devriazul palette: black dominant, one sharp red accent, white.
const HEX = {
  black: "111111", char: "1C1C1F", char2: "2A2A2E", red: "FF2A1F", redD: "D11A10", white: "FFFFFF",
  paper: "F4F4F5", line: "E4E4E7", muted: "6B6B73", mutedDk: "A1A1AA", soft: "FFECEA",
};
const THEME = {
  name: "Devriazul",
  headFontFace: "Arial",
  bodyFontFace: "Calibri",
  colors: { dk1: HEX.black, lt1: HEX.white, dk2: HEX.char, lt2: HEX.paper, accent1: HEX.red, accent2: HEX.char2, accent3: HEX.redD, accent4: "71717A", accent5: "D4D4D8", accent6: "52525B", hlink: HEX.red, folHlink: HEX.redD },
};
const MONO = "Courier New";

async function icon(Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  return "image/png;base64," + (await sharp(Buffer.from(svg)).png().toBuffer()).toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
  pres.title = "Mabin Computer — Shariatpur's first computer shop online";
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
    { text: { text: "Mabin Computer · Digital store proposal", options: { x: M + 1.08, y: 6.96, w: 5, h: 0.28, fontSize: 10, color: dark ? HEX.mutedDk : HEX.muted, valign: "middle" } } },
  ];
  const titlePh = (color) => ({ placeholder: { options: { name: "title", type: "title", x: M, y: 0.88, w: W - 2 * M, h: 0.85, fontSize: 32, bold: true, color, valign: "middle", align: "left" }, text: "" } });
  pres.defineSlideMaster({
    title: "TITLE_DARK", background: { color: HEX.black },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 2.05, w: 6.1, h: 1.55, fontSize: 40, bold: true, color: C.background1, valign: "top", align: "left" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: M, y: 3.75, w: 5.8, h: 0.9, fontSize: 18, color: HEX.mutedDk, valign: "top", align: "left" }, text: "" } },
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
  const txt = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontSize: 15, color: C.text1, valign: "top" }, o));
  // Logo-inspired kicker: [ 01 ][ SECTION ] — black block + red block, monospace.
  const kicker = (s, num, label, dark, y = 0.42) => {
    const lw = 0.32 + label.length * 0.105;
    s.addShape(pres.shapes.RECTANGLE, { x: M, y, w: 0.52, h: 0.34, fill: { color: dark ? HEX.char2 : HEX.black }, line: { color: dark ? HEX.char2 : HEX.black }, objectName: "Kicker number" });
    txt(s, num, { x: M, y, w: 0.52, h: 0.34, fontFace: MONO, fontSize: 12, bold: true, color: HEX.white, align: "center", valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: M + 0.52, y, w: lw, h: 0.34, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Kicker label" });
    txt(s, label, { x: M + 0.52, y, w: lw, h: 0.34, fontFace: MONO, fontSize: 12, bold: true, color: HEX.white, align: "center", valign: "middle" });
  };
  // Contact rows: icon in a circle + linked text.
  const contactRows = (s, x, y, dark, gap = 0.58, fs = 16) => {
    [
      [IC.mail, ME.email, "mailto:" + ME.email],
      [IC.wa, ME.phone + "  (WhatsApp / phone)", ME.wa],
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
  kicker(s, "MC", "SHARIATPUR SADAR", true, 1.5);
  s.addText([{ text: "Shariatpur's " }, { text: "first", options: { color: HEX.red } }, { text: " computer shop online" }], { placeholder: "title" });
  s.addText("A complete online store and marketing plan. Start selling online in 4 weeks; try the live demo today.", { placeholder: "body" });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 4.85, w: 5.0, h: 0.62, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Demo link block" });
  txt(s, [{ text: "LIVE DEMO  ", options: { fontFace: MONO, bold: true } }, { text: DEMO_URL, options: { bold: true, hyperlink: { url: "https://" + DEMO_URL } } }], { x: M + 0.2, y: 4.85, w: 4.7, h: 0.62, fontSize: 14, color: C.background1, valign: "middle" });
  txt(s, "PREPARED BY", { x: M, y: 5.85, w: 2, h: 0.3, fontFace: MONO, fontSize: 11, bold: true, color: HEX.mutedDk });
  devLogo(s, M, 6.2, 0.4, true);
  txt(s, [
    { text: ME.email, options: { hyperlink: { url: "mailto:" + ME.email }, color: HEX.white, breakLine: true } },
    { text: "WhatsApp " + ME.phone, options: { hyperlink: { url: ME.wa }, color: HEX.white, breakLine: true } },
    { text: ME.web, options: { hyperlink: { url: "https://" + ME.web }, color: HEX.white, bold: true } },
  ], { x: M + 1.8, y: 6.05, w: 3.6, h: 0.8, fontSize: 13, valign: "middle" });
  // product showcase panel (official product photos on white)
  s.addShape(pres.shapes.RECTANGLE, { x: 7.05, y: 0.6, w: 5.68, h: 6.3, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "Product showcase panel" });
  s.addImage({ path: P(4), x: 7.8, y: 1.2, w: 4.2, h: 3.29, objectName: "ROG Strix laptop", altText: "ASUS ROG Strix G16 laptop" });
  s.addImage({ path: P(7), x: 7.35, y: 4.5, w: 2.1, h: 2.11, objectName: "Router", altText: "TP-Link Archer C6 router" });
  s.addImage({ path: P(11), x: 9.85, y: 4.95, w: 2.6, h: 1.64, objectName: "Printer", altText: "Epson EcoTank L3210 printer" });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.3, y: 0.85, w: 2.45, h: 0.42, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Location chip" });
  txt(s, "SHARIATPUR SADAR", { x: 7.3, y: 0.85, w: 2.45, h: 0.42, fontFace: MONO, fontSize: 11, bold: true, color: HEX.white, align: "center", valign: "middle" });
  s.addShape(pres.shapes.RECTANGLE, { x: 10.6, y: 0.85, w: 1.88, h: 0.42, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Online chip" });
  txt(s, "ORDER ONLINE", { x: 10.6, y: 0.85, w: 1.88, h: 0.42, fontFace: MONO, fontSize: 11, bold: true, color: HEX.white, align: "center", valign: "middle" });
  s.addNotes("Open with the promise: Mabin becomes the first computer shop in Shariatpur that customers can order from online. The demo is live; they can tap through it on their phone during the meeting. Your contact details are on this slide and the last two.");

  // ---------- 2. The gap (original store photo) ----------
  pres.addSection({ title: "Today" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Today" });
  kicker(s, "01", "TODAY", false);
  s.addText("A strong brand on the street, invisible online", { placeholder: "title" });
  s.addImage({ path: shopImg, x: M, y: 1.95, w: 5.6, h: 4.2, sizing: { type: "cover", w: 5.6, h: 4.2 }, objectName: "Shop photo", altText: "Mabin Computer storefront at night" });
  txt(s, "The Mabin Computer shop today: three illuminated signs, ROG branding and a full window display", { x: M, y: 6.25, w: 5.6, h: 0.5, fontSize: 12, italic: true, color: HEX.muted });
  [
    ["Trusted brands in stock", "ASUS, ROG, TP-Link, Tenda, Epson and Canon on the shelves"],
    ["Own service centre", "Repairs and support, which online-only rivals can't match"],
    ["Two hotlines and email", "Customers already contact the shop by phone"],
  ].forEach((r, i) => {
    const y = 2.0 + i * 1.0;
    circleIcon(s, IC.check, 6.75, y, 0.55, HEX.black, "Strength " + (i + 1));
    txt(s, r[0], { x: 7.5, y: y - 0.02, w: 5.2, h: 0.35, fontSize: 17, bold: true });
    txt(s, r[1], { x: 7.5, y: y + 0.34, w: 5.2, h: 0.4, fontSize: 14, color: HEX.muted });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.75, y: 5.05, w: 5.98, h: 1.1, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Gap callout" });
  circleIcon(s, IC.times, 6.95, 5.32, 0.56, HEX.red, "Gap");
  txt(s, [{ text: "The gap: ", options: { bold: true, color: HEX.red } }, { text: "no website, online catalogue or online ordering for Mabin Computer turned up in a web search", options: { color: HEX.white } }], { x: 7.7, y: 5.05, w: 4.85, h: 1.1, fontSize: 15, valign: "middle" });
  s.addNotes("Strengths come from the storefront: brand signage, products in the window, the service centre sign and the contact details on the main sign. The gap: a web search for the shop's name returned nothing about it.");

  // ---------- 3. Market ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Today" });
  kicker(s, "02", "MARKET", true);
  s.addText("Customers in Bangladesh shop for tech online first", { placeholder: "title" });
  [
    ["US$6.0bn", "Bangladesh e-commerce in 2025 (about BDT 72,000 crore)", "ECDB"],
    ["US$1.4bn", "of that from electronics (about BDT 16,800 crore)", "ECDB"],
    ["5.7M", "monthly visits to Star Tech's website (Feb 2025)", "Dhaka Tribune, citing SEMrush"],
  ].forEach((st, i) => {
    const x = M + i * 4.1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 3.8, h: 2.75, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Stat card " + (i + 1) });
    txt(s, st[0], { x: x + 0.3, y: 2.2, w: 3.3, h: 1.0, fontSize: 44, bold: true, color: HEX.red });
    txt(s, st[1], { x: x + 0.3, y: 3.3, w: 3.3, h: 0.75, fontSize: 16, color: HEX.white });
    txt(s, "Source: " + st[2], { x: x + 0.3, y: 4.2, w: 3.3, h: 0.35, fontSize: 11, color: HEX.mutedDk });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.05, w: W - 2 * M, h: 1.3, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "So-what banner" });
  circleIcon(s, IC.search, M + 0.3, 5.35, 0.7, HEX.red, "Search");
  txt(s, [{ text: "What this means: ", options: { bold: true, color: HEX.redD } }, { text: "Dhaka websites already deliver to Shariatpur. Your customers check their prices on the phone first; if Mabin isn't there, the sale goes to Dhaka.", options: { color: HEX.black } }], { x: M + 1.3, y: 5.05, w: 10.5, h: 1.3, fontSize: 17, valign: "middle" });
  s.addNotes("Market sizes are ECDB estimates; other research firms give somewhat different totals, so present them as 'around'. The Star Tech number shows how much traffic one online computer retailer gets.");

  // ---------- 4. Competitors ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Today" });
  kicker(s, "03", "COMPETITION", false);
  s.addText("Chains win online; Mabin can win on trust", { placeholder: "title" });
  const hdr = (t, red) => ({ text: t, options: { bold: true, color: HEX.white, fill: { color: red ? HEX.red : HEX.black }, align: "center", valign: "middle" } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ align: "center", valign: "middle", color: HEX.black }, o) });
  const Y = (t = "Yes") => cell(t, { bold: true }), N = (t = "No") => cell(t, { color: HEX.redD, bold: true });
  const hi = (t = "Yes") => cell(t, { bold: true, fill: { color: HEX.soft } });
  s.addTable([
    [hdr("Capability"), hdr("National online chains"), hdr("Mabin today"), hdr("Mabin with the new store", true)],
    [cell("Online catalogue with prices", { align: "left" }), Y(), N(), hi()],
    [cell("bKash / Nagad / cash on delivery", { align: "left" }), Y(), N("In shop only"), hi()],
    [cell("PC builder with compatibility check", { align: "left" }), Y(), N(), hi()],
    [cell("Same-day pickup from a local shop", { align: "left" }), cell("Limited branches"), Y(), hi("Yes + reserve online")],
    [cell("Personal service and own repair centre", { align: "left" }), cell("Queue-based"), Y(), hi("Yes + online tickets")],
    [cell("Bangla-first, WhatsApp support", { align: "left" }), cell("Partial"), Y("By phone"), hi()],
  ], { x: M, y: 1.95, w: W - 2 * M, colW: [4.0, 2.7, 2.6, 2.833], rowH: 0.6, fontSize: 15, fontFace: "Calibri", border: { type: "solid", pt: 1, color: HEX.line }, fill: { color: HEX.white }, objectName: "Comparison table" });
  txt(s, "National chains include Star Tech, Ryans and Tech Land. Table compares typical capabilities, not a full audit.", { x: M, y: 6.35, w: W - 2 * M, h: 0.35, fontSize: 11, color: HEX.muted });
  s.addNotes("Key message: Mabin doesn't have to beat the chains on scale. It combines their online convenience with what it already has: a local shop, a service centre and personal relationships.");

  // ---------- 5. First mover ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Today" });
  kicker(s, "04", "OPPORTUNITY", true);
  s.addText("Be the first in Shariatpur to sell online", { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 1.95, w: 4.3, h: 4.6, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "First mover card" });
  circleIcon(s, IC.map, M + 0.4, 2.25, 0.85, HEX.black, "Location");
  txt(s, "#1", { x: M + 0.4, y: 3.2, w: 3.6, h: 1.3, fontSize: 84, bold: true, color: HEX.white });
  txt(s, "No computer shop in Shariatpur Sadar takes orders online today. The first one to do it owns the local searches.", { x: M + 0.4, y: 4.6, w: 3.6, h: 1.7, fontSize: 16, color: HEX.white });
  [
    [IC.search, "Own the local searches", "Rank first for 'laptop shop Shariatpur' and 'computer shop near me' on Google and Maps"],
    [IC.bolt, "Beat Dhaka delivery times", "Shoppers ordering from Dhaka websites wait 2 to 3 days. Mabin delivers the same day in Sadar"],
    [IC.users, "Lock in the reviews early", "The first shop to collect Google reviews and Facebook followers is hard to catch"],
  ].forEach((f, i) => {
    const y = 2.05 + i * 1.5;
    circleIcon(s, f[0], 5.45, y, 0.75, HEX.char2, f[1]);
    txt(s, f[1], { x: 6.45, y: y + 0.02, w: 6.2, h: 0.42, fontSize: 20, bold: true, color: HEX.white });
    txt(s, f[2], { x: 6.45, y: y + 0.48, w: 6.2, h: 0.75, fontSize: 15, color: HEX.mutedDk });
  });
  s.addNotes("The key local point: Mabin would be the first computer shop in Shariatpur Sadar with a full online store. Local search results and reviews build up over time and favour whoever starts early. Delivery times from Dhaka sites are typical estimates; confirm with the owner's own experience.");

  // ---------- 6. Features ----------
  pres.addSection({ title: "Solution" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Solution" });
  kicker(s, "05", "SOLUTION", false);
  s.addText("The Mabin online store: everything a buyer needs", { placeholder: "title" });
  [
    [IC.cart, "Full online catalogue", "Laptops, gaming, routers, printers and accessories with live prices and stock"],
    [IC.mobile, "Local payments", "bKash, Nagad, Rocket, cards and cash on delivery, plus EMI on selected cards"],
    [IC.desktop, "PC Builder", "Customers pick parts, the site checks compatibility, and the shop assembles"],
    [IC.cog, "Service booking", "Online repair tickets with status updates by SMS"],
    [IC.lang, "Bangla + English", "One tap to switch language, designed mobile-first"],
    [IC.wa, "WhatsApp and Facebook", "Chat before buying; share products straight to social"],
  ].forEach((f, i) => {
    const x = M + (i % 3) * 4.1, y = 1.95 + Math.floor(i / 3) * 2.4;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.8, h: 2.15, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Feature card " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, y + 0.28, 0.62, i % 2 ? HEX.black : HEX.red, f[1]);
    txt(s, f[1], { x: x + 0.3, y: y + 1.0, w: 3.3, h: 0.4, fontSize: 18, bold: true });
    txt(s, f[2], { x: x + 0.3, y: y + 1.4, w: 3.3, h: 0.7, fontSize: 14, color: HEX.muted });
  });
  s.addNotes("Each of these features works in the demo, except the payment gateway, SMS and the real WhatsApp link, which need the shop's merchant accounts.");

  // ---------- 7. Demo ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Solution" });
  kicker(s, "06", "LIVE DEMO", true);
  s.addText("Try it now: the demo is live", { placeholder: "title" });
  txt(s, [{ text: DEMO_URL, options: { bold: true, color: HEX.red, hyperlink: { url: "https://" + DEMO_URL } } }], { x: 6.5, y: 0.88, w: 6.23, h: 0.85, fontSize: 18, align: "right", valign: "middle" });
  s.addImage({ path: siteImg, x: M, y: 1.95, w: 7.36, h: 4.6, objectName: "Desktop screenshot", altText: "Screenshot of the demo store homepage on desktop" });
  s.addImage({ path: mobImg, x: 8.3, y: 1.95, w: 2.3, h: 4.6, objectName: "Mobile screenshot", altText: "Screenshot of the demo store on a phone" });
  txt(s, "Desktop", { x: M, y: 6.62, w: 2, h: 0.25, fontSize: 11, color: HEX.mutedDk });
  txt(s, "Phone", { x: 8.3, y: 6.62, w: 2, h: 0.25, fontSize: 11, color: HEX.mutedDk });
  s.addShape(pres.shapes.RECTANGLE, { x: 10.85, y: 1.95, w: 1.88, h: 4.6, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Try this card" });
  txt(s, "TRY THIS", { x: 11.05, y: 2.15, w: 1.5, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.red });
  ["Tap a product for quick view", "Add to cart and check out", "Switch to Bangla", "Build a PC", "Book a repair"].forEach((t, i) => {
    txt(s, "0" + (i + 1), { x: 11.05, y: 2.6 + i * 0.75, w: 0.4, h: 0.3, fontFace: MONO, fontSize: 11, bold: true, color: HEX.mutedDk });
    txt(s, t, { x: 11.05, y: 2.85 + i * 0.75, w: 1.55, h: 0.45, fontSize: 12, color: HEX.white });
  });
  s.addNotes("Hand them a phone with the demo open. Walkthrough: tap the ROG laptop for quick view, add to cart, switch to Bangla, build a PC with a mismatched CPU to show the compatibility warning, then book a service ticket. Everything runs on sample data; nothing is charged.");

  // ---------- 8. Admin ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Solution" });
  kicker(s, "07", "DASHBOARD", false);
  s.addText("Behind the scenes: one dashboard to run the shop", { placeholder: "title" });
  [
    [IC.box, "Inventory and prices", "Update stock from the counter, so the website is always right"],
    [IC.cart, "Orders and delivery", "New-order alerts, courier booking (Pathao, Steadfast, RedX) and invoices"],
    [IC.sms, "Customer messages", "Automatic SMS for order confirmed, shipped and repair ready"],
    [IC.chart, "Daily sales reports", "Best sellers, low stock and online versus walk-in sales at a glance"],
  ].forEach((a, i) => {
    const y = 1.95 + i * 1.15;
    circleIcon(s, a[0], M, y, 0.78, HEX.black, a[1]);
    txt(s, a[1], { x: M + 1.05, y: y + 0.02, w: 5.3, h: 0.38, fontSize: 18, bold: true });
    txt(s, a[2], { x: M + 1.05, y: y + 0.42, w: 5.3, h: 0.45, fontSize: 14, color: HEX.muted });
  });
  const dx = 7.2, dy = 1.95;
  s.addShape(pres.shapes.RECTANGLE, { x: dx, y: dy, w: 5.53, h: 4.55, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Dashboard mock frame" });
  txt(s, "Today at Mabin Computer", { x: dx + 0.3, y: dy + 0.22, w: 5, h: 0.4, fontSize: 15, bold: true, color: HEX.white });
  [["24", "online orders"], ["18", "items low on stock"], ["6", "repair tickets"]].forEach((k, i) => {
    const kx = dx + 0.3 + i * 1.7;
    s.addShape(pres.shapes.RECTANGLE, { x: kx, y: dy + 0.75, w: 1.5, h: 1.1, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "KPI tile " + (i + 1) });
    txt(s, k[0], { x: kx + 0.12, y: dy + 0.83, w: 1.3, h: 0.55, fontSize: 24, bold: true, color: HEX.red });
    txt(s, k[1], { x: kx + 0.12, y: dy + 1.42, w: 1.3, h: 0.35, fontSize: 11, color: HEX.mutedDk });
  });
  s.addChart(pres.charts.BAR, [{ name: "Orders", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], values: [14, 18, 16, 21, 12, 29, 24] }], {
    x: dx + 0.2, y: dy + 2.0, w: 5.1, h: 2.4, barDir: "col", chartColors: [HEX.red], showLegend: false, showTitle: true, title: "Online orders this week (sample)",
    titleColor: HEX.mutedDk, titleFontSize: 11, titleFontFace: "+mn-lt", catAxisLabelColor: HEX.mutedDk, valAxisLabelColor: HEX.mutedDk, catAxisLabelFontSize: 10, valAxisLabelFontSize: 10,
    catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", valGridLine: { color: HEX.char2, size: 0.5 }, catGridLine: { style: "none" }, valAxisHidden: true,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: HEX.mutedDk, dataLabelFontSize: 10, dataLabelFontFace: "+mn-lt", objectName: "Sample orders chart",
  });
  txt(s, "Dashboard preview with sample numbers", { x: dx, y: 6.55, w: 5.5, h: 0.3, fontSize: 11, italic: true, color: HEX.muted });
  s.addNotes("This is a mock of the admin view. The numbers are samples to show layout, not projections.");

  // ---------- 9. Growth ----------
  pres.addSection({ title: "Plan" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "08", "GROWTH", false);
  s.addText("How customers will find the store", { placeholder: "title" });
  [
    [IC.google, "Get found", "Google Business Profile, Maps and SEO for searches like 'laptop shop near me'"],
    [IC.fb, "Get noticed", "Facebook and Instagram shop, weekly deal posts and boosted offers"],
    [IC.cart, "Convert", "Fast mobile checkout, cash on delivery and WhatsApp chat"],
    [IC.star, "Bring them back", "Loyalty points, reviews and service reminders"],
  ].forEach((f, i) => {
    const x = M + i * 3.1, on = i === 2;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 2.8, h: 3.1, fill: { color: on ? HEX.black : HEX.paper }, line: { color: on ? HEX.black : HEX.paper }, objectName: "Funnel step " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, 2.25, 0.72, on ? HEX.red : HEX.black, f[1]);
    txt(s, "0" + (i + 1), { x: x + 1.8, y: 2.3, w: 0.7, h: 0.6, fontFace: MONO, fontSize: 22, bold: true, color: HEX.red, align: "right" });
    txt(s, f[1], { x: x + 0.3, y: 3.2, w: 2.25, h: 0.45, fontSize: 20, bold: true, color: on ? HEX.white : HEX.black });
    txt(s, f[2], { x: x + 0.3, y: 3.72, w: 2.25, h: 1.25, fontSize: 14, color: on ? HEX.mutedDk : HEX.muted });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.35, w: W - 2 * M, h: 1.1, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Funnel takeaway" });
  txt(s, [{ text: "QUICK WIN  ", options: { bold: true, fontFace: MONO } }, { text: "a verified Google Maps listing with photos and both phone numbers can bring calls in the first week, before the store even launches." }], { x: M + 0.3, y: 5.35, w: W - 2 * M - 0.6, h: 1.1, fontSize: 16, color: HEX.white, valign: "middle" });
  s.addNotes("The website is the centre, but traffic comes from Google Maps and Facebook first. The third step is where the new store does its work.");

  // ---------- 10. Roadmap ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "09", "ROADMAP", false);
  s.addText("Live in 12 weeks, in three steps", { placeholder: "title" });
  s.addShape(pres.shapes.LINE, { x: M + 0.3, y: 2.6, w: W - 2 * M - 0.6, h: 0, line: { color: HEX.line, width: 3 }, objectName: "Timeline line" });
  [
    ["WEEKS 1–4", "Launch the store", ["Product photos and catalogue", "Own domain and hosting", "Cash on delivery and pickup", "Google Business Profile"]],
    ["WEEKS 5–8", "Payments and service", ["bKash, Nagad and card gateway", "Courier integration", "Online repair tickets and SMS", "Admin dashboard training"]],
    ["WEEKS 9–12", "Grow", ["Facebook and Instagram shop", "SEO for local searches", "Loyalty points and reviews", "Monthly sales report"]],
  ].forEach((p, i) => {
    const x = M + i * 4.1;
    txt(s, p[0], { x, y: 1.95, w: 3.8, h: 0.35, fontFace: MONO, fontSize: 13, bold: true, color: HEX.redD });
    s.addShape(pres.shapes.OVAL, { x: x + 0.1, y: 2.37, w: 0.46, h: 0.46, fill: { color: i === 0 ? HEX.red : HEX.black }, line: { color: HEX.white, width: 3 }, objectName: "Milestone " + (i + 1) });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 3.1, w: 3.8, h: 2.55, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Phase card " + (i + 1) });
    txt(s, p[1], { x: x + 0.3, y: 3.32, w: 3.3, h: 0.45, fontSize: 20, bold: true });
    txt(s, p[2].map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < p[2].length - 1 } })), { x: x + 0.3, y: 3.9, w: 3.3, h: 1.65, fontSize: 15, color: HEX.black, paraSpaceAfter: 6 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.9, w: W - 2 * M, h: 0.75, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Roadmap takeaway" });
  txt(s, [{ text: "SELLING FROM WEEK 4  ", options: { bold: true, fontFace: MONO, color: HEX.red } }, { text: "cash on delivery and shop pickup go live first, so there's no waiting for payment gateway approval.", options: { color: HEX.white } }], { x: M + 0.3, y: 5.9, w: W - 2 * M - 0.6, h: 0.75, fontSize: 15, valign: "middle" });
  s.addNotes("Sales start in phase 1 with cash on delivery and pickup, so there's no waiting for the payment gateway approval, which can take a few weeks.");

  // ---------- 11. Packages (20% off) ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Plan" });
  kicker(s, "10", "PRICING", true);
  s.addText("Choose a package: 20% off for Mabin Computer", { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: 9.9, y: 0.4, w: 2.83, h: 0.38, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Offer deadline" });
  txt(s, "OFFER ENDS 31 DEC 2026", { x: 9.9, y: 0.4, w: 2.83, h: 0.38, fontFace: MONO, fontSize: 12, bold: true, color: HEX.white, align: "center", valign: "middle" });
  const bdt = n => "BDT " + n.toLocaleString("en-IN");
  const off = n => Math.round(n * 0.8);
  [
    ["Starter", 45000, 3000, ["Online catalogue (up to 300 products)", "Cash on delivery and pickup", "WhatsApp ordering", "Google Business Profile setup"], "BEST TO START SMALL"],
    ["Growth", 85000, 5000, ["Everything in Starter", "bKash, Nagad and card payments", "PC Builder and service tickets", "Admin dashboard and SMS alerts"], "RECOMMENDED FOR MABIN"],
    ["Pro", 150000, 8000, ["Everything in Growth", "Android + iOS mobile app", "Courier and stock sync", "Facebook shop and SEO for 3 months", "Loyalty points and reports"], "FULL PACKAGE + MOBILE APP"],
  ].forEach(([name, one, mon, feats, foot], i) => {
    const x = M + i * 4.1, y = 1.95, hl = i === 1;
    const fg = hl ? HEX.black : HEX.white, mt = hl ? HEX.muted : HEX.mutedDk;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.8, h: 4.45, fill: { color: hl ? HEX.white : HEX.char }, line: { color: hl ? HEX.white : HEX.char2 }, objectName: "Package " + name });
    txt(s, name, { x: x + 0.3, y: y + 0.25, w: 2, h: 0.45, fontSize: 22, bold: true, color: fg });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 2.55, y: y + 0.28, w: 0.95, h: 0.34, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Discount tag" });
    txt(s, "20% OFF", { x: x + 2.55, y: y + 0.28, w: 0.95, h: 0.34, fontFace: MONO, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
    txt(s, bdt(one), { x: x + 0.3, y: y + 0.85, w: 3.3, h: 0.32, fontSize: 14, color: mt, strike: "sngStrike" });
    txt(s, bdt(off(one)), { x: x + 0.3, y: y + 1.15, w: 3.3, h: 0.6, fontSize: 30, bold: true, color: HEX.red });
    txt(s, [{ text: "one-time + " }, { text: bdt(mon), options: { strike: "sngStrike" } }, { text: " " + bdt(off(mon)) + "/month", options: { bold: true, color: fg } }], { x: x + 0.3, y: y + 1.8, w: 3.3, h: 0.32, fontSize: 12, color: mt });
    s.addShape(pres.shapes.LINE, { x: x + 0.3, y: y + 2.3, w: 3.2, h: 0, line: { color: hl ? HEX.line : HEX.char2, width: 1 }, objectName: "Divider" });
    txt(s, feats.map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < feats.length - 1 } })), { x: x + 0.3, y: y + 2.45, w: 3.3, h: 1.45, fontSize: 13, color: fg, paraSpaceAfter: 3 });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: y + 3.95, w: 3.2, h: 0.32, fill: { color: hl ? HEX.black : HEX.char2 }, line: { color: hl ? HEX.black : HEX.char2 }, objectName: "Package label" });
    txt(s, foot, { x: x + 0.3, y: y + 3.95, w: 3.2, h: 0.32, fontFace: MONO, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
  });
  txt(s, [
    { text: "EASY PAYMENT  ", options: { fontFace: MONO, bold: true, color: HEX.red } },
    { text: "50% advance, 50% at launch", options: { bold: true, color: HEX.white } },
    { text: "   ·   Monthly fee covers hosting, security updates and support. 20% off applies to both prices.", options: { color: HEX.mutedDk } },
  ], { x: M, y: 6.5, w: W - 2 * M - 0.8, h: 0.34, fontSize: 12, valign: "middle" });
  s.addNotes("The 20% discount is valid until 31 December 2026. All prices are 20% below the original list: Starter BDT 36,000 + 2,400/month, Growth BDT 68,000 + 4,000/month, Pro BDT 1,20,000 + 6,400/month. Lead with Growth: it matches the demo they just saw. Starter is the fallback if budget is tight. Payment is in two parts: 50% advance to start, 50% at launch. Pro adds a branded Android and iOS app for repeat customers.");

  // ---------- Value / payback ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "11", "VALUE", false);
  s.addText("The store pays for itself", { placeholder: "title" });
  [
    ["1 laptop", "one extra sale a month covers the BDT 4,000 monthly fee"],
    ["3 laptops", "three extra sales a month recover the Growth package in about 9 months"],
    ["24/7", "orders keep coming in even when the shop is closed"],
  ].forEach((t, i) => {
    const x = M + i * 4.1, on = i === 1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 3.8, h: 1.95, fill: { color: on ? HEX.red : HEX.paper }, line: { color: on ? HEX.red : HEX.paper }, objectName: "Value tile " + (i + 1) });
    txt(s, t[0], { x: x + 0.3, y: 2.15, w: 3.3, h: 0.7, fontSize: 34, bold: true, color: on ? HEX.white : HEX.red });
    txt(s, t[1], { x: x + 0.3, y: 2.9, w: 3.3, h: 0.85, fontSize: 15, color: on ? HEX.white : HEX.black });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 4.2, w: W - 2 * M, h: 1.75, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Payback example" });
  txt(s, "THE MATHS, AS AN EXAMPLE", { x: M + 0.4, y: 4.4, w: 6, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.red });
  [
    ["3 laptops × BDT 4,000 profit", "= BDT 12,000 a month"],
    ["− BDT 4,000 monthly fee", "= BDT 8,000 a month extra"],
    ["BDT 68,000 ÷ 8,000", "≈ 9 months to recover"],
  ].forEach((c, i) => {
    const x = M + 0.4 + i * 3.95;
    txt(s, c[0], { x, y: 4.85, w: 3.7, h: 0.4, fontSize: 15, color: HEX.mutedDk });
    txt(s, c[1], { x, y: 5.25, w: 3.7, h: 0.5, fontSize: 20, bold: true, color: HEX.white });
  });
  txt(s, "Assumes about BDT 4,000 profit per laptop. We'll redo these numbers together with your real margins.", { x: M, y: 6.2, w: W - 2 * M - 0.8, h: 0.3, fontSize: 11, color: HEX.muted });
  s.addNotes("This is the slide the owner cares about most. Keep it simple: one extra laptop a month pays the monthly fee; three extra a month pays back Growth in about 9 months. The BDT 4,000 profit per laptop is an assumption, so ask the owner for their real margin and redo the maths together.");

  // ---------- 12. Monthly marketing ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "12", "MARKETING", false);
  s.addText("Monthly marketing: keep customers coming back", { placeholder: "title" });
  [
    ["Lite", 6000, ["Social media posts on Facebook and Instagram", "Product and offer designs in the shop's branding", "Local SEO: rank the shop higher on Google Maps"], "START WITH THE BASICS"],
    ["Premium", 12000, ["Social media posts on Facebook and Instagram", "Reels and short videos", "On-page SEO: make the site rank higher on Google", "Off-page SEO: links from other sites and listings"], "MORE REACH, MORE SALES"],
  ].forEach(([name, price, feats, foot], i) => {
    const x = M + i * 6.17, y = 1.95, w = 5.96, h = 4.35, dk = i === 1;
    const fg = dk ? HEX.white : HEX.black, mt = dk ? HEX.mutedDk : HEX.muted;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: dk ? HEX.black : HEX.paper }, line: { color: dk ? HEX.black : HEX.paper }, objectName: "Marketing " + name });
    txt(s, name, { x: x + 0.4, y: y + 0.3, w: 3, h: 0.45, fontSize: 22, bold: true, color: fg });
    txt(s, [{ text: bdt(price), options: { bold: true, color: HEX.red } }, { text: " /month", options: { fontSize: 14, color: mt } }], { x: x + 0.4, y: y + 0.8, w: 5, h: 0.6, fontSize: 30, valign: "bottom" });
    s.addShape(pres.shapes.LINE, { x: x + 0.4, y: y + 1.6, w: w - 0.8, h: 0, line: { color: dk ? HEX.char2 : HEX.line, width: 1 }, objectName: "Divider" });
    feats.forEach((f, j) => {
      const fy = y + 1.82 + j * 0.47;
      circleIcon(s, IC.check, x + 0.4, fy, 0.3, dk ? HEX.red : HEX.black, name + " item " + (j + 1));
      txt(s, f, { x: x + 0.85, y: fy - 0.04, w: w - 1.25, h: 0.38, fontSize: 14, color: fg, valign: "middle" });
    });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.4, y: y + h - 0.6, w: w - 0.8, h: 0.34, fill: { color: dk ? HEX.red : HEX.black }, line: { color: dk ? HEX.red : HEX.black }, objectName: "Marketing label" });
    txt(s, foot, { x: x + 0.4, y: y + h - 0.6, w: w - 0.8, h: 0.34, fontFace: MONO, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
  });
  txt(s, "Marketing packages run alongside any website package and are billed monthly.", { x: M, y: 6.48, w: W - 2 * M - 0.8, h: 0.3, fontSize: 11, color: HEX.muted });
  s.addNotes("Monthly marketing keeps the store busy after launch. Lite at BDT 6,000/month covers regular posts and local SEO. Premium at BDT 12,000/month adds reels plus on-page and off-page SEO. Suggest starting with Lite and moving up once orders come in.");

  // ---------- 12. About me ----------
  pres.addSection({ title: "Close" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Close" });
  kicker(s, "13", "ABOUT ME", false);
  s.addText("Who will build your store", { placeholder: "title" });
  // left: identity card
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 1.95, w: 4.6, h: 4.7, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "About card" });
  devLogo(s, M + 0.4, 2.3, 0.6, true);
  txt(s, ME.name, { x: M + 0.4, y: 3.05, w: 3.9, h: 0.5, fontSize: 26, bold: true, color: HEX.white });
  txt(s, "PRINCIPAL SOFTWARE ENGINEER", { x: M + 0.4, y: 3.55, w: 3.9, h: 0.3, fontFace: MONO, fontSize: 11, bold: true, color: HEX.red });
  txt(s, "Full-stack engineer and system architect. I build online stores, custom CRMs, booking platforms and mobile apps for businesses in Bangladesh, the UK, Australia and Europe.", { x: M + 0.4, y: 3.92, w: 3.9, h: 1.15, fontSize: 13, color: HEX.mutedDk });
  txt(s, [
    { text: ME.web, options: { hyperlink: { url: "https://" + ME.web }, color: HEX.red, bold: true, breakLine: true } },
    { text: ME.email, options: { hyperlink: { url: "mailto:" + ME.email }, color: HEX.white, bold: true, breakLine: true } },
    { text: "WhatsApp " + ME.phone, options: { hyperlink: { url: ME.wa }, color: HEX.white, bold: true, breakLine: true } },
    { text: ME.addr1 + ", " + ME.addr2, options: { color: HEX.mutedDk } },
  ], { x: M + 0.4, y: 5.15, w: 3.9, h: 1.35, fontSize: 12, valign: "top", paraSpaceAfter: 3 });
  // right: what I do
  txt(s, "WHAT I DO FOR MABIN", { x: 5.7, y: 1.95, w: 6, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.redD });
  [
    [IC.code, "Build the online store", "Catalogue, cart, checkout, PC Builder and service booking, fast on phones"],
    [IC.paint, "Design and branding", "Logo, product photos and a clean look that matches the shop"],
    [IC.plug, "Connect payments and delivery", "bKash, Nagad, cards, courier booking and SMS alerts"],
    [IC.headset, "Launch and support", "Google listing, Facebook shop, training and ongoing help after launch"],
  ].forEach((r, i) => {
    const y = 2.4 + i * 0.88;
    circleIcon(s, r[0], 5.7, y, 0.62, i === 0 ? HEX.red : HEX.black, r[1]);
    txt(s, r[1], { x: 6.5, y: y - 0.02, w: 6.2, h: 0.38, fontSize: 18, bold: true });
    txt(s, r[2], { x: 6.5, y: y + 0.36, w: 6.2, h: 0.4, fontSize: 14, color: HEX.muted });
  });
  // proof row
  [
    ["45+", "projects delivered"],
    ["Web · App · Cloud", "Laravel, Next.js, Flutter, AWS"],
    ["Fixed price", "written scope, you own the code"],
  ].forEach((st, i) => {
    const x = 5.7 + i * 2.37;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 5.95, w: 2.24, h: 0.7, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Proof " + (i + 1) });
    txt(s, st[0], { x: x + 0.15, y: 5.99, w: 2.0, h: 0.32, fontSize: 15, bold: true, color: i === 0 ? HEX.red : HEX.black });
    txt(s, st[1], { x: x + 0.15, y: 6.3, w: 2.05, h: 0.28, fontSize: 10, color: HEX.muted });
  });
  s.addNotes("Introduce yourself briefly: who you are, that you built everything they've seen today, and how to reach you. Add years of experience or past projects here if you want to.");

  // ---------- 13. Next steps + contact ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Close" });
  kicker(s, "14", "NEXT STEPS", true);
  s.addText("Let's put Mabin online", { placeholder: "title" });
  [
    ["Walk through the demo together", "30 minutes at the shop, on your own phone"],
    ["Share your product list and prices", "An Excel sheet or photos of price lists is enough to start"],
    ["Pick a package and start", "Pay 50% to start; store live within 4 weeks"],
  ].forEach((st, i) => {
    const y = 2.05 + i * 1.15;
    s.addShape(pres.shapes.RECTANGLE, { x: M, y, w: 0.85, h: 0.85, fill: { color: i === 0 ? HEX.red : HEX.char2 }, line: { color: i === 0 ? HEX.red : HEX.char2 }, objectName: "Step " + (i + 1) + " block" });
    txt(s, "0" + (i + 1), { x: M, y, w: 0.85, h: 0.85, fontFace: MONO, fontSize: 24, bold: true, color: HEX.white, align: "center", valign: "middle" });
    txt(s, st[0], { x: M + 1.15, y: y + 0.02, w: 5.6, h: 0.42, fontSize: 21, bold: true, color: HEX.white });
    txt(s, st[1], { x: M + 1.15, y: y + 0.46, w: 5.6, h: 0.38, fontSize: 15, color: HEX.mutedDk });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.55, w: 6.55, h: 1.1, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Reassurance" });
  circleIcon(s, IC.check, M + 0.3, 5.82, 0.56, HEX.red, "No technical work");
  txt(s, "You don't need any technical skills. Setup, training and support after launch are all on me.", { x: M + 1.1, y: 5.55, w: 5.25, h: 1.1, fontSize: 15, color: HEX.white, valign: "middle" });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.55, y: 1.95, w: 5.18, h: 4.7, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "Contact card" });
  txt(s, "CONTACT", { x: 7.95, y: 2.25, w: 3, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.redD });
  devLogo(s, 7.95, 2.7, 0.55, false);
  txt(s, ME.name + " · Software engineer", { x: 7.95, y: 3.4, w: 4.4, h: 0.4, fontSize: 16, bold: true, color: HEX.black });
  contactRows(s, 7.95, 3.85, false, 0.5, 15);
  s.addShape(pres.shapes.RECTANGLE, { x: 7.95, y: 6.1, w: 4.38, h: 0.4, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Demo link block closing" });
  txt(s, [{ text: "LIVE DEMO  ", options: { fontFace: MONO, bold: true } }, { text: DEMO_URL, options: { bold: true, hyperlink: { url: "https://" + DEMO_URL } } }], { x: 8.1, y: 6.1, w: 4.2, h: 0.4, fontSize: 12, color: HEX.white, valign: "middle" });
  s.addNotes("Close by asking for the 30-minute walkthrough rather than a signature. Leave the demo link and your contact details with them.");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch(e => { console.error(e); process.exit(1); });
