
const STORE = { name:"RigShop", contact:"your Facebook page or mobile number", shipping:200, freeShippingOver:20000 };

const PRODUCTS = [
 {id:"c1",img:"images/c1.webp",cat:"CPU",name:"AMD Ryzen 5 7600",spec:"AM5 · 6C/12T · 65W",price:11500,stock:8,socket:"AM5",watts:90},
 {id:"c2",img:"images/c2.webp",cat:"CPU",name:"Intel Core i5-14400F",spec:"LGA1700 · 10C/16T · no iGPU",price:9800,stock:10,socket:"LGA1700",watts:150},
 {id:"g1",img:"images/g1.webp",cat:"GPU",name:"GeForce RTX 4060 8GB",spec:"8GB GDDR6 · 115W",price:18500,stock:5,watts:115},
 {id:"g2",img:"images/g2.webp",cat:"GPU",name:"Radeon RX 7800 XT 16GB",spec:"16GB GDDR6 · 263W",price:31500,stock:3,watts:263},
 {id:"m1",img:"images/m1.webp",cat:"Motherboard",name:"B650M WiFi Board",spec:"AM5 · DDR5 · mATX",price:8900,stock:6,socket:"AM5",ram:"DDR5"},
 {id:"m2",img:"images/m2.webp",cat:"Motherboard",name:"B760M DDR4 Board",spec:"LGA1700 · DDR4 · mATX",price:6500,stock:7,socket:"LGA1700",ram:"DDR4"},
 {id:"r1",img:"images/r1.webp",cat:"RAM",name:"16GB (2x8GB) DDR4-3200 Kingston FURY",spec:"DDR4 · CL16",price:2800,stock:20,ram:"DDR4"},
 {id:"r2",img:"images/r2.webp",cat:"RAM",name:"32GB (2x16GB) DDR5-6000 Kingston FURY",spec:"DDR5 · CL30",price:6900,stock:12,ram:"DDR5"},
 {id:"s1",img:"images/s1.webp",cat:"Storage",name:"1TB NVMe SSD",spec:"PCIe 4.0 · M.2 2280",price:4200,stock:15},
 {id:"s2",img:"images/s2.webp",cat:"Storage",name:"2TB SATA HDD",spec:"7200 RPM · 3.5 in",price:3300,stock:9},
 {id:"w1",img:"images/w1.webp",cat:"PSU",name:"550W 80+ Bronze GIGABYTE",spec:"550W · non-modular",price:2900,stock:11,supply:550},
 {id:"w2",img:"images/w2.webp",cat:"PSU",name:"750W 80+ Gold CORSAIR",spec:"750W · fully modular",price:5800,stock:4,supply:750},
 {id:"k1",img:"images/k1.webp",cat:"Case",name:"Airflow mATX Case",spec:"mATX · mesh front · 3 fans",price:2500,stock:10},
 {id:"l1",img:"images/l1.webp",cat:"Cooler",name:"120mm Tower Air Cooler",spec:"AM5 / LGA1700",price:1600,stock:14},
 {id:"l2",img:"images/l2.webp",cat:"Cooler",name:"240mm RGB AIO Water Cooler",spec:"AM5 / LGA1700 · 2x120mm ARGB fans",price:4800,stock:6}
];


const ICON = {
 CPU:'<rect x="14" y="14" width="36" height="36" rx="3"/><rect x="23" y="23" width="18" height="18"/><path d="M22 6v8M32 6v8M42 6v8M22 50v8M32 50v8M42 50v8M6 22h8M6 32h8M6 42h8M50 22h8M50 32h8M50 42h8"/>',
 GPU:'<rect x="6" y="18" width="52" height="26" rx="3"/><circle cx="21" cy="31" r="8"/><circle cx="43" cy="31" r="8"/><path d="M12 44v7h24v-7"/>',
 Motherboard:'<rect x="10" y="8" width="44" height="48" rx="2"/><rect x="18" y="16" width="16" height="16"/><path d="M40 15v22M46 15v22M18 41h28M18 48h20"/>',
 RAM:'<path d="M6 22h52v20H35v-4h-6v4H6z"/><path d="M13 28h8v8h-8zM28 28h8v8h-8zM43 28h8v8h-8z"/>',
 Storage:'<rect x="6" y="23" width="52" height="18" rx="2"/><path d="M14 28h12v8H14zM32 28h12v8H32z"/><circle cx="52" cy="32" r="2"/>',
 PSU:'<rect x="8" y="14" width="48" height="36" rx="3"/><circle cx="27" cy="32" r="12"/><path d="M45 24h5v7h-5zM47 40h3"/>',
 Case:'<rect x="17" y="6" width="30" height="52" rx="3"/><circle cx="32" cy="42" r="8"/><path d="M24 15h16M24 21h16"/>',
 Cooler:'<path d="M16 10h32M16 17h32M16 24h32M16 31h32M16 38h32M24 10v36M40 10v36"/><rect x="20" y="46" width="24" height="8"/>'};
const $ = id => document.getElementById(id);
const peso = n => "₱" + n.toLocaleString("en-PH");
const byId = id => PRODUCTS.find(p => p.id === id);
let cart = {}, cat = "All", view = "cart", order = "";
try { const s = JSON.parse(localStorage.getItem("cart")) || {};
  for (const [id,q] of Object.entries(s)) if (byId(id) && q > 0) cart[id] = Math.min(q, byId(id).stock); } catch(e){}
const save = () => { try { localStorage.setItem("cart", JSON.stringify(cart)); } catch(e){} };
const lines = () => Object.entries(cart).map(([id,q]) => ({...byId(id), q}));
const subtotal = () => lines().reduce((a,l) => a + l.price*l.q, 0);
const shipping = () => subtotal() >= STORE.freeShippingOver ? 0 : STORE.shipping;

function checks(L = lines()){
  const of = c => L.filter(l => l.cat === c), out = [];
  const cpus = of("CPU"), mbs = of("Motherboard"), rams = of("RAM");
  if (cpus.length && mbs.length && cpus.some(c => !mbs.some(m => m.socket === c.socket))) out.push("A CPU in your cart doesn't fit the motherboard socket.");
  if (rams.length && mbs.length && rams.some(r => !mbs.some(m => m.ram === r.ram))) out.push("Your RAM type doesn't match the motherboard (DDR4 vs DDR5).");
  const psu = of("PSU"), draw = [...cpus,...of("GPU")].reduce((a,l) => a + (l.watts||0), 0);
  if (psu.length && draw){ const need = Math.ceil((draw+100)*1.3/50)*50;
    if (Math.max(...psu.map(p => p.supply)) < need) out.push("We suggest at least a " + need + "W power supply for these parts."); }
  return out;
}

function renderGrid(animate){
  const term = $("q").value.trim().toLowerCase(), s = $("sort").value;
  const list = PRODUCTS.filter(p => (cat==="All"||p.cat===cat) && (p.name+" "+p.spec+" "+p.cat).toLowerCase().includes(term));
  if (s) list.sort((a,b) => s==="lo" ? a.price-b.price : b.price-a.price);
  $("grid").classList.toggle("enter", !!animate);
  $("grid").innerHTML = list.map((p,i) => `<article class="p" style="--i:${i}">
    <div class="art">${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : `<svg width="76" height="76" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${ICON[p.cat]||ICON.CPU}</svg>`}</div>
    <div class="in"><h3>${p.name}</h3><div class="spec">${p.spec}</div>
    <div class="stock ${p.stock<=5?"low":""}">${p.stock ? (p.stock<=5 ? "Only "+p.stock+" left" : "In stock") : "Sold out"}</div>
    <div class="buy"><span class="price">${peso(p.price)}</span>
    <button class="primary" data-add="${p.id}" ${(cart[p.id]||0)>=p.stock?"disabled":""}>Add to cart</button></div></div></article>`).join("")
    || "<p>No parts match. Try a different word or choose All.</p>";
  updateButtons();
}

function updateButtons(){
  document.querySelectorAll("#grid [data-add]").forEach(b => b.disabled = (cart[b.dataset.add]||0) >= byId(b.dataset.add).stock);
  $("count").textContent = lines().reduce((a,l) => a+l.q, 0);
}
let timer;
function toast(msg){
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(timer); timer = setTimeout(() => t.classList.remove("show"), 1800);
  const n = $("count"); n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump");
}

function totals(){
  return `<div class="row"><span>Subtotal</span><span>${peso(subtotal())}</span></div>
  <div class="row"><span>Delivery</span><span>${shipping()?peso(shipping()):"Free"}</span></div>
  <div class="row"><strong>Total</strong><span class="price">${peso(subtotal()+shipping())}</span></div>`;
}

function renderCart(){
  const b = $("body"), w = checks();
  $("dtitle").textContent = view==="cart" ? "Your cart" : view==="form" ? "Checkout" : "Send your order";
  b.className = ""; b.style.cssText = "display:flex;flex-direction:column;gap:12px";
  if (view === "done"){
    b.innerHTML = `<div class="note">Your order has not been sent yet. Copy it and send it to ${STORE.contact}.</div>
    <textarea id="out" readonly aria-label="Order summary"></textarea><button class="primary" id="copy">Copy order</button><button id="back">Back to cart</button>`;
    $("out").value = order; return;
  }
  if (!lines().length){ view="cart"; b.innerHTML = "<p>Your cart is empty. Add a part to get started.</p>"; return; }
  const warn = w.map(x => `<div class="note">${x}</div>`).join("");
  if (view === "form"){
    b.innerHTML = warn + totals() + `<form id="f">
    <label>Full name<input id="fn" required autocomplete="name"></label>
    <label>Mobile number<input id="fm" required type="tel" autocomplete="tel"></label>
    <label>Delivery address<textarea id="fa" required rows="3" autocomplete="street-address"></textarea></label>
    <label>Payment method<select id="fp"><option>GCash</option><option>Maya</option><option>Bank transfer</option><option>Cash on delivery</option></select></label>
    <button class="primary">Create order summary</button><button type="button" id="back">Back to cart</button></form>`;
    return;
  }
  b.innerHTML = lines().map(l => `<div class="item"><strong>${l.name}</strong><div class="row">
    <div class="qty"><button data-dec="${l.id}" aria-label="Remove one ${l.name}">−</button><span>${l.q}</span><button data-add="${l.id}" aria-label="Add one ${l.name}" ${l.q>=l.stock?"disabled":""}>+</button></div>
    <span>${peso(l.price*l.q)}</span></div></div>`).join("")
    + (warn || (lines().length>1 ? '<div class="good">No compatibility problems found in the checks we run.</div>' : ""))
    + totals() + '<button class="primary" id="go">Checkout</button>';
}

document.addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  const {add,dec,c} = t.dataset;
  if (add){ cart[add] = Math.min((cart[add]||0)+1, byId(add).stock); }
  if (dec){ if (--cart[dec] <= 0) delete cart[dec]; }
  if (add||dec){ save(); updateButtons();
    if ($("dlg").open){ renderCart();
      const key = add ? "add" : "dec", same = document.querySelector(`#body [data-${key}="${add||dec}"]:not(:disabled)`);
      (same || $("close")).focus(); }
    else toast(byId(add).name + " added to cart"); }
  if (c){ cat = c; $("q").value = ""; renderCats(); renderGrid(true);
    if (t.hasAttribute("data-jump")) document.querySelector(".bar").scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
    else document.querySelector(`#cats [data-c="${c}"]`).focus(); }
  if (t.id==="openCart"){ view="cart"; renderCart(); $("dlg").showModal(); }
  if (t.id==="close") $("dlg").close();
  if (t.id==="go"){ view="form"; renderCart(); }
  if (t.id==="back"){ view="cart"; renderCart(); }
  if (t.id==="copy"){ const o = $("out");
    const fail = () => { o.select(); t.textContent = "Press and hold, or Ctrl+C, to copy"; };
    navigator.clipboard ? navigator.clipboard.writeText(o.value).then(() => t.textContent="Copied", fail) : fail(); }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  order = `ORDER - ${STORE.name}\n\n` + lines().map(l => `${l.q} x ${l.name} = ${peso(l.price*l.q)}`).join("\n")
    + `\n\nSubtotal: ${peso(subtotal())}\nDelivery: ${peso(shipping())}\nTotal: ${peso(subtotal()+shipping())}\n\nName: ${$("fn").value}\nMobile: ${$("fm").value}\nAddress: ${$("fa").value}\nPayment: ${$("fp").value}`;
  view = "done"; renderCart();
});
function renderCats(){
  $("cats").innerHTML = ["All",...new Set(PRODUCTS.map(p => p.cat))].map(c => `<button class="chip" data-c="${c}" aria-pressed="${c===cat}">${c}</button>`).join("");
}
$("q").addEventListener("input", () => { if ($("q").value && cat !== "All"){ cat = "All"; renderCats(); } renderGrid(); });
$("sort").addEventListener("change", () => renderGrid(true));
$("dlg").addEventListener("click", e => { if (e.target === $("dlg")) $("dlg").close(); });
$("logo").textContent = STORE.name;
$("foot").textContent = `${STORE.name} · Sample products and prices. Delivery ${peso(STORE.shipping)}, free on orders from ${peso(STORE.freeShippingOver)}. Contact: ${STORE.contact}.`;
/* ===== PC BUILDER ===== */
const SLOTS = ["CPU","Motherboard","Cooler","RAM","GPU","Storage","PSU","Case"];
let build = {};
const buildParts = () => SLOTS.map(s => byId(build[s])).filter(Boolean);
const thumb = (s, p) => p && p.img ? `<img src="${p.img}" alt="">` : `<svg width="36" height="36" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${ICON[s]}</svg>`;
function mismatch(p){
  const mb = byId(build.Motherboard), cpu = byId(build.CPU), ram = byId(build.RAM);
  if (p.cat === "CPU" && mb) return p.socket !== mb.socket;
  if (p.cat === "RAM" && mb) return p.ram !== mb.ram;
  if (p.cat === "Motherboard") return !!((cpu && cpu.socket !== p.socket) || (ram && ram.ram !== p.ram));
  return false;
}
function renderBuild(focusSlot){
  const parts = buildParts(), w = checks(parts), cpu = byId(build.CPU);
  if (cpu && cpu.spec.includes("no iGPU") && !build.GPU) w.push("This CPU has no built-in graphics, so you'll need a graphics card.");
  const missing = SLOTS.filter(s => !build[s] && s !== "Cooler");
  const total = parts.reduce((a,p) => a + p.price, 0);
  $("bbody").innerHTML = SLOTS.map(s => `<div class="bslot"><div class="bart">${thumb(s, byId(build[s]))}</div>
    <label>${s}<select data-slot="${s}"><option value="">Choose ${s}...</option>${PRODUCTS.filter(p => p.cat === s).map(p =>
      `<option value="${p.id}" ${build[s]===p.id?"selected":""} ${p.stock?"":"disabled"}>${p.name} - ${peso(p.price)}${mismatch(p)?" (not compatible)":""}${p.stock?"":" (sold out)"}</option>`).join("")}</select></label></div>`).join("")
    + w.map(x => `<div class="note">${x}</div>`).join("")
    + (!w.length && parts.length > 1 ? '<div class="good">No compatibility problems found in the checks we run.</div>' : "")
    + (missing.length ? `<div class="spec">Still needed: ${missing.join(", ")}</div>` : "")
    + `<div class="row"><strong>Parts total</strong><span class="price">${peso(total)}</span></div>
    <button class="primary" id="addbuild" ${parts.length?"":"disabled"}>Add build to cart</button><button id="clearbuild" ${parts.length?"":"disabled"}>Clear build</button>`;
  if (focusSlot) document.querySelector(`#bbody select[data-slot="${focusSlot}"]`).focus();
}
document.addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.hasAttribute("data-build")){ renderBuild(); $("bdlg").showModal(); }
  if (t.id === "bclose") $("bdlg").close();
  if (t.id === "clearbuild"){ build = {}; renderBuild(); }
  if (t.id === "addbuild"){
    buildParts().forEach(p => cart[p.id] = Math.min((cart[p.id]||0) + 1, p.stock));
    save(); updateButtons(); $("bdlg").close(); view = "cart"; renderCart(); $("dlg").showModal();
  }
});
document.addEventListener("change", e => { const s = e.target.dataset && e.target.dataset.slot; if (s){ build[s] = e.target.value; renderBuild(s); } });
$("bdlg").addEventListener("click", e => { if (e.target === $("bdlg")) $("bdlg").close(); });


renderCats(); renderGrid(true);
