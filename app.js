// Mabin Computer — concept demo store. All products, prices and stock are sample data.
const CATS = [
  { id: "all", label: "All", icon: "grid" },
  { id: "laptop", label: "Laptops", icon: "laptop", bg: "#E8F3FB" },
  { id: "gaming", label: "ROG Gaming", icon: "gamepad", bg: "#FBE9E8" },
  { id: "network", label: "Routers & Network", icon: "wifi", bg: "#E6F6F4" },
  { id: "printer", label: "Printers & Ink", icon: "printer", bg: "#EFEAF8" },
  { id: "access", label: "Accessories", icon: "headphones", bg: "#FFF3E0" },
  { id: "storage", label: "Storage", icon: "drive", bg: "#EAF0FA" },
];

const PRODUCTS = [
  { id: 1, cat: "laptop", brand: "ASUS", name: "Vivobook 15 (i5, 16GB, 512GB SSD)", spec: '15.6" FHD · Win 11 · 2 yrs warranty', price: 72500, old: 76000, stock: 8, pop: 10 },
  { id: 2, cat: "laptop", brand: "ASUS", name: "Vivobook Go 14 (Ryzen 5)", spec: '14" FHD · 8GB · 512GB SSD', price: 54900, stock: 12, pop: 8, tag: "new" },
  { id: 3, cat: "laptop", brand: "ASUS", name: "Zenbook 14 OLED (Core Ultra 5)", spec: '14" 3K OLED · 16GB · 1TB', price: 128000, old: 134000, stock: 3, pop: 6 },
  { id: 4, cat: "gaming", brand: "ASUS ROG", name: "ROG Strix G16 (RTX 4060)", spec: "i7 · 16GB · 1TB · 165Hz", price: 189000, old: 197000, stock: 4, pop: 9, tag: "sale" },
  { id: 5, cat: "gaming", brand: "ASUS TUF", name: "TUF Gaming A15 (RTX 4050)", spec: "Ryzen 7 · 16GB · 512GB · 144Hz", price: 132500, stock: 6, pop: 9 },
  { id: 6, cat: "gaming", brand: "ASUS ROG", name: "ROG Xbox Ally handheld", spec: "Windows handheld gaming PC", price: 82000, stock: 2, pop: 7, tag: "new" },
  { id: 7, cat: "network", brand: "TP-Link", name: "Archer C6 AC1200 Router", spec: "Dual band · 4 antennas · MU-MIMO", price: 3450, old: 3800, stock: 40, pop: 10 },
  { id: 8, cat: "network", brand: "TP-Link", name: "Archer AX23 Wi-Fi 6 Router", spec: "AX1800 · OneMesh", price: 6200, stock: 22, pop: 8, tag: "new" },
  { id: 9, cat: "network", brand: "TP-Link", name: "Deco M4 Mesh (3-pack)", spec: "Whole-home Wi-Fi", price: 9800, stock: 9, pop: 6 },
  { id: 10, cat: "network", brand: "Tenda", name: "F3 300Mbps Router", spec: "3 antennas · easy setup", price: 1350, stock: 60, pop: 9 },
  { id: 11, cat: "printer", brand: "Epson", name: "EcoTank L3210 All-in-One", spec: "Print · Scan · Copy · Ink tank", price: 16800, old: 17500, stock: 15, pop: 10, tag: "sale" },
  { id: 12, cat: "printer", brand: "Canon", name: "imageCLASS LBP6030 Laser", spec: "Mono laser · 18 ppm", price: 14200, stock: 7, pop: 6 },
  { id: 13, cat: "printer", brand: "Epson", name: "Genuine 003 Ink Set (4 colours)", spec: "For L-series EcoTank", price: 2600, stock: 50, pop: 7 },
  { id: 14, cat: "access", brand: "Logitech", name: "H390 USB Headset", spec: "Noise-cancelling mic", price: 3200, stock: 18, pop: 7 },
  { id: 15, cat: "access", brand: "ASUS ROG", name: "ROG Strix Scope Keyboard", spec: "Mechanical · RGB", price: 9500, stock: 5, pop: 6 },
  { id: 16, cat: "access", brand: "Logitech", name: "M331 Silent Wireless Mouse", spec: "2.4GHz · silent clicks", price: 1650, stock: 35, pop: 8 },
  { id: 17, cat: "access", brand: "Generic", name: "Wall-mount Router Stand", spec: "Fits most routers", price: 350, stock: 80, pop: 5 },
  { id: 18, cat: "storage", brand: "Samsung", name: "980 1TB NVMe SSD", spec: "PCIe 3.0 · 3500MB/s", price: 9900, old: 10800, stock: 14, pop: 8 },
  { id: 19, cat: "storage", brand: "Transcend", name: "1TB Portable HDD", spec: "USB 3.0 · shock-resistant", price: 6400, stock: 20, pop: 7 },
  { id: 20, cat: "storage", brand: "SanDisk", name: "Ultra 64GB Pen Drive", spec: "USB 3.0", price: 650, stock: 120, pop: 9 },
];

const BUILD = {
  cpu: { label: "Processor", ico: "cpu", opts: [["Intel Core i5-12400F", 15500, "intel"], ["Intel Core i5-13400", 23500, "intel"], ["AMD Ryzen 5 5600", 14200, "amd"], ["AMD Ryzen 7 7700", 33000, "amd5"]] },
  mb: { label: "Motherboard", ico: "board", opts: [["ASUS PRIME B660M-K (Intel)", 13500, "intel"], ["ASUS TUF B550M-Plus (AM4)", 15800, "amd"], ["ASUS TUF B650M-Plus (AM5)", 22500, "amd5"]] },
  ram: { label: "Memory", ico: "memory", opts: [["16GB DDR4 3200", 4800], ["32GB DDR4 3200", 9200], ["32GB DDR5 6000", 13500]] },
  gpu: { label: "Graphics", ico: "monitor", opts: [["Integrated / none", 0], ["ASUS Dual RTX 4060 8GB", 41000], ["ASUS TUF RTX 4070 Super", 82000]] },
  ssd: { label: "Storage", ico: "drive", opts: [["512GB NVMe SSD", 4900], ["1TB NVMe SSD", 9900]] },
  psu: { label: "Power supply", ico: "zap", opts: [["550W 80+ Bronze", 5200], ["750W 80+ Gold", 10500]] },
};

const I18N = {
  bn: {
    heroPill: "শরীয়তপুর সদর · শরীয়তপুরের প্রথম অনলাইন কম্পিউটার শপ",
    heroTitle: "শরীয়তপুরের বিশ্বস্ত কম্পিউটার দোকান, এখন ২৪/৭ অনলাইনে",
    heroSub: "অফিসিয়াল ওয়ারেন্টিসহ আসল ল্যাপটপ, গেমিং, রাউটার ও প্রিন্টার। ঘরে বসে অর্ডার করুন, বিকাশ, নগদ বা ক্যাশ অন ডেলিভারিতে পেমেন্ট করুন, শরীয়তপুর সদরে একই দিনে ডেলিভারি।",
    shopNow: "এখনই কিনুন", buildPc: "পিসি বিল্ড করুন",
    t1: "অফিসিয়াল ওয়ারেন্টি", t2: "শরীয়তপুরে একই দিনে ডেলিভারি", t3: "ক্যাশ অন ডেলিভারি", t4: "নিজস্ব সার্ভিস সেন্টার",
    visit: "আমাদের দোকানে আসুন · একই দিনে পিকআপ",
  },
};
document.querySelectorAll("[data-ic]").forEach(el => (el.outerHTML = ic(el.dataset.ic, el.className)));
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(el => (EN[el.dataset.i18n] = el.textContent));

// Products with an official photo in assets/products/<id>.jpg; others fall back to a flat category icon.
const pic = p => `assets/products/${p.id}.jpg`;
const catIcon = p => (CATS.find(c => c.id === p.cat) || {}).icon || "box";
const thumbHtml = p => `<img src="${pic(p)}" alt="${p.brand} ${p.name}" loading="lazy" onload="this.parentNode.classList.add('has-img');this.parentNode.classList.remove('loading')" onerror="this.parentNode.classList.remove('loading');this.remove()"><span class="emo">${ic(p.id === 17 ? "box" : catIcon(p))}</span>`;
const tk = n => "৳" + n.toLocaleString("en-IN");
const $ = id => document.getElementById(id);
let cat = "all", query = "", lang = "en";
let cart = JSON.parse(localStorage.getItem("mabinCart") || "[]");

function renderCats() {
  $("catbar").innerHTML = CATS.map(c =>
    `<button type="button" class="${c.id === cat ? "active" : ""}" onclick="setCat('${c.id}')">${ic(c.icon)}${c.label}</button>`).join("");
}
function setCat(id) { cat = id; query = ""; $("q").value = ""; renderCats(); swap(render); scrollToShop(); }
function applySearch() { query = $("q").value.trim().toLowerCase(); cat = "all"; renderCats(); swap(render); scrollToShop(); }

function render() {
  let list = PRODUCTS.filter(p => (cat === "all" || p.cat === cat) &&
    (!query || (p.name + p.brand + p.spec).toLowerCase().includes(query)));
  const s = $("sort").value;
  list.sort((a, b) => s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : b.pop - a.pop);
  const c = CATS.find(x => x.id === cat);
  $("shopTitle").textContent = query ? `Results for “${query}” (${list.length})` : (cat === "all" ? "All products" : c.label);
  $("grid").innerHTML = list.length ? list.map((p, n) => {
    return `<article class="card" data-reveal style="--d:${n % 4}" tabindex="0" aria-label="${p.name}, quick view" onclick="openQV(${p.id})" onkeydown="if(event.key==='Enter')openQV(${p.id})">
      <div class="thumb loading">${badgeHtml(p)}${thumbHtml(p)}<span class="qv-hint">${ic("eye")}Quick view</span></div>
      <div class="card-body">
        <span class="brand">${p.brand}</span>
        <span class="name">${p.name}</span>
        <span class="spec">${p.spec}</span>
        <div class="price-row">
          <div class="prices"><span class="price">${tk(p.price)}</span>${p.old ? `<span class="old">${tk(p.old)}</span>` : ""}</div>
          <button class="add-ic" type="button" aria-label="Add ${p.name} to cart" onclick="event.stopPropagation();addToCart(${p.id}, this)">${ic("cart")}</button>
        </div>
        ${stockHtml(p)}
      </div></article>`;
  }).join("") : `<p class="muted empty-res">${ic("search")}No products match. Try “router” or “laptop”.</p>`;
  observeReveal();
}

function save() {
  localStorage.setItem("mabinCart", JSON.stringify(cart));
  const n = cart.reduce((s, i) => s + i.qty, 0);
  $("cartCount").textContent = n; $("mCartCount").textContent = n; $("mCartCount").hidden = !n;
}
const badgeHtml = p => p.tag === "sale" && p.old ? `<span class="badge">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : p.tag === "new" ? `<span class="badge new">New</span>` : "";
const stockHtml = p => `<span class="stock ${p.stock < 5 ? "low" : ""}"><i></i>${p.stock < 5 ? `Only ${p.stock} left` : "In stock"}</span>`;

// ---------- quick view ----------
let qvLast = null;
function openQV(id) {
  const p = PRODUCTS.find(x => x.id === id); qvLast = document.activeElement;
  $("qv").innerHTML = `
    <button class="qv-close" type="button" aria-label="Close" onclick="closeQV()">${ic("x")}</button>
    <div class="qv-img thumb loading">${badgeHtml(p)}${thumbHtml(p)}</div>
    <div class="qv-info">
      <span class="brand">${p.brand}</span>
      <h3 id="qvName">${p.name}</h3>
      <p class="spec">${p.spec}</p>
      ${stockHtml(p)}
      <div class="qv-price"><span class="price">${tk(p.price)}</span>${p.old ? `<span class="old">${tk(p.old)}</span><span class="save">Save ${tk(p.old - p.price)}</span>` : ""}</div>
      <ul class="qv-perks">
        <li>${ic("shield")}Official brand warranty</li>
        <li>${ic("truck")}Same-day delivery in Shariatpur Sadar</li>
        <li>${ic("card")}0% EMI on selected cards${p.price >= 20000 ? ` · from ${tk(Math.ceil(p.price / 12))}/month` : ""}</li>
        <li>${ic("store")}Free pickup from our shop</li>
      </ul>
      <div class="qv-actions">
        <button class="btn primary" type="button" onclick="addToCart(${p.id}, this)">${ic("cart")}Add to cart</button>
        <button class="btn soft" type="button" onclick="toast('Demo: this asks about the ${p.brand} product on WhatsApp','chat')">${ic("chat")}Ask on WhatsApp</button>
      </div>
    </div>`;
  $("qv").hidden = false; $("qvBg").classList.add("open"); document.body.classList.add("noscroll");
  requestAnimationFrame(() => $("qv").classList.add("open"));
  $("qv").querySelector(".qv-close").focus();
}
function closeQV() {
  $("qv").classList.remove("open"); $("qvBg").classList.remove("open"); document.body.classList.remove("noscroll");
  setTimeout(() => { $("qv").hidden = true; }, 250);
  if (qvLast) qvLast.focus({ preventScroll: true });
}
addEventListener("keydown", e => { if (e.key === "Escape" && !$("qv").hidden) closeQV(); });
function addToCart(id, btn) {
  const p = PRODUCTS.find(x => x.id === id);
  const line = cart.find(i => i.id === id);
  line ? line.qty++ : cart.push({ id, name: p.name, price: p.price, img: pic(p), icon: catIcon(p), qty: 1 });
  save(); flyToCart(btn); toast(`Added: ${p.name}`, "check");
}
function changeQty(n, d) {
  const line = cart[n]; if (!line) return;
  line.qty += d; if (line.qty <= 0) cart.splice(n, 1);
  save(); renderCart();
}
function renderCart() {
  $("cartItems").innerHTML = cart.length ? cart.map((i, n) => `<div class="ci"><span class="e">${i.img ? `<img src="${i.img}" alt="" onerror="this.outerHTML=ic('${i.icon || "box"}')">` : ic(i.icon || "box")}</span>
    <span class="n"><b>${i.name}</b>${tk(i.price)}</span>
    <span class="qty"><button type="button" onclick="changeQty(${n},-1)" aria-label="Decrease">${ic("minus")}</button>${i.qty}<button type="button" onclick="changeQty(${n},1)" aria-label="Increase">${ic("plus")}</button></span></div>`).join("")
    : `<div class="empty">${ic("cart", "empty-i")}Your cart is empty.<br>Add a laptop, router or printer to try checkout.</div>`;
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const ship = cart.length ? +$("ship").value : 0;
  $("subTotal").textContent = tk(sub); $("grandTotal").textContent = tk(sub + ship);
}
function openCart() { renderCart(); $("drawer").classList.add("open"); $("drawerBg").classList.add("open"); }
function closeCart() { $("drawer").classList.remove("open"); $("drawerBg").classList.remove("open"); }
function checkout() {
  if (!cart.length) return toast("Add something to the cart first", "alert");
  const pm = document.querySelector('input[name="pm"]:checked').value;
  const id = "MC-" + Math.floor(100000 + Math.random() * 900000);
  $("orderMsg").innerHTML = `Order <b>${id}</b> · ${$("grandTotal").textContent} · ${pm}`;
  cart = []; save(); closeCart(); $("modalBg").hidden = false;
}

function renderBuilder() {
  $("parts").innerHTML = Object.entries(BUILD).map(([k, v]) => `<div class="part"><span class="ico">${ic(v.ico)}</span>
    <label>${v.label}<select id="b_${k}" onchange="updateBuild()"><option value="">— Select ${v.label.toLowerCase()} —</option>
    ${v.opts.map((o, i) => `<option value="${i}">${o[0]} — ${tk(o[1])}</option>`).join("")}</select></label></div>`).join("");
  updateBuild();
}
function picked() {
  return Object.entries(BUILD).map(([k, v]) => { const i = $("b_" + k).value; return i === "" ? null : { k, label: v.label, o: v.opts[+i] }; }).filter(Boolean);
}
function updateBuild() {
  const p = picked();
  $("buildList").innerHTML = p.length ? p.map(x => `<li><span>${x.o[0]}</span><b>${tk(x.o[1])}</b></li>`).join("") : `<li class="muted">No parts selected yet</li>`;
  $("buildTotal").textContent = tk(p.reduce((s, x) => s + x.o[1], 0));
  const cpu = p.find(x => x.k === "cpu"), mb = p.find(x => x.k === "mb"), ram = p.find(x => x.k === "ram");
  const el = $("compat");
  if (!cpu || !mb) { el.className = "compat"; el.textContent = "Pick a CPU and motherboard to check compatibility"; return; }
  let ok = cpu.o[2] === mb.o[2], msg = ok ? "CPU and motherboard are compatible" : "This CPU does not fit this motherboard socket";
  if (ok && ram) {
    const ddr5 = ram.o[0].includes("DDR5");
    if (ddr5 !== (mb.o[2] === "amd5")) { ok = false; msg = `This board needs ${mb.o[2] === "amd5" ? "DDR5" : "DDR4"} memory`; }
  }
  el.className = "compat " + (ok ? "ok" : "bad"); el.innerHTML = ic(ok ? "check" : "alert") + `<span>${msg}</span>`;
}
function addBuild() {
  const p = picked();
  if (p.length < 4) return toast("Pick at least CPU, motherboard, memory and storage", "alert");
  if ($("compat").classList.contains("bad")) return toast("Fix the compatibility warning first", "alert");
  const total = p.reduce((s, x) => s + x.o[1], 0);
  cart.push({ id: "build-" + Date.now(), name: "Custom PC build (" + p.length + " parts, assembled)", price: total, icon: "monitor", qty: 1 });
  save(); openCart();
}

function bookService(e) {
  e.preventDefault();
  const id = "SV-" + Math.floor(1000 + Math.random() * 9000);
  const t = $("ticket"); t.hidden = false;
  t.innerHTML = `${ic("ticket")}<div>Ticket <b>${id}</b> created for <b>${$("svcDevice").value}</b> (${$("svcIssue").value}) on ${$("svcDate").value}.<br>Status: <b>Received → Diagnosing</b>. Live version sends SMS updates.</div>`;
}

let tt;
function toast(m, icon = "check") { const t = $("toast"); t.innerHTML = ic(icon) + `<span>${m}</span>`; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

function toggleLang() {
  lang = lang === "en" ? "bn" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = (lang === "bn" ? I18N.bn : EN)[el.dataset.i18n]));
  $("langBtn").textContent = lang === "en" ? "বাংলা" : "English";
}

$("svcDate").min = new Date().toISOString().slice(0, 10);
// ---------- motion: reveal on scroll, header, progress, fly-to-cart ----------
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
function observeReveal() {
  document.querySelectorAll("[data-reveal]:not(.in)").forEach(el => (io && !reduceMotion ? io.observe(el) : el.classList.add("in")));
}
function swap(fn) {
  if (document.startViewTransition && !reduceMotion) document.startViewTransition(fn); else fn();
}
const headerH = () => document.querySelector(".topbar").offsetHeight + 10;
function scrollToShop() {
  scrollTo({ top: $("shop").getBoundingClientRect().top + scrollY - headerH(), behavior: reduceMotion ? "auto" : "smooth" });
}
function flyToCart(btn) {
  const card = btn && btn.closest(".card, .qv"), img = card && card.querySelector(".thumb img");
  const cartBtn = $("cartBtn").offsetParent ? $("cartBtn") : document.querySelector(".mnav button"), target = cartBtn.getBoundingClientRect();
  const bump = () => { cartBtn.classList.remove("bump"); void cartBtn.offsetWidth; cartBtn.classList.add("bump"); };
  if (!img || reduceMotion || !img.complete || !img.naturalWidth) return bump();
  const r = img.getBoundingClientRect(), ghost = img.cloneNode();
  Object.assign(ghost.style, { position: "fixed", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", zIndex: 80, pointerEvents: "none", objectFit: "contain", borderRadius: "12px", background: "#fff", boxShadow: "0 12px 30px rgba(11,18,32,.25)", display: "block", mixBlendMode: "normal" });
  document.body.appendChild(ghost);
  const dx = target.left + target.width / 2 - (r.left + r.width / 2), dy = target.top + target.height / 2 - (r.top + r.height / 2);
  ghost.animate([
    { transform: "translate(0,0) scale(1)", opacity: 1 },
    { transform: `translate(${dx * 0.6}px,${dy * 0.6 - 80}px) scale(.55)`, opacity: 1, offset: 0.6 },
    { transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: 0.4 },
  ], { duration: 750, easing: "cubic-bezier(.5,0,.3,1)" }).onfinish = () => { ghost.remove(); bump(); };
}
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    document.body.classList.toggle("scrolled", y > 40);
    $("toTop").classList.toggle("show", y > 700);
    ticking = false;
  });
}
addEventListener("scroll", onScroll, { passive: true });
// subtle 3D tilt on the hero product stage (mouse only)
const stage = $("stage");
if (stage && matchMedia("(pointer: fine)").matches && !reduceMotion) {
  stage.addEventListener("pointermove", e => {
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    stage.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  stage.addEventListener("pointerleave", () => (stage.style.transform = ""));
}
// smooth in-page anchor scrolling that clears the sticky header
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const href = a.getAttribute("href"), el = href.length > 1 && document.querySelector(href);
  if (!el) return;
  e.preventDefault();
  scrollTo({ top: el.getBoundingClientRect().top + scrollY - headerH(), behavior: reduceMotion ? "auto" : "smooth" });
}));

renderCats(); render(); renderBuilder(); save(); observeReveal(); onScroll();
requestAnimationFrame(() => document.body.classList.add("loaded"));

