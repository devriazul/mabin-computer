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
  headFontFace: "Kohinoor Bangla",
  bodyFontFace: "Kohinoor Bangla",
  colors: { dk1: HEX.black, lt1: HEX.white, dk2: HEX.char, lt2: HEX.paper, accent1: HEX.red, accent2: HEX.char2, accent3: HEX.redD, accent4: "71717A", accent5: "D4D4D8", accent6: "52525B", hlink: HEX.red, folHlink: HEX.redD },
};
const MONO = "Courier New";
const LBL = "Kohinoor Bangla";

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
    { text: { text: "মাবিন কম্পিউটার · অনলাইন স্টোর প্রপোজাল", options: { x: M + 1.08, y: 6.96, w: 5, h: 0.28, fontSize: 10, fontFace: LBL, color: dark ? HEX.mutedDk : HEX.muted, valign: "middle" } } },
  ];
  const titlePh = (color) => ({ placeholder: { options: { name: "title", type: "title", x: M, y: 0.88, w: W - 2 * M, h: 0.85, fontSize: 28, bold: true, fontFace: LBL, color, valign: "middle", align: "left" }, text: "" } });
  pres.defineSlideMaster({
    title: "TITLE_DARK", background: { color: HEX.black },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: M, y: 2.05, w: 6.1, h: 1.55, fontSize: 34, bold: true, fontFace: LBL, color: C.background1, valign: "top", align: "left" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: M, y: 3.75, w: 5.8, h: 0.9, fontSize: 16, fontFace: LBL, lineSpacingMultiple: 1.0, color: HEX.mutedDk, valign: "top", align: "left" }, text: "" } },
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
  const txt = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: LBL, lineSpacingMultiple: 1.0, fontSize: 15, color: C.text1, valign: "top" }, o));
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
      [IC.wa, ME.phone + "  (WhatsApp / কল)", ME.wa],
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
  s.addText([{ text: "শরীয়তপুরের " }, { text: "প্রথম", options: { color: HEX.red } }, { text: " অনলাইন কম্পিউটার শপ" }], { placeholder: "title" });
  s.addText("পুরো একটা অনলাইন স্টোর আর মার্কেটিং প্ল্যান। ৪ সপ্তাহেই অনলাইনে বিক্রি শুরু, ডেমো আজই চালিয়ে দেখুন।", { placeholder: "body" });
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
  s.addNotes("শুরুতেই আসল কথাটা বলুন: মাবিন হবে শরীয়তপুরের প্রথম কম্পিউটার দোকান, যেখান থেকে অনলাইনে অর্ডার করা যাবে। ডেমো লাইভ আছে, মিটিংয়ের মধ্যেই উনারা ফোনে চালিয়ে দেখতে পারবেন। আপনার নম্বর এই স্লাইডে আর শেষের দুইটাতে আছে।");

  // ---------- 2. The gap (original store photo) ----------
  pres.addSection({ title: "Today" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Today" });
  kicker(s, "01", "TODAY", false);
  s.addText("দোকানের নাম সবাই চেনে, কিন্তু অনলাইনে মাবিন নেই", { placeholder: "title" });
  s.addImage({ path: shopImg, x: M, y: 1.95, w: 5.6, h: 4.2, sizing: { type: "cover", w: 5.6, h: 4.2 }, objectName: "Shop photo", altText: "Mabin Computer storefront at night" });
  txt(s, "মাবিন কম্পিউটার এখন: তিনটা লাইটিং সাইনবোর্ড, ROG ব্র্যান্ডিং আর ভরা শোকেস", { x: M, y: 6.25, w: 5.6, h: 0.5, fontSize: 12, color: HEX.muted });
  [
    ["নামী ব্র্যান্ডের প্রোডাক্ট", "ASUS, ROG, TP-Link, Tenda, Epson, Canon সবই আছে"],
    ["নিজস্ব সার্ভিস সেন্টার", "সার্ভিসিং নিজেরাই দেন, যেটা অনলাইন শপ পারে না"],
    ["দুইটা হটলাইন, একটা ইমেইল", "কাস্টমাররা এমনিতেই ফোনে যোগাযোগ করেন"],
  ].forEach((r, i) => {
    const y = 2.0 + i * 1.0;
    circleIcon(s, IC.check, 6.75, y, 0.55, HEX.black, "Strength " + (i + 1));
    txt(s, r[0], { x: 7.5, y: y - 0.02, w: 5.2, h: 0.35, fontSize: 17, bold: true });
    txt(s, r[1], { x: 7.5, y: y + 0.34, w: 5.2, h: 0.4, fontSize: 14, color: HEX.muted });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.75, y: 5.05, w: 5.98, h: 1.1, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Gap callout" });
  circleIcon(s, IC.times, 6.95, 5.32, 0.56, HEX.red, "Gap");
  txt(s, [{ text: "সমস্যাটা হলো: ", options: { bold: true, color: HEX.red } }, { text: "গুগলে মাবিন কম্পিউটার লিখে সার্চ দিলে কোনো ওয়েবসাইট, প্রোডাক্ট লিস্ট বা অনলাইনে অর্ডারের সুযোগ আসে না", options: { color: HEX.white } }], { x: 7.7, y: 5.05, w: 4.85, h: 1.1, fontSize: 15, valign: "middle" });
  s.addNotes("ভালো দিকগুলো দোকানের সামনে দাঁড়ালেই বোঝা যায়: ব্র্যান্ডের সাইনবোর্ড, শোকেস, সার্ভিস সেন্টারের সাইন, সাইনবোর্ডে ফোন নম্বর। আর সমস্যা হলো, দোকানের নাম দিয়ে সার্চ দিলে অনলাইনে কিছুই আসে না।");

  // ---------- 3. Market ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Today" });
  kicker(s, "02", "MARKET", true);
  s.addText("কম্পিউটার কেনার আগে মানুষ এখন অনলাইনে দেখে নেয়", { placeholder: "title" });
  [
    ["৳72,000 কোটি", "২০২৫ সালে দেশের ই-কমার্স বাজার (প্রায় $6.0 বিলিয়ন)", "ECDB"],
    ["৳16,800 কোটি", "এর মধ্যে শুধু ইলেকট্রনিক্স (প্রায় $1.4 বিলিয়ন)", "ECDB"],
    ["57 লাখ", "Star Tech-এর ওয়েবসাইটে এক মাসে ভিজিট (ফেব্রুয়ারি ২০২৫)", "Dhaka Tribune (SEMrush)"],
  ].forEach((st, i) => {
    const x = M + i * 4.1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 3.8, h: 2.75, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Stat card " + (i + 1) });
    txt(s, st[0], { x: x + 0.3, y: 2.2, w: 3.3, h: 1.0, fontSize: 36, bold: true, color: HEX.red });
    txt(s, st[1], { x: x + 0.3, y: 3.3, w: 3.3, h: 0.75, fontSize: 16, color: HEX.white });
    txt(s, "সূত্র: " + st[2], { x: x + 0.3, y: 4.2, w: 3.3, h: 0.35, fontSize: 11, color: HEX.mutedDk });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.05, w: W - 2 * M, h: 1.3, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "So-what banner" });
  circleIcon(s, IC.search, M + 0.3, 5.35, 0.7, HEX.red, "Search");
  txt(s, [{ text: "তাহলে দাঁড়াল: ", options: { bold: true, color: HEX.redD } }, { text: "ঢাকার সাইটগুলো এখন শরীয়তপুরেও ডেলিভারি দেয়। কাস্টমার আগে ফোনে ওদের দাম দেখে; সেখানে মাবিন না থাকলে বিক্রিটা ঢাকায় চলে যায়।", options: { color: HEX.black } }], { x: M + 1.3, y: 5.05, w: 10.5, h: 1.3, fontSize: 17, valign: "middle" });
  s.addNotes("বাজারের সংখ্যাগুলো ECDB-এর হিসাব, অন্য জায়গায় একটু কমবেশি আছে, তাই 'প্রায়' বলে বলবেন। Star Tech-এর সংখ্যাটা দেখায় একটা অনলাইন কম্পিউটার শপে কত মানুষ ঢোকে।");

  // ---------- 4. Competitors ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Today" });
  kicker(s, "03", "COMPETITION", false);
  s.addText("বড় চেইন শপ অনলাইনে এগিয়ে, মাবিনের আছে লোকাল ভরসা", { placeholder: "title" });
  const hdr = (t, red) => ({ text: t, options: { bold: true, color: HEX.white, fill: { color: red ? HEX.red : HEX.black }, align: "center", valign: "middle" } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ align: "center", valign: "middle", color: HEX.black }, o) });
  const Y = (t = "আছে") => cell(t, { bold: true }), N = (t = "নেই") => cell(t, { color: HEX.redD, bold: true });
  const hi = (t = "আছে") => cell(t, { bold: true, fill: { color: HEX.soft } });
  s.addTable([
    [hdr("সুবিধা"), hdr("ঢাকার বড় অনলাইন শপ"), hdr("মাবিন এখন"), hdr("ওয়েবসাইট চালুর পর", true)],
    [cell("দামসহ অনলাইন প্রোডাক্ট লিস্ট", { align: "left" }), Y(), N(), hi()],
    [cell("বিকাশ / নগদ / ক্যাশ অন ডেলিভারি", { align: "left" }), Y(), N("শুধু দোকানে"), hi()],
    [cell("পিসি বিল্ডার (পার্টস মিলিয়ে দেখা)", { align: "left" }), Y(), N(), hi()],
    [cell("একই দিনে দোকান থেকে পিকআপ", { align: "left" }), cell("অল্প কিছু ব্রাঞ্চে"), Y(), hi("আছে + অনলাইনে বুকিং")],
    [cell("নিজের সার্ভিস সেন্টার, চেনা মুখ", { align: "left" }), cell("সিরিয়াল ধরে"), Y(), hi("আছে + অনলাইন টিকিট")],
    [cell("বাংলায় কথা, WhatsApp-এ সাপোর্ট", { align: "left" }), cell("কিছুটা"), Y("ফোনে"), hi()],
  ], { x: M, y: 1.95, w: W - 2 * M, colW: [4.0, 2.7, 2.6, 2.833], rowH: 0.6, fontSize: 15, fontFace: LBL, border: { type: "solid", pt: 1, color: HEX.line }, fill: { color: HEX.white }, objectName: "Comparison table" });
  txt(s, "বড় শপ বলতে Star Tech, Ryans, Tech Land। মোটামুটি ধারণা দেওয়ার জন্য তুলনা, পুরো অডিট না।", { x: M, y: 6.35, w: W - 2 * M, h: 0.35, fontSize: 11, color: HEX.muted });
  s.addNotes("মূল কথা: বড় শপের সাথে সাইজে পাল্লা দেওয়ার দরকার নেই। ওদের মতো অনলাইন সুবিধা আর সাথে মাবিনের নিজের দোকান, সার্ভিস সেন্টার, চেনা কাস্টমার — এই মিলেই মাবিন এগিয়ে।");

  // ---------- 5. First mover ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Today" });
  kicker(s, "04", "OPPORTUNITY", true);
  s.addText("শরীয়তপুরে সবার আগে অনলাইনে বিক্রির সুযোগ", { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 1.95, w: 4.3, h: 4.6, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "First mover card" });
  circleIcon(s, IC.map, M + 0.4, 2.25, 0.85, HEX.black, "Location");
  txt(s, "#1", { x: M + 0.4, y: 3.2, w: 3.6, h: 1.3, fontSize: 84, bold: true, color: HEX.white });
  txt(s, "সদরে এখনো কোনো কম্পিউটার দোকান অনলাইনে অর্ডার নেয় না। যে আগে শুরু করবে, গুগলে তার নামই আগে আসবে।", { x: M + 0.4, y: 4.6, w: 3.6, h: 1.7, fontSize: 16, color: HEX.white });
  [
    [IC.search, "গুগলে সবার আগে মাবিন", "'laptop shop Shariatpur' বা 'computer shop near me' লিখলে প্রথমেই যেন মাবিন আসে"],
    [IC.bolt, "ঢাকার চেয়ে আগে ডেলিভারি", "ঢাকার সাইটে অর্ডার দিলে ২-৩ দিন লাগে, মাবিন সদরে সেদিনই পৌঁছে দেবে"],
    [IC.users, "রিভিউ আগেভাগে জমান", "যে দোকান আগে গুগল রিভিউ আর ফেসবুক ফলোয়ার পায়, পরে তাকে ধরা কঠিন"],
  ].forEach((f, i) => {
    const y = 2.05 + i * 1.5;
    circleIcon(s, f[0], 5.45, y, 0.75, HEX.char2, f[1]);
    txt(s, f[1], { x: 6.45, y: y + 0.02, w: 6.2, h: 0.42, fontSize: 20, bold: true, color: HEX.white });
    txt(s, f[2], { x: 6.45, y: y + 0.48, w: 6.2, h: 0.75, fontSize: 15, color: HEX.mutedDk });
  });
  s.addNotes("লোকাল পয়েন্টটা জোর দিয়ে বলবেন: পুরো অনলাইন স্টোরসহ মাবিন হবে সদরের প্রথম কম্পিউটার দোকান। গুগলের র‍্যাংক আর রিভিউ সময়ের সাথে জমে, যে আগে শুরু করে সে-ই সুবিধা পায়। ঢাকার ডেলিভারির সময়টা আনুমানিক, মালিকের নিজের অভিজ্ঞতা জিজ্ঞেস করে নিন।");

  // ---------- 6. Features ----------
  pres.addSection({ title: "Solution" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Solution" });
  kicker(s, "05", "SOLUTION", false);
  s.addText("মাবিনের অনলাইন স্টোরে যা যা থাকবে", { placeholder: "title" });
  [
    [IC.cart, "সব প্রোডাক্ট অনলাইনে", "ল্যাপটপ, গেমিং, রাউটার, প্রিন্টার, এক্সেসরিজ — দাম আর স্টকসহ"],
    [IC.mobile, "দেশি পেমেন্ট", "বিকাশ, নগদ, রকেট, কার্ড, ক্যাশ অন ডেলিভারি; কিছু কার্ডে EMI"],
    [IC.desktop, "পিসি বিল্ডার", "কাস্টমার পার্টস বাছবে, সাইট মিলিয়ে দেখবে, দোকান বানিয়ে দেবে"],
    [IC.cog, "সার্ভিস বুকিং", "অনলাইনে রিপেয়ারের সিরিয়াল, আপডেট যাবে SMS-এ"],
    [IC.lang, "বাংলা আর ইংরেজি", "এক ট্যাপে ভাষা বদল, মোবাইলে চালানোর মতো করে বানানো"],
    [IC.wa, "WhatsApp আর ফেসবুক", "কেনার আগে চ্যাট, প্রোডাক্ট সরাসরি শেয়ার"],
  ].forEach((f, i) => {
    const x = M + (i % 3) * 4.1, y = 1.95 + Math.floor(i / 3) * 2.4;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.8, h: 2.15, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Feature card " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, y + 0.28, 0.62, i % 2 ? HEX.black : HEX.red, f[1]);
    txt(s, f[1], { x: x + 0.3, y: y + 1.0, w: 3.3, h: 0.4, fontSize: 18, bold: true });
    txt(s, f[2], { x: x + 0.3, y: y + 1.4, w: 3.3, h: 0.7, fontSize: 14, color: HEX.muted });
  });
  s.addNotes("সব ফিচার ডেমোতে চলে। শুধু পেমেন্ট গেটওয়ে, SMS আর আসল WhatsApp লিংকের জন্য দোকানের মার্চেন্ট অ্যাকাউন্ট লাগবে।");

  // ---------- 7. Demo ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Solution" });
  kicker(s, "06", "LIVE DEMO", true);
  s.addText("ডেমোটা এখনই চালিয়ে দেখুন", { placeholder: "title" });
  txt(s, [{ text: DEMO_URL, options: { bold: true, color: HEX.red, hyperlink: { url: "https://" + DEMO_URL } } }], { x: 6.5, y: 0.88, w: 6.23, h: 0.85, fontSize: 18, align: "right", valign: "middle" });
  s.addImage({ path: siteImg, x: M, y: 1.95, w: 7.36, h: 4.6, objectName: "Desktop screenshot", altText: "Screenshot of the demo store homepage on desktop" });
  s.addImage({ path: mobImg, x: 8.3, y: 1.95, w: 2.3, h: 4.6, objectName: "Mobile screenshot", altText: "Screenshot of the demo store on a phone" });
  txt(s, "ডেস্কটপ", { x: M, y: 6.62, w: 2, h: 0.25, fontSize: 11, color: HEX.mutedDk });
  txt(s, "মোবাইল", { x: 8.3, y: 6.62, w: 2, h: 0.25, fontSize: 11, color: HEX.mutedDk });
  s.addShape(pres.shapes.RECTANGLE, { x: 10.85, y: 1.95, w: 1.88, h: 4.6, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Try this card" });
  txt(s, "TRY THIS", { x: 11.05, y: 2.15, w: 1.5, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.red });
  ["যেকোনো প্রোডাক্টে ট্যাপ করুন", "কার্টে নিয়ে চেকআউট", "বাংলায় সুইচ করুন", "নিজের পিসি বানান", "রিপেয়ার বুক করুন"].forEach((t, i) => {
    txt(s, "0" + (i + 1), { x: 11.05, y: 2.6 + i * 0.75, w: 0.4, h: 0.3, fontFace: MONO, fontSize: 11, bold: true, color: HEX.mutedDk });
    txt(s, t, { x: 11.05, y: 2.85 + i * 0.75, w: 1.55, h: 0.45, fontSize: 12, color: HEX.white });
  });
  s.addNotes("ডেমো খুলে উনার হাতে ফোনটা দিন। ROG ল্যাপটপে ট্যাপ করে কুইক ভিউ, কার্টে নেওয়া, বাংলায় সুইচ, ভুল CPU দিয়ে পিসি বানিয়ে ওয়ার্নিংটা দেখানো, তারপর একটা সার্ভিস টিকিট। সব উদাহরণ ডেটা, কোনো টাকা কাটবে না।");

  // ---------- 8. Admin ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Solution" });
  kicker(s, "07", "DASHBOARD", false);
  s.addText("দোকান চালানোর জন্য একটাই ড্যাশবোর্ড", { placeholder: "title" });
  [
    [IC.box, "স্টক আর দাম", "কাউন্টার থেকে স্টক আপডেট, ওয়েবসাইটেও সাথে সাথে"],
    [IC.cart, "অর্ডার আর ডেলিভারি", "নতুন অর্ডারের নোটিফিকেশন, Pathao/Steadfast/RedX বুকিং, ইনভয়েস"],
    [IC.sms, "কাস্টমারকে মেসেজ", "অর্ডার কনফার্ম, পাঠানো হলো, রিপেয়ার রেডি — নিজে থেকেই SMS যাবে"],
    [IC.chart, "প্রতিদিনের সেলস রিপোর্ট", "কোনটা বেশি চলছে, কোনটার স্টক কম, অনলাইন আর দোকানের বিক্রি আলাদা করে"],
  ].forEach((a, i) => {
    const y = 1.95 + i * 1.15;
    circleIcon(s, a[0], M, y, 0.78, HEX.black, a[1]);
    txt(s, a[1], { x: M + 1.05, y: y + 0.02, w: 5.3, h: 0.38, fontSize: 18, bold: true });
    txt(s, a[2], { x: M + 1.05, y: y + 0.42, w: 5.3, h: 0.45, fontSize: 14, color: HEX.muted });
  });
  const dx = 7.2, dy = 1.95;
  s.addShape(pres.shapes.RECTANGLE, { x: dx, y: dy, w: 5.53, h: 4.55, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Dashboard mock frame" });
  txt(s, "আজকের হিসাব · মাবিন কম্পিউটার", { x: dx + 0.3, y: dy + 0.22, w: 5, h: 0.4, fontSize: 15, bold: true, color: HEX.white });
  [["24", "অনলাইন অর্ডার"], ["18", "প্রোডাক্টের স্টক কম"], ["6", "রিপেয়ার টিকিট"]].forEach((k, i) => {
    const kx = dx + 0.3 + i * 1.7;
    s.addShape(pres.shapes.RECTANGLE, { x: kx, y: dy + 0.75, w: 1.5, h: 1.1, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "KPI tile " + (i + 1) });
    txt(s, k[0], { x: kx + 0.12, y: dy + 0.83, w: 1.3, h: 0.55, fontSize: 24, bold: true, color: HEX.red });
    txt(s, k[1], { x: kx + 0.12, y: dy + 1.42, w: 1.3, h: 0.35, fontSize: 11, color: HEX.mutedDk });
  });
  s.addChart(pres.charts.BAR, [{ name: "Orders", labels: ["সোম", "মঙ্গল", "বুধ", "বৃহস্পতি", "শুক্র", "শনি", "রবি"], values: [14, 18, 16, 21, 12, 29, 24] }], {
    x: dx + 0.2, y: dy + 2.0, w: 5.1, h: 2.4, barDir: "col", chartColors: [HEX.red], showLegend: false, showTitle: true, title: "এই সপ্তাহের অনলাইন অর্ডার (উদাহরণ)",
    titleColor: HEX.mutedDk, titleFontSize: 11, titleFontFace: LBL, catAxisLabelColor: HEX.mutedDk, valAxisLabelColor: HEX.mutedDk, catAxisLabelFontSize: 10, valAxisLabelFontSize: 10,
    catAxisLabelFontFace: LBL, valAxisLabelFontFace: LBL, valGridLine: { color: HEX.char2, size: 0.5 }, catGridLine: { style: "none" }, valAxisHidden: true,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: HEX.mutedDk, dataLabelFontSize: 10, dataLabelFontFace: LBL, objectName: "Sample orders chart",
  });
  txt(s, "সংখ্যাগুলো শুধু উদাহরণ হিসেবে দেওয়া", { x: dx, y: 6.55, w: 5.5, h: 0.3, fontSize: 11, color: HEX.muted });
  s.addNotes("এটা অ্যাডমিন প্যানেলের একটা নমুনা। সংখ্যাগুলো শুধু দেখানোর জন্য, কোনো প্রজেকশন না।");

  // ---------- 9. Growth ----------
  pres.addSection({ title: "Plan" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "08", "GROWTH", false);
  s.addText("কাস্টমার স্টোরটা খুঁজে পাবে কীভাবে", { placeholder: "title" });
  [
    [IC.google, "গুগলে পাওয়া", "Google Business Profile, Maps আর 'laptop shop near me' টাইপ সার্চে SEO"],
    [IC.fb, "ফেসবুকে নজর", "ফেসবুক-ইনস্টাগ্রাম শপ, প্রতি সপ্তাহে অফার পোস্ট আর বুস্ট"],
    [IC.cart, "অর্ডার পাওয়া", "মোবাইলে সহজ চেকআউট, ক্যাশ অন ডেলিভারি, WhatsApp চ্যাট"],
    [IC.star, "বারবার ফেরানো", "পয়েন্ট, রিভিউ আর সার্ভিসিংয়ের রিমাইন্ডার"],
  ].forEach((f, i) => {
    const x = M + i * 3.1, on = i === 2;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 2.8, h: 3.1, fill: { color: on ? HEX.black : HEX.paper }, line: { color: on ? HEX.black : HEX.paper }, objectName: "Funnel step " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, 2.25, 0.72, on ? HEX.red : HEX.black, f[1]);
    txt(s, "0" + (i + 1), { x: x + 1.8, y: 2.3, w: 0.7, h: 0.6, fontFace: MONO, fontSize: 22, bold: true, color: HEX.red, align: "right" });
    txt(s, f[1], { x: x + 0.3, y: 3.2, w: 2.25, h: 0.45, fontSize: 20, bold: true, color: on ? HEX.white : HEX.black });
    txt(s, f[2], { x: x + 0.3, y: 3.72, w: 2.25, h: 1.25, fontSize: 14, color: on ? HEX.mutedDk : HEX.muted });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.35, w: W - 2 * M, h: 1.1, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Funnel takeaway" });
  txt(s, [{ text: "QUICK WIN  ", options: { bold: true, fontFace: MONO } }, { text: "Google Maps-এ ছবি আর দুইটা নম্বরসহ ভেরিফায়েড লিস্টিং দিলে ওয়েবসাইট চালুর আগেই প্রথম সপ্তাহে কল আসা শুরু হতে পারে।" }], { x: M + 0.3, y: 5.35, w: W - 2 * M - 0.6, h: 1.1, fontSize: 16, color: HEX.white, valign: "middle" });
  s.addNotes("ওয়েবসাইট মূল জায়গা, কিন্তু কাস্টমার প্রথমে আসবে Google Maps আর ফেসবুক থেকে। তিন নম্বর ধাপে গিয়ে স্টোর আসল কাজটা করে।");

  // ---------- 10. Roadmap ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "09", "ROADMAP", false);
  s.addText("তিন ধাপে ১২ সপ্তাহে পুরোটা চালু", { placeholder: "title" });
  s.addShape(pres.shapes.LINE, { x: M + 0.3, y: 2.6, w: W - 2 * M - 0.6, h: 0, line: { color: HEX.line, width: 3 }, objectName: "Timeline line" });
  [
    ["WEEKS 1–4", "স্টোর চালু", ["প্রোডাক্টের ছবি আর লিস্ট", "নিজের ডোমেইন আর হোস্টিং", "ক্যাশ অন ডেলিভারি ও পিকআপ", "Google Business Profile"]],
    ["WEEKS 5–8", "পেমেন্ট আর সার্ভিস", ["বিকাশ, নগদ, কার্ড গেটওয়ে", "কুরিয়ার কানেক্ট", "অনলাইন রিপেয়ার টিকিট, SMS", "ড্যাশবোর্ড চালানো শেখানো"]],
    ["WEEKS 9–12", "বিক্রি বাড়ানো", ["ফেসবুক-ইনস্টাগ্রাম শপ", "লোকাল সার্চের SEO", "পয়েন্ট আর রিভিউ", "মাসিক সেলস রিপোর্ট"]],
  ].forEach((p, i) => {
    const x = M + i * 4.1;
    txt(s, p[0], { x, y: 1.95, w: 3.8, h: 0.35, fontFace: MONO, fontSize: 13, bold: true, color: HEX.redD });
    s.addShape(pres.shapes.OVAL, { x: x + 0.1, y: 2.37, w: 0.46, h: 0.46, fill: { color: i === 0 ? HEX.red : HEX.black }, line: { color: HEX.white, width: 3 }, objectName: "Milestone " + (i + 1) });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 3.1, w: 3.8, h: 2.55, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Phase card " + (i + 1) });
    txt(s, p[1], { x: x + 0.3, y: 3.32, w: 3.3, h: 0.45, fontSize: 20, bold: true });
    txt(s, p[2].map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < p[2].length - 1 } })), { x: x + 0.3, y: 3.9, w: 3.3, h: 1.65, fontSize: 15, color: HEX.black, paraSpaceAfter: 6 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.9, w: W - 2 * M, h: 0.75, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Roadmap takeaway" });
  txt(s, [{ text: "SELLING FROM WEEK 4  ", options: { bold: true, fontFace: MONO, color: HEX.red } }, { text: "শুরুতেই ক্যাশ অন ডেলিভারি আর দোকান থেকে পিকআপ চালু, গেটওয়ের অনুমোদনের জন্য বসে থাকতে হবে না।", options: { color: HEX.white } }], { x: M + 0.3, y: 5.9, w: W - 2 * M - 0.6, h: 0.75, fontSize: 15, valign: "middle" });
  s.addNotes("প্রথম ধাপেই ক্যাশ অন ডেলিভারি আর পিকআপ দিয়ে বিক্রি শুরু। পেমেন্ট গেটওয়ের অনুমোদনে কয়েক সপ্তাহ লাগতে পারে, তার জন্য বসে থাকতে হবে না।");

  // ---------- 11. Packages (20% off) ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Plan" });
  kicker(s, "10", "PRICING", true);
  s.addText("প্যাকেজ: মাবিন কম্পিউটারের জন্য ২০% ছাড়", { placeholder: "title" });
  s.addShape(pres.shapes.RECTANGLE, { x: 9.9, y: 0.4, w: 2.83, h: 0.38, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Offer deadline" });
  txt(s, "অফার ৩১ ডিসেম্বর ২০২৬ পর্যন্ত", { x: 9.9, y: 0.4, w: 2.83, h: 0.38, fontFace: LBL, fontSize: 13, bold: true, color: HEX.white, align: "center", valign: "middle" });
  const bdt = n => "৳" + n.toLocaleString("en-IN");
  const off = n => Math.round(n * 0.8);
  [
    ["Starter", 45000, 3000, ["৩০০ প্রোডাক্ট পর্যন্ত লিস্ট", "ক্যাশ অন ডেলিভারি ও পিকআপ", "WhatsApp-এ অর্ডার", "Google প্রোফাইল সেটআপ"], "BEST TO START SMALL"],
    ["Growth", 85000, 5000, ["Starter-এর সব কিছু", "বিকাশ, নগদ, কার্ড পেমেন্ট", "পিসি বিল্ডার, সার্ভিস টিকিট", "ড্যাশবোর্ড আর SMS"], "RECOMMENDED FOR MABIN"],
    ["Pro", 150000, 8000, ["Growth-এর সব কিছু", "Android + iOS মোবাইল অ্যাপ", "কুরিয়ার আর স্টক সিঙ্ক", "৩ মাস ফেসবুক শপ ও SEO", "পয়েন্ট সিস্টেম আর রিপোর্ট"], "FULL PACKAGE + MOBILE APP"],
  ].forEach(([name, one, mon, feats, foot], i) => {
    const x = M + i * 4.1, y = 1.95, hl = i === 1;
    const fg = hl ? HEX.black : HEX.white, mt = hl ? HEX.muted : HEX.mutedDk;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 3.8, h: 4.45, fill: { color: hl ? HEX.white : HEX.char }, line: { color: hl ? HEX.white : HEX.char2 }, objectName: "Package " + name });
    txt(s, name, { x: x + 0.3, y: y + 0.25, w: 2, h: 0.45, fontSize: 22, bold: true, color: fg });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 2.55, y: y + 0.28, w: 0.95, h: 0.34, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Discount tag" });
    txt(s, "20% OFF", { x: x + 2.55, y: y + 0.28, w: 0.95, h: 0.34, fontFace: MONO, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
    txt(s, bdt(one), { x: x + 0.3, y: y + 0.85, w: 3.3, h: 0.32, fontSize: 14, color: mt, strike: "sngStrike" });
    txt(s, bdt(off(one)), { x: x + 0.3, y: y + 1.15, w: 3.3, h: 0.6, fontSize: 30, bold: true, color: HEX.red });
    txt(s, [{ text: "এককালীন + " }, { text: bdt(mon), options: { strike: "sngStrike" } }, { text: " " + bdt(off(mon)) + "/মাস", options: { bold: true, color: fg } }], { x: x + 0.3, y: y + 1.8, w: 3.3, h: 0.32, fontSize: 12, color: mt });
    s.addShape(pres.shapes.LINE, { x: x + 0.3, y: y + 2.3, w: 3.2, h: 0, line: { color: hl ? HEX.line : HEX.char2, width: 1 }, objectName: "Divider" });
    txt(s, feats.map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < feats.length - 1 } })), { x: x + 0.3, y: y + 2.45, w: 3.3, h: 1.45, fontSize: 13, color: fg, paraSpaceAfter: 3 });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: y + 3.95, w: 3.2, h: 0.32, fill: { color: hl ? HEX.black : HEX.char2 }, line: { color: hl ? HEX.black : HEX.char2 }, objectName: "Package label" });
    txt(s, foot, { x: x + 0.3, y: y + 3.95, w: 3.2, h: 0.32, fontFace: MONO, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
  });
  txt(s, [
    { text: "EASY PAYMENT  ", options: { fontFace: MONO, bold: true, color: HEX.red } },
    { text: "৫০% অ্যাডভান্স, বাকি ৫০% চালুর দিন", options: { bold: true, color: HEX.white } },
    { text: "   ·   মাসিক খরচে হোস্টিং, আপডেট আর সাপোর্ট ধরা আছে। ২০% ছাড় দুটোতেই।", options: { color: HEX.mutedDk } },
  ], { x: M, y: 6.5, w: W - 2 * M - 0.8, h: 0.34, fontSize: 12, valign: "middle" });
  s.addNotes("২০% ছাড়টা ৩১ ডিসেম্বর ২০২৬ পর্যন্ত। সব দাম আগের লিস্ট থেকে ২০% কম: Starter ৳36,000 + ৳2,400/মাস, Growth ৳68,000 + ৳4,000/মাস, Pro ৳1,20,000 + ৳6,400/মাস। Growth দিয়ে শুরু করবেন, কারণ ডেমোতে উনারা এটাই দেখলেন। বাজেট কম হলে Starter। পেমেন্ট দুই ভাগে: ৫০% অ্যাডভান্স দিয়ে কাজ শুরু, বাকি ৫০% স্টোর চালুর দিন। Pro-তে দোকানের নিজের নামে Android আর iOS অ্যাপও থাকছে, পুরনো কাস্টমাররা বারবার কিনবে।");

  // ---------- Value / payback ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "11", "VALUE", false);
  s.addText("খরচটা স্টোর নিজেই তুলে দেবে", { placeholder: "title" });
  [
    ["1টা ল্যাপটপ", "মাসে একটা বাড়তি বিক্রিতেই ৳4,000 মাসিক খরচ উঠে যায়"],
    ["3টা ল্যাপটপ", "মাসে তিনটা বাড়তি বিক্রিতে ৯ মাসেই Growth-এর খরচ উঠে আসে"],
    ["24/7", "দোকান বন্ধ থাকলেও অর্ডার আসতে থাকবে"],
  ].forEach((t, i) => {
    const x = M + i * 4.1, on = i === 1;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.95, w: 3.8, h: 1.95, fill: { color: on ? HEX.red : HEX.paper }, line: { color: on ? HEX.red : HEX.paper }, objectName: "Value tile " + (i + 1) });
    txt(s, t[0], { x: x + 0.3, y: 2.15, w: 3.3, h: 0.7, fontSize: 34, bold: true, color: on ? HEX.white : HEX.red });
    txt(s, t[1], { x: x + 0.3, y: 2.9, w: 3.3, h: 0.85, fontSize: 15, color: on ? HEX.white : HEX.black });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 4.2, w: W - 2 * M, h: 1.75, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "Payback example" });
  txt(s, "THE MATHS, AS AN EXAMPLE", { x: M + 0.4, y: 4.4, w: 6, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.red });
  [
    ["3টা ল্যাপটপ × ৳4,000 লাভ", "= মাসে ৳12,000"],
    ["− ৳4,000 মাসিক খরচ", "= মাসে ৳8,000 বাড়তি"],
    ["৳68,000 ÷ ৳8,000", "≈ ৯ মাসে খরচ উঠে আসে"],
  ].forEach((c, i) => {
    const x = M + 0.4 + i * 3.95;
    txt(s, c[0], { x, y: 4.85, w: 3.7, h: 0.4, fontSize: 15, color: HEX.mutedDk });
    txt(s, c[1], { x, y: 5.25, w: 3.7, h: 0.5, fontSize: 20, bold: true, color: HEX.white });
  });
  txt(s, "ল্যাপটপপ্রতি ৳4,000 লাভ ধরে উদাহরণ দেওয়া। আপনার আসল মার্জিন দিয়ে একসাথে হিসাবটা করে নেব।", { x: M, y: 6.2, w: W - 2 * M - 0.8, h: 0.3, fontSize: 11, color: HEX.muted });
  s.addNotes("মালিকের কাছে সবচেয়ে জরুরি স্লাইড এটা। সহজ করে বলবেন: মাসে একটা বাড়তি ল্যাপটপেই মাসিক খরচ উঠে যায়, তিনটা হলে ৯ মাসের মধ্যে Growth-এর পুরো টাকা ফেরত। ল্যাপটপপ্রতি ৳4,000 লাভটা অনুমান, উনার আসল মার্জিন জিজ্ঞেস করে হিসাবটা সামনে বসে করে দেখান।");

  // ---------- 12. Monthly marketing ----------
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Plan" });
  kicker(s, "12", "MARKETING", false);
  s.addText("মাসিক মার্কেটিং: কাস্টমার যেন বারবার আসে", { placeholder: "title" });
  [
    ["Lite", 6000, ["ফেসবুক আর ইনস্টাগ্রামে নিয়মিত পোস্ট", "দোকানের ব্র্যান্ডে প্রোডাক্ট আর অফারের ডিজাইন", "লোকাল SEO: Google Maps-এ দোকান উপরে আনা"], "START WITH THE BASICS"],
    ["Premium", 12000, ["ফেসবুক আর ইনস্টাগ্রামে নিয়মিত পোস্ট", "Reels আর শর্ট ভিডিও", "On-page SEO: সাইটটা গুগলে উপরে আনা", "Off-page SEO: অন্য সাইট থেকে লিংক আর লিস্টিং"], "MORE REACH, MORE SALES"],
  ].forEach(([name, price, feats, foot], i) => {
    const x = M + i * 6.17, y = 1.95, w = 5.96, h = 4.35, dk = i === 1;
    const fg = dk ? HEX.white : HEX.black, mt = dk ? HEX.mutedDk : HEX.muted;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: dk ? HEX.black : HEX.paper }, line: { color: dk ? HEX.black : HEX.paper }, objectName: "Marketing " + name });
    txt(s, name, { x: x + 0.4, y: y + 0.3, w: 3, h: 0.45, fontSize: 22, bold: true, color: fg });
    txt(s, [{ text: bdt(price), options: { bold: true, color: HEX.red } }, { text: " /মাস", options: { fontSize: 14, color: mt } }], { x: x + 0.4, y: y + 0.8, w: 5, h: 0.6, fontSize: 30, valign: "bottom" });
    s.addShape(pres.shapes.LINE, { x: x + 0.4, y: y + 1.6, w: w - 0.8, h: 0, line: { color: dk ? HEX.char2 : HEX.line, width: 1 }, objectName: "Divider" });
    feats.forEach((f, j) => {
      const fy = y + 1.82 + j * 0.47;
      circleIcon(s, IC.check, x + 0.4, fy, 0.3, dk ? HEX.red : HEX.black, name + " item " + (j + 1));
      txt(s, f, { x: x + 0.85, y: fy - 0.04, w: w - 1.25, h: 0.38, fontSize: 14, color: fg, valign: "middle" });
    });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.4, y: y + h - 0.6, w: w - 0.8, h: 0.34, fill: { color: dk ? HEX.red : HEX.black }, line: { color: dk ? HEX.red : HEX.black }, objectName: "Marketing label" });
    txt(s, foot, { x: x + 0.4, y: y + h - 0.6, w: w - 0.8, h: 0.34, fontFace: MONO, fontSize: 10, bold: true, color: HEX.white, align: "center", valign: "middle" });
  });
  txt(s, "যেকোনো ওয়েবসাইট প্যাকেজের সাথে নেওয়া যাবে, বিল মাসে মাসে।", { x: M, y: 6.48, w: W - 2 * M - 0.8, h: 0.3, fontSize: 11, color: HEX.muted });
  s.addNotes("ওয়েবসাইট চালুর পর বিক্রি চালু রাখতে মাসিক মার্কেটিং। Lite মাসে ৳6,000: নিয়মিত পোস্ট আর লোকাল SEO। Premium মাসে ৳12,000: সাথে Reels, On-page আর Off-page SEO। Lite দিয়ে শুরু করে অর্ডার বাড়লে Premium-এ যেতে বলবেন।");

  // ---------- 12. About me ----------
  pres.addSection({ title: "Close" });
  s = pres.addSlide({ masterName: "LIGHT", sectionTitle: "Close" });
  kicker(s, "13", "ABOUT ME", false);
  s.addText("কে বানাবে আপনার স্টোর", { placeholder: "title" });
  // left: identity card
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 1.95, w: 4.6, h: 4.7, fill: { color: HEX.black }, line: { color: HEX.black }, objectName: "About card" });
  devLogo(s, M + 0.4, 2.3, 0.6, true);
  txt(s, ME.name, { x: M + 0.4, y: 3.12, w: 3.9, h: 0.5, fontSize: 23, bold: true, color: HEX.white });
  txt(s, "PRINCIPAL SOFTWARE ENGINEER", { x: M + 0.4, y: 3.62, w: 3.9, h: 0.3, fontFace: MONO, fontSize: 11, bold: true, color: HEX.red });
  txt(s, "ফুল-স্ট্যাক ডেভেলপার। দেশের পাশাপাশি UK, অস্ট্রেলিয়া আর ইউরোপের ক্লায়েন্টদের জন্য অনলাইন শপ, CRM, বুকিং সাইট আর মোবাইল অ্যাপ বানাই। এই ডেমো, লোগো আর প্রপোজাল সব নিজের হাতে করা।", { x: M + 0.4, y: 4.0, w: 3.9, h: 1.1, fontSize: 12, color: HEX.mutedDk });
  txt(s, [
    { text: ME.web, options: { hyperlink: { url: "https://" + ME.web }, color: HEX.red, bold: true, breakLine: true } },
    { text: ME.email, options: { hyperlink: { url: "mailto:" + ME.email }, color: HEX.white, bold: true, breakLine: true } },
    { text: "WhatsApp " + ME.phone, options: { hyperlink: { url: ME.wa }, color: HEX.white, bold: true, breakLine: true } },
    { text: ME.addr1 + ", " + ME.addr2, options: { color: HEX.mutedDk } },
  ], { x: M + 0.4, y: 5.15, w: 3.9, h: 1.35, fontSize: 12, valign: "top", paraSpaceAfter: 3 });
  // right: what I do
  txt(s, "WHAT I DO FOR MABIN", { x: 5.7, y: 1.95, w: 6, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.redD });
  [
    [IC.code, "অনলাইন স্টোর বানানো", "লিস্ট, কার্ট, চেকআউট, পিসি বিল্ডার, সার্ভিস বুকিং"],
    [IC.paint, "ডিজাইন আর ব্র্যান্ডিং", "লোগো, প্রোডাক্টের ছবি, দোকানের সাথে মিলিয়ে পরিষ্কার ডিজাইন"],
    [IC.plug, "পেমেন্ট আর ডেলিভারি সেটআপ", "বিকাশ, নগদ, কার্ড, কুরিয়ার বুকিং, SMS"],
    [IC.headset, "চালু করা আর পাশে থাকা", "Google লিস্টিং, ফেসবুক শপ, ট্রেনিং, চালুর পরেও সাপোর্ট"],
  ].forEach((r, i) => {
    const y = 2.4 + i * 0.88;
    circleIcon(s, r[0], 5.7, y, 0.62, i === 0 ? HEX.red : HEX.black, r[1]);
    txt(s, r[1], { x: 6.5, y: y - 0.02, w: 6.2, h: 0.38, fontSize: 18, bold: true });
    txt(s, r[2], { x: 6.5, y: y + 0.36, w: 6.2, h: 0.4, fontSize: 14, color: HEX.muted });
  });
  // proof row
  [
    ["45+", "প্রজেক্ট ডেলিভার করেছি"],
    ["Full-stack", "Laravel, Next.js, Flutter, AWS"],
    ["Fixed price", "কোডের মালিক আপনি"],
  ].forEach((st, i) => {
    const x = 5.7 + i * 2.37;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 5.95, w: 2.24, h: 0.7, fill: { color: HEX.paper }, line: { color: HEX.paper }, objectName: "Proof " + (i + 1) });
    txt(s, st[0], { x: x + 0.15, y: 5.99, w: 2.0, h: 0.32, fontSize: 15, bold: true, color: i === 0 ? HEX.red : HEX.black });
    txt(s, st[1], { x: x + 0.15, y: 6.3, w: 2.05, h: 0.28, fontSize: 10, color: HEX.muted });
  });
  s.addNotes("নিজের পরিচয় ছোট করে দিন: কে আপনি, আজ যা দেখলেন সব আপনার বানানো, আর কীভাবে যোগাযোগ করবেন। চাইলে কত বছর কাজ করছেন বা আগের কোনো প্রজেক্টের কথা বলতে পারেন।");

  // ---------- 13. Next steps + contact ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Close" });
  kicker(s, "14", "NEXT STEPS", true);
  s.addText("চলুন, মাবিনকে অনলাইনে নিয়ে আসি", { placeholder: "title" });
  [
    ["একসাথে ডেমোটা দেখি", "দোকানে বসে ৩০ মিনিট, আপনার ফোনেই"],
    ["প্রোডাক্ট আর দামের লিস্ট দিন", "Excel শিট বা দামের লিস্টের ছবি হলেই চলবে"],
    ["প্যাকেজ ঠিক করে কাজ শুরু", "৫০% দিয়ে কাজ শুরু, ৪ সপ্তাহে স্টোর চালু"],
  ].forEach((st, i) => {
    const y = 2.05 + i * 1.15;
    s.addShape(pres.shapes.RECTANGLE, { x: M, y, w: 0.85, h: 0.85, fill: { color: i === 0 ? HEX.red : HEX.char2 }, line: { color: i === 0 ? HEX.red : HEX.char2 }, objectName: "Step " + (i + 1) + " block" });
    txt(s, "0" + (i + 1), { x: M, y, w: 0.85, h: 0.85, fontFace: MONO, fontSize: 24, bold: true, color: HEX.white, align: "center", valign: "middle" });
    txt(s, st[0], { x: M + 1.15, y: y + 0.02, w: 5.6, h: 0.42, fontSize: 21, bold: true, color: HEX.white });
    txt(s, st[1], { x: M + 1.15, y: y + 0.46, w: 5.6, h: 0.38, fontSize: 15, color: HEX.mutedDk });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: M, y: 5.55, w: 6.55, h: 1.1, fill: { color: HEX.char }, line: { color: HEX.char2 }, objectName: "Reassurance" });
  circleIcon(s, IC.check, M + 0.3, 5.82, 0.56, HEX.red, "No technical work");
  txt(s, "আপনাকে টেকনিক্যাল কিছু শিখতে হবে না। সেটআপ, ট্রেনিং আর চালুর পরের সাপোর্ট সব আমার দায়িত্ব।", { x: M + 1.1, y: 5.55, w: 5.25, h: 1.1, fontSize: 15, color: HEX.white, valign: "middle" });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.55, y: 1.95, w: 5.18, h: 4.7, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "Contact card" });
  txt(s, "CONTACT", { x: 7.95, y: 2.25, w: 3, h: 0.3, fontFace: MONO, fontSize: 12, bold: true, color: HEX.redD });
  devLogo(s, 7.95, 2.7, 0.55, false);
  txt(s, ME.name + " · সফটওয়্যার ইঞ্জিনিয়ার", { x: 7.95, y: 3.4, w: 4.4, h: 0.4, fontSize: 16, bold: true, color: HEX.black });
  contactRows(s, 7.95, 3.85, false, 0.5, 15);
  s.addShape(pres.shapes.RECTANGLE, { x: 7.95, y: 6.1, w: 4.38, h: 0.4, fill: { color: HEX.red }, line: { color: HEX.red }, objectName: "Demo link block closing" });
  txt(s, [{ text: "LIVE DEMO  ", options: { fontFace: MONO, bold: true } }, { text: DEMO_URL, options: { bold: true, hyperlink: { url: "https://" + DEMO_URL } } }], { x: 8.1, y: 6.1, w: 4.2, h: 0.4, fontSize: 12, color: HEX.white, valign: "middle" });
  s.addNotes("শেষে সাইন করাতে চাপ দেবেন না, শুধু ৩০ মিনিট সময় চান ডেমোটা একসাথে দেখার জন্য। ডেমো লিংক আর আপনার নম্বর রেখে আসবেন।");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch(e => { console.error(e); process.exit(1); });
