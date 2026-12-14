const path = require("path");
const SP = "/private/tmp/claude-501/s/071205989717/scratchpad";
const pptxgen = require(SP + "/node_modules/pptxgenjs");
const React = require(SP + "/node_modules/react");
const RDS = require(SP + "/node_modules/react-dom/server");
const sharp = require(SP + "/node_modules/sharp");
const fa = require(SP + "/node_modules/react-icons/fa");
const { applyTheme } = require("/Users/riazul/.claude/skills/synced/158de660-849c-4629-ae00-3c8f86fd3ee2_187a110b-0ff5-490b-8d18-8561fe03bd61/pptx/scripts/apply_theme.js");

const OUT = "/Users/riazul/Desktop/Mabin Computer/deck/Mabin-Computer-Digital-Store-Proposal.pptx";
const DEMO_URL = "devriazul.github.io/mabin-computer";

const HEX = { ink: "0B1220", ink2: "16213A", sky: "1E9BD7", skyD: "137BB0", ice: "EAF6FC", white: "FFFFFF", grey: "5B6678", line: "DCE4EE", amber: "E8A317", red: "E1251B" };
const THEME = {
  name: "Mabin Digital",
  headFontFace: "Arial",
  bodyFontFace: "Calibri",
  colors: { dk1: HEX.ink, lt1: HEX.white, dk2: HEX.ink2, lt2: "F3F7FB", accent1: HEX.sky, accent2: HEX.amber, accent3: HEX.skyD, accent4: "14A44D", accent5: HEX.red, accent6: "7C4DCC", hlink: HEX.sky, folHlink: HEX.skyD },
};

async function icon(Comp, color, size = 256) {
  const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
  pres.title = "Mabin Computer — Taking the shop online";
  pres.subject = "Proposal: e-commerce store and digital growth plan";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;
  const W = 13.333, H = 7.5, M = 0.6;

  // ---------- layouts ----------
  const footer = (dark) => ({ text: { text: "Mabin Computer · Digital store proposal · by Devriazul", options: { x: M, y: 7.0, w: 6, h: 0.3, fontSize: 10, color: dark ? "8E9AB0" : C.text2 , isTextBox: true } } });
  pres.defineSlideMaster({
    title: "TITLE_DARK", background: { color: HEX.ink },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: M, y: 2.2, w: 6.6, h: 2.0, fontSize: 44, bold: true, color: C.background1, valign: "top", align: "left" }, text: "" } },
              { placeholder: { options: { name: "body", type: "body", x: M, y: 4.3, w: 6.4, h: 1.2, fontSize: 18, color: "C9D6EA", valign: "top", align: "left" }, text: "" } }],
  });
  pres.defineSlideMaster({
    title: "CONTENT", background: { color: HEX.white },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: M, y: 0.4, w: W - 2 * M, h: 0.9, fontSize: 32, bold: true, color: C.text1, valign: "middle", align: "left" }, text: "" } }, footer(false)],
    slideNumber: { x: W - M - 0.6, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: HEX.grey, align: "right" },
  });
  pres.defineSlideMaster({
    title: "CONTENT_DARK", background: { color: HEX.ink },
    objects: [{ placeholder: { options: { name: "title", type: "title", x: M, y: 0.4, w: W - 2 * M, h: 0.9, fontSize: 32, bold: true, color: C.background1, valign: "middle", align: "left" }, text: "" } }, footer(true)],
    slideNumber: { x: W - M - 0.6, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: "8E9AB0", align: "right" },
  });

  const LOGO_MARK = "/Users/riazul/Desktop/Mabin Computer/assets/logo-mark-512.png";
  const DEV_LOGO = "/Users/riazul/Desktop/Mabin Computer/assets/devriazul.png";
  const shopImg = "/Users/riazul/Desktop/Mabin Computer/assets/storefront.jpg";
  const siteImg = SP + "/site-hero.png";
  const mobImg = SP + "/site-mobile-crop.png";
  await sharp(SP + "/site-mobile.png").extract({ left: 0, top: 0, width: 500, height: 1000 }).toFile(mobImg);

  const IC = {
    store: await icon(fa.FaStore, HEX.white), cart: await icon(fa.FaShoppingCart, HEX.white), mobile: await icon(fa.FaMobileAlt, HEX.white),
    cog: await icon(fa.FaTools, HEX.white), desktop: await icon(fa.FaDesktop, HEX.white), lang: await icon(fa.FaLanguage, HEX.white),
    wa: await icon(fa.FaWhatsapp, HEX.white), search: await icon(fa.FaSearch, HEX.white), chart: await icon(fa.FaChartLine, HEX.white),
    box: await icon(fa.FaBoxes, HEX.white), sms: await icon(fa.FaSms, HEX.white), users: await icon(fa.FaUsers, HEX.white),
    fb: await icon(fa.FaFacebookF, HEX.white), google: await icon(fa.FaGoogle, HEX.white), star: await icon(fa.FaStar, HEX.white),
    check: await icon(fa.FaCheck, HEX.white), times: await icon(fa.FaTimes, HEX.white), map: await icon(fa.FaMapMarkerAlt, HEX.white),
  };
  const circleIcon = (s, data, x, y, d, fill, name) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: name + " circle" });
    s.addImage({ data, x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5, objectName: name + " icon", altText: name });
  };
  const txt = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontSize: 15, color: C.text1, valign: "top" }, o));

  // ---------- 1. Title ----------
  pres.addSection({ title: "Opening" });
  let s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Opening" });
  s.addImage({ path: shopImg, x: 7.4, y: 0, w: 5.933, h: 7.5, sizing: { type: "cover", w: 5.933, h: 7.5 }, objectName: "Storefront photo", altText: "Mabin Computer shop front at night" });
  s.addImage({ path: LOGO_MARK, x: M, y: 0.6, w: 0.75, h: 0.75, objectName: "Mabin logo", altText: "Mabin Computer logo" });
  txt(s, "PROPOSAL FOR MABIN COMPUTER · SHARIATPUR SADAR", { x: M, y: 1.6, w: 6.6, h: 0.4, fontSize: 14, bold: true, color: HEX.sky, charSpacing: 3 });
  s.addText("Shariatpur's first computer shop online", { placeholder: "title" });
  s.addText("A complete e-commerce store and digital growth plan, with a working demo you can try today", { placeholder: "body" });
  txt(s, "Prepared by", { x: M, y: 6.62, w: 1.1, h: 0.36, fontSize: 12, color: "8E9AB0", valign: "middle" });
  s.addImage({ path: DEV_LOGO, x: M + 1.1, y: 6.62, w: 1.38, h: 0.36, objectName: "Devriazul logo", altText: "Devriazul" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 5.7, w: 4.9, h: 0.6, rectRadius: 0.1, fill: { color: HEX.sky }, line: { color: HEX.sky }, objectName: "Demo link pill" });
  txt(s, "Live demo: " + DEMO_URL, { x: M + 0.2, y: 5.7, w: 4.6, h: 0.6, fontSize: 15, bold: true, color: C.background1, valign: "middle", hyperlink: { url: "https://" + DEMO_URL } });
  s.addNotes("Open with the photo of their own shop: they already have a strong brand on the street. The pitch is to put that same brand online. End the opening by saying the demo is live and they can tap through it on their phone during the meeting.");

  // ---------- 2. What we see today ----------
  pres.addSection({ title: "Today" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Today" });
  s.addText("A strong brand on the street, invisible online", { placeholder: "title" });
  s.addImage({ path: shopImg, x: M, y: 1.55, w: 5.6, h: 4.2, sizing: { type: "cover", w: 5.6, h: 4.2 }, rounding: false, objectName: "Shop photo", altText: "Mabin Computer storefront" });
  txt(s, "Three illuminated signs, ROG branding and a full window display", { x: M, y: 5.9, w: 5.6, h: 0.6, fontSize: 12, italic: true, color: HEX.grey });
  const strengths = [
    ["Trusted brands in stock", "ASUS, ROG, TP-Link, Tenda, Epson and Canon on the shelves"],
    ["Own service centre", "Repairs and support, which online-only rivals can't match"],
    ["Two hotlines and email", "Customers already contact you by phone"],
  ];
  strengths.forEach((r, i) => {
    const y = 1.6 + i * 1.05;
    circleIcon(s, IC.check, 6.75, y, 0.55, "14A44D", "Strength " + (i + 1));
    txt(s, r[0], { x: 7.5, y: y - 0.02, w: 5.2, h: 0.35, fontSize: 17, bold: true });
    txt(s, r[1], { x: 7.5, y: y + 0.34, w: 5.2, h: 0.4, fontSize: 14, color: HEX.grey });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.75, y: 4.85, w: 5.95, h: 1.2, rectRadius: 0.12, fill: { color: "FDECEC" }, line: { color: "FDECEC" }, objectName: "Gap callout" });
  circleIcon(s, IC.times, 6.95, 5.17, 0.55, HEX.red, "Gap");
  txt(s, [{ text: "The gap: ", options: { bold: true, color: "A11111" } }, { text: "we found no website, online catalogue or online ordering for Mabin Computer in a web search", options: { color: HEX.ink } }], { x: 7.7, y: 4.95, w: 4.85, h: 1.0, fontSize: 15, valign: "middle" });
  s.addNotes("Strengths come from the storefront: brand signage, products visible in the window, the service centre sign and the contact details on the main sign. The gap: a web search for the shop's name returned nothing about it.");

  // ---------- 3. Market ----------
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Today" });
  s.addText("Customers in Bangladesh shop for tech online first", { placeholder: "title" });
  const stats = [
    ["US$6.0bn", "Bangladesh e-commerce revenue, 2025", "ECDB"],
    ["US$1.4bn", "of that from electronics, 2025", "ECDB"],
    ["5.7M", "monthly visits to Star Tech's website (Feb 2025)", "Dhaka Tribune, citing SEMrush"],
  ];
  stats.forEach((st, i) => {
    const x = M + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.6, w: 3.8, h: 3.0, rectRadius: 0.15, fill: { color: HEX.ice }, line: { color: HEX.ice }, objectName: "Stat card " + (i + 1) });
    txt(s, st[0], { x: x + 0.3, y: 1.9, w: 3.3, h: 1.1, fontSize: 44, bold: true, color: HEX.skyD });
    txt(s, st[1], { x: x + 0.3, y: 3.05, w: 3.3, h: 0.8, fontSize: 16 });
    txt(s, "Source: " + st[2], { x: x + 0.3, y: 4.0, w: 3.3, h: 0.4, fontSize: 11, color: HEX.grey });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 5.0, w: W - 2 * M, h: 1.4, rectRadius: 0.15, fill: { color: HEX.ink }, line: { color: HEX.ink }, objectName: "So-what banner" });
  circleIcon(s, IC.search, M + 0.3, 5.35, 0.7, HEX.sky, "Search");
  txt(s, [{ text: "What this means: ", options: { bold: true, color: HEX.sky } }, { text: "a buyer checks prices and stock on their phone before visiting a shop. If Mabin isn't in those results, the sale goes to a shop that is.", options: { color: HEX.white } }], { x: M + 1.3, y: 5.0, w: 10.5, h: 1.4, fontSize: 17, valign: "middle" });
  s.addNotes("Market sizes are ECDB estimates; other research firms give somewhat different totals, so present them as 'around'. The Star Tech number shows how much traffic one online computer retailer gets.");

  // ---------- 4. Competitors ----------
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Today" });
  s.addText("Chains win online; Mabin can win on trust", { placeholder: "title" });
  const hdr = (t) => ({ text: t, options: { bold: true, color: HEX.white, fill: { color: HEX.ink }, align: "center", valign: "middle" } });
  const cell = (t, o = {}) => ({ text: t, options: Object.assign({ align: "center", valign: "middle", color: HEX.ink }, o) });
  const Y = (t = "Yes") => cell(t, { color: "0F6E37", bold: true }), N = (t = "No") => cell(t, { color: "A11111", bold: true });
  const rows = [
    [hdr("Capability"), hdr("National online chains"), hdr("Mabin today"), hdr("Mabin with the new store")],
    [cell("Online catalogue with prices", { align: "left" }), Y(), N(), Y()],
    [cell("bKash / Nagad / cash on delivery", { align: "left" }), Y(), N("In shop only"), Y()],
    [cell("PC builder with compatibility check", { align: "left" }), Y(), N(), Y()],
    [cell("Same-day pickup from a local shop", { align: "left" }), cell("Limited branches"), Y(), Y("Yes + reserve online")],
    [cell("Personal service and own repair centre", { align: "left" }), cell("Queue-based"), Y(), Y("Yes + online tickets")],
    [cell("Bangla-first, WhatsApp support", { align: "left" }), cell("Partial"), Y("By phone"), Y()],
  ];
  s.addTable(rows, { x: M, y: 1.6, w: W - 2 * M, colW: [4.0, 2.7, 2.6, 2.833], rowH: 0.62, fontSize: 15, fontFace: "Calibri", border: { type: "solid", pt: 1, color: HEX.line }, fill: { color: HEX.white }, objectName: "Comparison table" });
  txt(s, "National chains include Star Tech, Ryans and Tech Land. Table compares typical capabilities, not a full audit.", { x: M, y: 6.1, w: W - 2 * M, h: 0.4, fontSize: 11, color: HEX.grey });
  s.addNotes("Key message: Mabin doesn't have to beat the chains on scale. It combines their online convenience with what it already has: a local shop, a service centre and personal relationships.");

  // ---------- 4b. First mover ----------
  s = pres.addSlide({ masterName: "CONTENT_DARK", sectionTitle: "Today" });
  s.addText("Be the first in Shariatpur to sell online", { placeholder: "title" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 1.6, w: 4.3, h: 4.85, rectRadius: 0.2, fill: { color: HEX.sky }, line: { color: HEX.sky }, objectName: "First mover card" });
  circleIcon(s, IC.map, M + 0.4, 1.95, 0.9, HEX.ink, "Location");
  txt(s, "#1", { x: M + 0.4, y: 3.0, w: 3.6, h: 1.3, fontSize: 80, bold: true, color: HEX.white });
  txt(s, "No computer shop in Shariatpur Sadar takes orders online today. The first one to do it owns the local searches.", { x: M + 0.4, y: 4.35, w: 3.6, h: 1.8, fontSize: 16, color: HEX.white });
  const fm = [
    [IC.search, "Own the local searches", "Rank first for 'laptop shop Shariatpur' and 'computer shop near me' on Google and Maps"],
    [IC.cart, "Beat Dhaka delivery times", "Shoppers ordering from Dhaka websites wait 2 to 3 days. Mabin delivers the same day in Sadar"],
    [IC.users, "Lock in the reviews early", "The first shop to collect Google reviews and Facebook followers is hard to catch"],
  ];
  fm.forEach((f, i) => {
    const y = 1.7 + i * 1.6;
    circleIcon(s, f[0], 5.45, y, 0.75, HEX.ink2, f[1]);
    txt(s, f[1], { x: 6.45, y: y + 0.02, w: 6.2, h: 0.42, fontSize: 20, bold: true, color: HEX.white });
    txt(s, f[2], { x: 6.45, y: y + 0.48, w: 6.2, h: 0.75, fontSize: 15, color: "C9D6EA" });
  });
  s.addNotes("This is the key local point: Mabin would be the first computer shop in Shariatpur Sadar with a full online store. Being first matters because local search results and reviews build up over time and favour whoever starts early. Delivery times from Dhaka sites are typical estimates; confirm with the owner's own experience.");

  // ---------- 5. Solution features ----------
  pres.addSection({ title: "Solution" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Solution" });
  s.addText("The Mabin online store: everything a buyer needs", { placeholder: "title" });
  const feats = [
    [IC.cart, "Full online catalogue", "Laptops, gaming, routers, printers and accessories with live prices and stock"],
    [IC.mobile, "Local payments", "bKash, Nagad, Rocket, cards and cash on delivery, plus EMI on selected cards"],
    [IC.desktop, "PC Builder", "Customers pick parts, the site checks compatibility, and you assemble in store"],
    [IC.cog, "Service booking", "Online repair tickets with status updates by SMS"],
    [IC.lang, "Bangla + English", "One tap to switch language, designed mobile-first"],
    [IC.wa, "WhatsApp and Facebook", "Chat before buying; share products straight to social"],
  ];
  feats.forEach((f, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = M + col * 4.1, y = 1.6 + row * 2.55;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.8, h: 2.25, rectRadius: 0.15, fill: { color: "F3F7FB" }, line: { color: HEX.line }, objectName: "Feature card " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, y + 0.3, 0.65, HEX.sky, f[1]);
    txt(s, f[1], { x: x + 0.3, y: y + 1.05, w: 3.3, h: 0.4, fontSize: 18, bold: true });
    txt(s, f[2], { x: x + 0.3, y: y + 1.45, w: 3.3, h: 0.75, fontSize: 14, color: HEX.grey });
  });
  s.addNotes("Each of these features is working in the demo, except the payment gateway, SMS and the real WhatsApp link, which need the shop's merchant accounts.");

  // ---------- 6. Demo ----------
  s = pres.addSlide({ masterName: "CONTENT_DARK", sectionTitle: "Solution" });
  s.addText("Try it now: the demo is live", { placeholder: "title" });
  s.addImage({ path: siteImg, x: M, y: 1.55, w: 8.2, h: 5.125, objectName: "Desktop screenshot", altText: "Screenshot of the demo store homepage on desktop" });
  s.addImage({ path: mobImg, x: 9.25, y: 1.55, w: 2.56, h: 5.125, objectName: "Mobile screenshot", altText: "Screenshot of the demo store on a phone" });
  txt(s, "Desktop", { x: M, y: 6.72, w: 3, h: 0.3, fontSize: 11, color: "8E9AB0" });
  txt(s, "Phone", { x: 9.25, y: 6.72, w: 2.5, h: 0.3, fontSize: 11, color: "8E9AB0" });
  txt(s, [{ text: DEMO_URL, options: { bold: true, color: HEX.sky, hyperlink: { url: "https://" + DEMO_URL } } }], { x: 7.0, y: 0.4, w: 5.73, h: 0.9, fontSize: 18, align: "right", valign: "middle" });
  s.addNotes("Hand them a phone with the demo open. Suggested walkthrough: search 'router', add the Archer C6 to the cart, switch to Bangla, build a PC with a mismatched CPU to show the compatibility warning, then book a service ticket. Everything runs on sample data; nothing is charged.");

  // ---------- 7. Admin ----------
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Solution" });
  s.addText("Behind the scenes: one dashboard to run the shop", { placeholder: "title" });
  const admin = [
    [IC.box, "Inventory and prices", "Update stock from the counter, so the website is always right"],
    [IC.cart, "Orders and delivery", "New-order alerts, courier booking (Pathao, Steadfast, RedX) and invoices"],
    [IC.sms, "Customer messages", "Automatic SMS for order confirmed, shipped and repair ready"],
    [IC.chart, "Daily sales reports", "Best sellers, low stock and online versus walk-in sales at a glance"],
  ];
  admin.forEach((a, i) => {
    const y = 1.6 + i * 1.25;
    circleIcon(s, a[0], M, y, 0.8, HEX.ink, a[1]);
    txt(s, a[1], { x: M + 1.05, y: y + 0.02, w: 5.3, h: 0.38, fontSize: 18, bold: true });
    txt(s, a[2], { x: M + 1.05, y: y + 0.42, w: 5.3, h: 0.45, fontSize: 14, color: HEX.grey });
  });
  // mock dashboard
  const dx = 7.2, dy = 1.6;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: dx, y: dy, w: 5.53, h: 4.8, rectRadius: 0.15, fill: { color: HEX.ink }, line: { color: HEX.ink }, objectName: "Dashboard mock frame" });
  txt(s, "Today at Mabin Computer", { x: dx + 0.3, y: dy + 0.25, w: 5, h: 0.4, fontSize: 15, bold: true, color: HEX.white });
  [["24", "online orders"], ["18", "items low on stock"], ["6", "repair tickets"]].forEach((k, i) => {
    const kx = dx + 0.3 + i * 1.7;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: kx, y: dy + 0.8, w: 1.5, h: 1.2, rectRadius: 0.1, fill: { color: HEX.ink2 }, line: { color: HEX.ink2 }, objectName: "KPI tile " + (i + 1) });
    txt(s, k[0], { x: kx + 0.12, y: dy + 0.9, w: 1.3, h: 0.55, fontSize: 24, bold: true, color: HEX.sky });
    txt(s, k[1], { x: kx + 0.12, y: dy + 1.5, w: 1.3, h: 0.35, fontSize: 11, color: "C9D6EA" });
  });
  s.addChart(pres.charts.BAR, [{ name: "Orders", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], values: [14, 18, 16, 21, 12, 29, 24] }], {
    x: dx + 0.2, y: dy + 2.15, w: 5.1, h: 2.45, barDir: "col", chartColors: [HEX.sky], showLegend: false, showTitle: true, title: "Online orders this week (sample)",
    titleColor: "C9D6EA", titleFontSize: 11, titleFontFace: "+mn-lt", catAxisLabelColor: "C9D6EA", valAxisLabelColor: "C9D6EA", catAxisLabelFontSize: 10, valAxisLabelFontSize: 10,
    catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", valGridLine: { color: "2A3550", size: 0.5 }, catGridLine: { style: "none" }, valAxisHidden: true,
    showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "C9D6EA", dataLabelFontSize: 10, dataLabelFontFace: "+mn-lt", objectName: "Sample orders chart",
  });
  txt(s, "Dashboard preview with sample numbers", { x: dx, y: 6.5, w: 5.5, h: 0.3, fontSize: 11, italic: true, color: HEX.grey });
  s.addNotes("This is a mock of the admin view. The numbers are samples to show layout, not projections.");

  // ---------- 8. Growth engine ----------
  pres.addSection({ title: "Plan" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Plan" });
  s.addText("How customers will find the store", { placeholder: "title" });
  const flow = [
    [IC.google, "Get found", "Google Business Profile, Maps and SEO for searches like 'laptop shop near me'"],
    [IC.fb, "Get noticed", "Facebook and Instagram shop, weekly deal posts and boosted offers"],
    [IC.cart, "Convert", "Fast mobile checkout, cash on delivery and WhatsApp chat"],
    [IC.star, "Bring them back", "Loyalty points, reviews and service reminders"],
  ];
  flow.forEach((f, i) => {
    const x = M + i * 3.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.9, w: 2.75, h: 3.2, rectRadius: 0.15, fill: { color: i === 2 ? HEX.sky : HEX.ice }, line: { color: i === 2 ? HEX.sky : HEX.ice }, objectName: "Funnel step " + (i + 1) });
    circleIcon(s, f[0], x + 0.3, 2.2, 0.75, i === 2 ? HEX.ink : HEX.sky, f[1]);
    txt(s, "0" + (i + 1), { x: x + 1.85, y: 2.25, w: 0.7, h: 0.6, fontSize: 24, bold: true, color: i === 2 ? HEX.white : HEX.skyD, align: "right" });
    txt(s, f[1], { x: x + 0.3, y: 3.2, w: 2.2, h: 0.45, fontSize: 20, bold: true, color: i === 2 ? HEX.white : HEX.ink });
    txt(s, f[2], { x: x + 0.3, y: 3.75, w: 2.2, h: 1.9, fontSize: 14, color: i === 2 ? HEX.white : HEX.grey });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 5.4, w: W - 2 * M, h: 1.1, rectRadius: 0.15, fill: { color: HEX.ink }, line: { color: HEX.ink }, objectName: "Funnel takeaway" });
  txt(s, [{ text: "Quick win: ", options: { bold: true, color: HEX.amber } }, { text: "a verified Google Maps listing with photos and both phone numbers can bring calls in the first week, before the store even launches.", options: { color: HEX.white } }], { x: M + 0.3, y: 5.4, w: W - 2 * M - 0.6, h: 1.1, fontSize: 16, valign: "middle" });
  s.addNotes("The website is the centre, but traffic comes from Google Maps and Facebook first. The third step is where the new store does its work.");

  // ---------- 9. Roadmap ----------
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Plan" });
  s.addText("Live in 12 weeks, in three steps", { placeholder: "title" });
  s.addShape(pres.shapes.LINE, { x: M + 0.3, y: 2.35, w: W - 2 * M - 0.6, h: 0, line: { color: HEX.line, width: 3 }, objectName: "Timeline line" });
  const phases = [
    ["Weeks 1–4", "Launch the store", ["Product photos and catalogue", "Domain, hosting and SSL", "Cash on delivery and pickup", "Google Business Profile"]],
    ["Weeks 5–8", "Payments and service", ["bKash, Nagad and card gateway", "Courier integration", "Online repair tickets and SMS", "Admin dashboard training"]],
    ["Weeks 9–12", "Grow", ["Facebook and Instagram shop", "SEO for local searches", "Loyalty points and reviews", "Monthly sales report"]],
  ];
  phases.forEach((p, i) => {
    const x = M + i * 4.1;
    s.addShape(pres.shapes.OVAL, { x: x + 0.15, y: 2.1, w: 0.5, h: 0.5, fill: { color: HEX.sky }, line: { color: HEX.white, width: 3 }, objectName: "Milestone " + (i + 1) });
    txt(s, p[0], { x, y: 1.5, w: 3.8, h: 0.4, fontSize: 14, bold: true, color: HEX.skyD });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.95, w: 3.8, h: 2.75, rectRadius: 0.15, fill: { color: "F3F7FB" }, line: { color: HEX.line }, objectName: "Phase card " + (i + 1) });
    txt(s, p[1], { x: x + 0.3, y: 3.2, w: 3.3, h: 0.45, fontSize: 20, bold: true });
    txt(s, p[2].map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < p[2].length - 1 } })), { x: x + 0.3, y: 3.8, w: 3.3, h: 2.4, fontSize: 15, color: HEX.ink, paraSpaceAfter: 8, margin: [0, 0, 0, 0] });
  });
  s.addNotes("Sales start in phase 1 with cash on delivery and pickup, so there's no waiting for the payment gateway approval, which can take a few weeks.");

  // ---------- 10. Packages ----------
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Plan" });
  s.addText("Choose a package that fits", { placeholder: "title" });
  const pk = [
    ["Starter", "BDT 45,000", "one-time + BDT 3,000/month", ["Online catalogue (up to 300 products)", "Cash on delivery and pickup", "WhatsApp ordering", "Google Business Profile setup"], false],
    ["Growth", "BDT 85,000", "one-time + BDT 5,000/month", ["Everything in Starter", "bKash, Nagad and card payments", "PC Builder and service tickets", "Admin dashboard and SMS alerts"], true],
    ["Pro", "BDT 1,50,000", "one-time + BDT 8,000/month", ["Everything in Growth", "Courier and stock sync", "Facebook shop and SEO for 3 months", "Loyalty points and reports"], false],
  ];
  pk.forEach((p, i) => {
    const x = M + i * 4.1, hl = p[4];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.55, w: 3.8, h: 4.6, rectRadius: 0.15, fill: { color: hl ? HEX.ink : "F3F7FB" }, line: { color: hl ? HEX.ink : HEX.line }, objectName: "Package " + p[0] });
    if (hl) {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 2.0, y: 1.8, w: 1.55, h: 0.38, rectRadius: 0.08, fill: { color: HEX.amber }, line: { color: HEX.amber }, objectName: "Recommended badge" });
      txt(s, "RECOMMENDED", { x: x + 2.0, y: 1.8, w: 1.55, h: 0.38, fontSize: 10, bold: true, color: HEX.ink, align: "center", valign: "middle" });
    }
    const fg = hl ? HEX.white : HEX.ink, mt = hl ? "C9D6EA" : HEX.grey;
    txt(s, p[0], { x: x + 0.3, y: 1.8, w: 2, h: 0.45, fontSize: 22, bold: true, color: fg });
    txt(s, p[1], { x: x + 0.3, y: 2.4, w: 3.3, h: 0.6, fontSize: 30, bold: true, color: hl ? HEX.sky : HEX.skyD });
    txt(s, p[2], { x: x + 0.3, y: 3.0, w: 3.3, h: 0.35, fontSize: 13, color: mt });
    txt(s, p[3].map((b, j) => ({ text: b, options: { bullet: true, breakLine: j < p[3].length - 1 } })), { x: x + 0.3, y: 3.6, w: 3.3, h: 2.7, fontSize: 14, color: fg, paraSpaceAfter: 8 });
  });
  txt(s, "Monthly fee covers hosting, security updates and support. Prices are indicative and can be tailored.", { x: M, y: 6.3, w: W - 2 * M, h: 0.3, fontSize: 11, color: HEX.grey });
  s.addNotes("Lead with Growth: it is the package that matches the demo they just saw. Starter is the fallback if budget is tight. Adjust the prices to your own rates before the meeting.");

  // ---------- 11. Next steps ----------
  pres.addSection({ title: "Close" });
  s = pres.addSlide({ masterName: "CONTENT_DARK", sectionTitle: "Close" });
  s.addText("Next steps", { placeholder: "title" });
  const steps = [
    ["Walk through the demo together", "30 minutes at the shop, on your own phone"],
    ["Share your product list and prices", "An Excel sheet or photos of price lists is enough to start"],
    ["Pick a package and start", "Store live with cash on delivery within 4 weeks"],
  ];
  steps.forEach((st, i) => {
    const y = 1.7 + i * 1.35;
    s.addShape(pres.shapes.OVAL, { x: M, y, w: 0.85, h: 0.85, fill: { color: HEX.sky }, line: { color: HEX.sky }, objectName: "Step " + (i + 1) + " circle" });
    txt(s, String(i + 1), { x: M, y, w: 0.85, h: 0.85, fontSize: 26, bold: true, color: HEX.white, align: "center", valign: "middle" });
    txt(s, st[0], { x: M + 1.15, y: y + 0.02, w: 6, h: 0.42, fontSize: 21, bold: true, color: HEX.white });
    txt(s, st[1], { x: M + 1.15, y: y + 0.45, w: 6, h: 0.38, fontSize: 15, color: "C9D6EA" });
  });
  s.addImage({ path: shopImg, x: 8.1, y: 1.6, w: 4.63, h: 3.47, sizing: { type: "cover", w: 4.63, h: 3.47 }, objectName: "Shop photo small", altText: "Mabin Computer storefront" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.1, y: 5.3, w: 4.63, h: 1.25, rectRadius: 0.12, fill: { color: HEX.white }, line: { color: HEX.white }, objectName: "Developer card" });
  txt(s, "Your developer", { x: 8.35, y: 5.45, w: 2.2, h: 0.3, fontSize: 12, color: HEX.grey });
  s.addImage({ path: DEV_LOGO, x: 8.35, y: 5.8, w: 1.91, h: 0.5, objectName: "Devriazul logo closing", altText: "Devriazul" });
  txt(s, [{ text: "github.com/devriazul", options: { hyperlink: { url: "https://github.com/devriazul" }, color: HEX.skyD, bold: true } }], { x: 10.4, y: 5.85, w: 2.25, h: 0.4, fontSize: 13, valign: "middle" });
  s.addNotes("Close by asking for the 30-minute walkthrough rather than a signature. Leave the demo link with them.");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch(e => { console.error(e); process.exit(1); });
