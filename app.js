// Mabin Computer — concept demo store. All products, prices and stock are sample data.
const CATS = [
  { id: "all", label: "All", emoji: "🛍️" },
  { id: "laptop", label: "Laptops", emoji: "💻", bg: "#E8F3FB" },
  { id: "gaming", label: "ROG Gaming", emoji: "🎮", bg: "#FBE9E8" },
  { id: "network", label: "Routers & Network", emoji: "📶", bg: "#E6F6F4" },
  { id: "printer", label: "Printers & Ink", emoji: "🖨️", bg: "#EFEAF8" },
  { id: "access", label: "Accessories", emoji: "🎧", bg: "#FFF3E0" },
  { id: "storage", label: "Storage", emoji: "💾", bg: "#EAF0FA" },
];

const PRODUCTS = [
  { id: 1, cat: "laptop", brand: "ASUS", name: "Vivobook 15 (i5, 16GB, 512GB SSD)", spec: '15.6" FHD · Win 11 · 2 yrs warranty', price: 72500, old: 76000, stock: 8, pop: 10, emoji: "💻" },
  { id: 2, cat: "laptop", brand: "ASUS", name: "Vivobook Go 14 (Ryzen 5)", spec: '14" FHD · 8GB · 512GB SSD', price: 54900, stock: 12, pop: 8, emoji: "💻", tag: "new" },
  { id: 3, cat: "laptop", brand: "ASUS", name: "Zenbook 14 OLED (Core Ultra 5)", spec: '14" 3K OLED · 16GB · 1TB', price: 128000, old: 134000, stock: 3, pop: 6, emoji: "💻" },
  { id: 4, cat: "gaming", brand: "ASUS ROG", name: "ROG Strix G16 (RTX 4060)", spec: "i7 · 16GB · 1TB · 165Hz", price: 189000, old: 197000, stock: 4, pop: 9, emoji: "🎮", tag: "sale" },
  { id: 5, cat: "gaming", brand: "ASUS TUF", name: "TUF Gaming A15 (RTX 4050)", spec: "Ryzen 7 · 16GB · 512GB · 144Hz", price: 132500, stock: 6, pop: 9, emoji: "🎮" },
  { id: 6, cat: "gaming", brand: "ASUS ROG", name: "ROG Xbox Ally handheld", spec: "Windows handheld gaming PC", price: 82000, stock: 2, pop: 7, emoji: "🕹️", tag: "new" },
  { id: 7, cat: "network", brand: "TP-Link", name: "Archer C6 AC1200 Router", spec: "Dual band · 4 antennas · MU-MIMO", price: 3450, old: 3800, stock: 40, pop: 10, emoji: "📶" },
  { id: 8, cat: "network", brand: "TP-Link", name: "Archer AX23 Wi-Fi 6 Router", spec: "AX1800 · OneMesh", price: 6200, stock: 22, pop: 8, emoji: "📶", tag: "new" },
  { id: 9, cat: "network", brand: "TP-Link", name: "Deco M4 Mesh (3-pack)", spec: "Whole-home Wi-Fi", price: 9800, stock: 9, pop: 6, emoji: "🏠" },
  { id: 10, cat: "network", brand: "Tenda", name: "F3 300Mbps Router", spec: "3 antennas · easy setup", price: 1350, stock: 60, pop: 9, emoji: "📡" },
  { id: 11, cat: "printer", brand: "Epson", name: "EcoTank L3210 All-in-One", spec: "Print · Scan · Copy · Ink tank", price: 16800, old: 17500, stock: 15, pop: 10, emoji: "🖨️", tag: "sale" },
  { id: 12, cat: "printer", brand: "Canon", name: "imageCLASS LBP6030 Laser", spec: "Mono laser · 18 ppm", price: 14200, stock: 7, pop: 6, emoji: "🖨️" },
  { id: 13, cat: "printer", brand: "Epson", name: "Genuine 003 Ink Set (4 colours)", spec: "For L-series EcoTank", price: 2600, stock: 50, pop: 7, emoji: "🎨" },
  { id: 14, cat: "access", brand: "Logitech", name: "H390 USB Headset", spec: "Noise-cancelling mic", price: 3200, stock: 18, pop: 7, emoji: "🎧" },
  { id: 15, cat: "access", brand: "ASUS ROG", name: "ROG Strix Scope Keyboard", spec: "Mechanical · RGB", price: 9500, stock: 5, pop: 6, emoji: "⌨️" },
  { id: 16, cat: "access", brand: "Logitech", name: "M331 Silent Wireless Mouse", spec: "2.4GHz · silent clicks", price: 1650, stock: 35, pop: 8, emoji: "🖱️" },
  { id: 17, cat: "access", brand: "Generic", name: "Wall-mount Router Stand", spec: "Fits most routers", price: 350, stock: 80, pop: 5, emoji: "🧩" },
  { id: 18, cat: "storage", brand: "Samsung", name: "980 1TB NVMe SSD", spec: "PCIe 3.0 · 3500MB/s", price: 9900, old: 10800, stock: 14, pop: 8, emoji: "💾" },
  { id: 19, cat: "storage", brand: "Transcend", name: "1TB Portable HDD", spec: "USB 3.0 · shock-resistant", price: 6400, stock: 20, pop: 7, emoji: "🗄️" },
  { id: 20, cat: "storage", brand: "SanDisk", name: "Ultra 64GB Pen Drive", spec: "USB 3.0", price: 650, stock: 120, pop: 9, emoji: "🔌" },
];

const BUILD = {
  cpu: { label: "Processor", ico: "🧠", opts: [["Intel Core i5-12400F", 15500, "intel"], ["Intel Core i5-13400", 23500, "intel"], ["AMD Ryzen 5 5600", 14200, "amd"], ["AMD Ryzen 7 7700", 33000, "amd5"]] },
  mb: { label: "Motherboard", ico: "🔲", opts: [["ASUS PRIME B660M-K (Intel)", 13500, "intel"], ["ASUS TUF B550M-Plus (AM4)", 15800, "amd"], ["ASUS TUF B650M-Plus (AM5)", 22500, "amd5"]] },
  ram: { label: "Memory", ico: "🟩", opts: [["16GB DDR4 3200", 4800], ["32GB DDR4 3200", 9200], ["32GB DDR5 6000", 13500]] },
  gpu: { label: "Graphics", ico: "🎮", opts: [["Integrated / none", 0], ["ASUS Dual RTX 4060 8GB", 41000], ["ASUS TUF RTX 4070 Super", 82000]] },
  ssd: { label: "Storage", ico: "💾", opts: [["512GB NVMe SSD", 4900], ["1TB NVMe SSD", 9900]] },
  psu: { label: "Power supply", ico: "⚡", opts: [["550W 80+ Bronze", 5200], ["750W 80+ Gold", 10500]] },
};

const I18N = {
  bn: {
    heroPill: "📍 শরীয়তপুর সদর · শরীয়তপুরের প্রথম অনলাইন কম্পিউটার শপ",
    heroTitle: "শরীয়তপুরের বিশ্বস্ত কম্পিউটার দোকান, এখন ২৪/৭ অনলাইনে",
    heroSub: "অফিসিয়াল ওয়ারেন্টিসহ আসল ল্যাপটপ, গেমিং, রাউটার ও প্রিন্টার। ঘরে বসে অর্ডার করুন, বিকাশ, নগদ বা ক্যাশ অন ডেলিভারিতে পেমেন্ট করুন, শরীয়তপুর সদরে একই দিনে ডেলিভারি।",
    shopNow: "এখনই কিনুন", buildPc: "পিসি বিল্ড করুন",
    t1: "অফিসিয়াল ওয়ারেন্টি", t2: "শরীয়তপুরে একই দিনে ডেলিভারি", t3: "ক্যাশ অন ডেলিভারি", t4: "নিজস্ব সার্ভিস সেন্টার",
    visit: "আমাদের দোকানে আসুন · একই দিনে পিকআপ",
  },
};
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(el => (EN[el.dataset.i18n] = el.textContent));

// Products with an official photo in assets/products/<id>.jpg; others fall back to the emoji.
const pic = p => `assets/products/${p.id}.jpg`;
const thumbHtml = p => `<img src="${pic(p)}" alt="${p.brand} ${p.name}" loading="lazy" onload="this.parentNode.classList.add('has-img')" onerror="this.remove()"><span class="emo">${p.emoji}</span>`;
const tk = n => "৳" + n.toLocaleString("en-IN");
const $ = id => document.getElementById(id);
let cat = "all", query = "", lang = "en";
let cart = JSON.parse(localStorage.getItem("mabinCart") || "[]");

function renderCats() {
  $("catbar").innerHTML = CATS.map(c =>
    `<button type="button" class="${c.id === cat ? "active" : ""}" onclick="setCat('${c.id}')">${c.emoji} ${c.label}</button>`).join("");
}
function setCat(id) { cat = id; query = ""; $("q").value = ""; renderCats(); render(); document.getElementById("shop").scrollIntoView(); }
function applySearch() { query = $("q").value.trim().toLowerCase(); cat = "all"; renderCats(); render(); document.getElementById("shop").scrollIntoView(); }

function render() {
  let list = PRODUCTS.filter(p => (cat === "all" || p.cat === cat) &&
    (!query || (p.name + p.brand + p.spec).toLowerCase().includes(query)));
  const s = $("sort").value;
  list.sort((a, b) => s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : b.pop - a.pop);
  const c = CATS.find(x => x.id === cat);
  $("shopTitle").textContent = query ? `Results for “${query}” (${list.length})` : (cat === "all" ? "All products" : c.label);
  $("grid").innerHTML = list.length ? list.map(p => {
    const bg = CATS.find(x => x.id === p.cat).bg;
    const badge = p.tag === "sale" && p.old ? `<span class="badge">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : p.tag === "new" ? `<span class="badge new">NEW</span>` : "";
    return `<article class="card">
      <div class="thumb" style="background:${bg}">${badge}${thumbHtml(p)}</div>
      <div class="card-body">
        <span class="brand">${p.brand}</span>
        <span class="name">${p.name}</span>
        <span class="spec">${p.spec}</span>
        <span class="stock ${p.stock < 5 ? "low" : ""}">${p.stock < 5 ? `Only ${p.stock} left` : "In stock"}</span>
        <div class="price-row"><span class="price">${tk(p.price)}</span>${p.old ? `<span class="old">${tk(p.old)}</span>` : ""}</div>
        <button class="add" type="button" onclick="addToCart(${p.id})">Add to cart</button>
      </div></article>`;
  }).join("") : `<p class="muted">No products match. Try “router” or “laptop”.</p>`;
}

function save() { localStorage.setItem("mabinCart", JSON.stringify(cart)); $("cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0); }
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  const line = cart.find(i => i.id === id);
  line ? line.qty++ : cart.push({ id, name: p.name, price: p.price, emoji: p.emoji, img: pic(p), qty: 1 });
  save(); toast(`Added: ${p.name}`);
}
function changeQty(n, d) {
  const line = cart[n]; if (!line) return;
  line.qty += d; if (line.qty <= 0) cart.splice(n, 1);
  save(); renderCart();
}
function renderCart() {
  $("cartItems").innerHTML = cart.length ? cart.map((i, n) => `<div class="ci"><span class="e">${i.img ? `<img src="${i.img}" alt="" onerror="this.replaceWith('${i.emoji}')">` : i.emoji}</span>
    <span class="n"><b>${i.name}</b>${tk(i.price)}</span>
    <span class="qty"><button type="button" onclick="changeQty(${n},-1)">−</button>${i.qty}<button type="button" onclick="changeQty(${n},1)">+</button></span></div>`).join("")
    : `<div class="empty">Your cart is empty.<br>Add a laptop, router or printer to try checkout.</div>`;
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const ship = cart.length ? +$("ship").value : 0;
  $("subTotal").textContent = tk(sub); $("grandTotal").textContent = tk(sub + ship);
}
function openCart() { renderCart(); $("drawer").classList.add("open"); $("drawerBg").classList.add("open"); }
function closeCart() { $("drawer").classList.remove("open"); $("drawerBg").classList.remove("open"); }
function checkout() {
  if (!cart.length) return toast("Add something to the cart first");
  const pm = document.querySelector('input[name="pm"]:checked').value;
  const id = "MC-" + Math.floor(100000 + Math.random() * 900000);
  $("orderMsg").innerHTML = `Order <b>${id}</b> · ${$("grandTotal").textContent} · ${pm}`;
  cart = []; save(); closeCart(); $("modalBg").hidden = false;
}

function renderBuilder() {
  $("parts").innerHTML = Object.entries(BUILD).map(([k, v]) => `<div class="part"><span class="ico">${v.ico}</span>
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
  let ok = cpu.o[2] === mb.o[2], msg = ok ? "✅ CPU and motherboard are compatible" : "⚠️ This CPU does not fit this motherboard socket";
  if (ok && ram) {
    const ddr5 = ram.o[0].includes("DDR5");
    if (ddr5 !== (mb.o[2] === "amd5")) { ok = false; msg = `⚠️ This board needs ${mb.o[2] === "amd5" ? "DDR5" : "DDR4"} memory`; }
  }
  el.className = "compat " + (ok ? "ok" : "bad"); el.textContent = msg;
}
function addBuild() {
  const p = picked();
  if (p.length < 4) return toast("Pick at least CPU, motherboard, memory and storage");
  if ($("compat").classList.contains("bad")) return toast("Fix the compatibility warning first");
  const total = p.reduce((s, x) => s + x.o[1], 0);
  cart.push({ id: "build-" + Date.now(), name: "Custom PC build (" + p.length + " parts, assembled)", price: total, emoji: "🖥️", qty: 1 });
  save(); openCart();
}

function bookService(e) {
  e.preventDefault();
  const id = "SV-" + Math.floor(1000 + Math.random() * 9000);
  const t = $("ticket"); t.hidden = false;
  t.innerHTML = `🎫 Ticket <b>${id}</b> created for <b>${$("svcDevice").value}</b> (${$("svcIssue").value}) on ${$("svcDate").value}.<br>Status: <b>Received → Diagnosing</b>. Live version sends SMS updates.`;
}

let tt;
function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

$("langBtn").onclick = () => {
  lang = lang === "en" ? "bn" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = (lang === "bn" ? I18N.bn : EN)[el.dataset.i18n]));
  $("langBtn").textContent = lang === "en" ? "বাংলা" : "English";
};

$("svcDate").min = new Date().toISOString().slice(0, 10);
renderCats(); render(); renderBuilder(); save();
