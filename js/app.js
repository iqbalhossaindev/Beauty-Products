/* AUREZA storefront — shared logic.
   Cart/wishlist/orders live in localStorage for DEMO ONLY. In production these are server-side:
   prices, stock, coupons and totals must be validated on the server. */
(function(){
const C = window.AUREZA_CONFIG, P = window.AUREZA_PRODUCTS, CATS = window.AUREZA_CATEGORIES;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const fmt = n => C.currency + Number(n).toLocaleString("en-US");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const get = id => P.find(p => p.id === id);
const unit = p => p.sale ?? p.price;
const stockOf = (p, v) => (p.variants.find(x => x.label === v) || {stock:p.stock}).stock;

const A = window.AUREZA = { C, P, CATS, $, $$, fmt, esc, load, save, get, unit, stockOf };

/* ---------- cart ---------- */
A.cart = () => load("az_cart", []);
A.setCart = c => { save("az_cart", c); A.refresh(); };
A.addToCart = (id, variant, qty=1) => {
  const p = get(id); if (!p) return false;
  const v = variant || p.variants[0].label, max = stockOf(p, v);
  if (max < 1) { A.toast("Out of stock"); return false; }
  const c = A.cart(), l = c.find(x => x.id === id && x.v === v);
  const next = (l ? l.q : 0) + qty;
  if (next > max) { A.toast("Only " + max + " available"); return false; }
  l ? l.q = next : c.push({id, v, q: qty});
  A.setCart(c); A.toast("Added to cart"); return true;
};
A.totals = (couponCode) => {
  const lines = A.cart().map(l => ({...l, p:get(l.id)})).filter(l => l.p);
  const subtotal = lines.reduce((s,l) => s + l.p.price * l.q, 0);
  const saleTotal = lines.reduce((s,l) => s + unit(l.p) * l.q, 0);
  let discount = subtotal - saleTotal;
  const coupon = couponCode ? A.coupon(couponCode, saleTotal) : null;
  const couponOff = coupon && coupon.ok ? coupon.amount : 0;
  return {lines, subtotal, saleDiscount: discount, couponOff, coupon, net: saleTotal - couponOff};
};
// No coupons exist yet. In production, validate on the server only.
A.coupon = (code, amount) => ({ok:false, msg:"Coupon codes are not active yet. Coupons will be validated on the server once configured."});

/* ---------- wishlist ---------- */
A.wish = () => load("az_wish", []);
A.toggleWish = id => {
  let w = A.wish(); w = w.includes(id) ? w.filter(x => x !== id) : [...w, id];
  save("az_wish", w); A.refresh(); return w.includes(id);
};

/* ---------- ui ---------- */
A.toast = msg => {
  let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
};
A.card = p => {
  const out = stockOf(p, p.variants[0].label) < 1 && p.stock < 1;
  const w = A.wish().includes(p.id);
  return `<article class="card">
    <a class="thumb" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">${esc(p.name[0])}
      ${out ? '<span class="tag out">Out of stock</span>' : p.sale ? '<span class="tag">Offer</span>' : ""}</a>
    <button class="heart ${w?"on":""}" data-wish="${p.id}" aria-label="Wishlist">${w?"♥":"♡"}</button>
    <div class="body"><span class="brand">${esc(p.brand)}</span>
      <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
      <span class="brand">${esc(p.size)}</span>
      <div class="price">${fmt(unit(p))}${p.sale ? `<s>${fmt(p.price)}</s>` : ""}</div>
      <button class="btn sm" data-add="${p.id}" ${out?"disabled":""}>${out?"Unavailable":"Add to cart"}</button></div></article>`;
};
A.bindCards = root => {
  $$("[data-add]", root).forEach(b => b.onclick = () => A.addToCart(b.dataset.add));
  $$("[data-wish]", root).forEach(b => b.onclick = () => { const on = A.toggleWish(b.dataset.wish); b.textContent = on ? "♥" : "♡"; b.classList.toggle("on", on); });
};
A.refresh = () => {
  const c = A.cart().reduce((s,l) => s + l.q, 0), w = A.wish().length;
  const a = $("#cartCount"), b = $("#wishCount");
  if (a) a.textContent = c; if (b) b.textContent = w;
};

function header(){
  const nav = [["Shop All","shop.html"],...CATS.map(c => [c.name,"shop.html?cat="+c.slug]),["New Arrivals","shop.html?sort=new"],["Best Sellers","shop.html?sort=pop"],["Offers","shop.html?offers=1"],["Brands","brands.html"]];
  return `<header class="site"><div class="wrap">
    <div class="head-row">
      <a class="logo" href="index.html"><span class="az-shine" data-text="AUREZA">AUREZA</span><small><span class="az-shine" data-text="BEAUTY WITHOUT DOUBT.">BEAUTY WITHOUT DOUBT.</span></small></a>
      <form class="search" action="shop.html"><input name="q" placeholder="Search products or brands" aria-label="Search"><button aria-label="Search">⌕</button></form>
      <div class="icons">
        <a href="account.html" aria-label="Account">Account</a>
        <a href="wishlist.html" aria-label="Wishlist">♡<span class="badge" id="wishCount">0</span></a>
        <a href="cart.html" aria-label="Cart">Cart<span class="badge" id="cartCount">0</span></a>
      </div></div>
    <nav class="main"><ul>${nav.map(n => `<li><a href="${n[1]}">${n[0]}</a></li>`).join("")}</ul></nav>
  </div></header>`;
}
function footer(){
  const social = [["WhatsApp",C.whatsapp],["Facebook",C.facebook],["Instagram",C.instagram]].filter(s => s[1]);
  return `<footer class="site"><div class="wrap"><div class="cols">
    <div><a class="logo" style="color:#fff" href="index.html"><span class="az-shine" data-text="AUREZA">AUREZA</span></a><p style="font-size:.85rem;margin-top:6px"><span class="az-shine" data-text="${C.slogan}">${C.slogan}</span></p>
      <p style="font-size:.8rem;margin-top:8px">${C.domain.replace("https://","")}</p></div>
    <div><h4>Shop</h4>${CATS.map(c => `<a href="shop.html?cat=${c.slug}">${c.name}</a>`).join("")}</div>
    <div><h4>Help</h4><a href="track.html">Track Your Order</a><a href="contact.html">Contact Us</a><a href="info.html?p=faq">FAQ</a><a href="info.html?p=shipping">Shipping Policy</a><a href="info.html?p=returns">Return &amp; Refund Policy</a></div>
    <div><h4>Company</h4><a href="info.html?p=about">About AUREZA</a><a href="info.html?p=authenticity">Our Authenticity Promise</a><a href="info.html?p=privacy">Privacy Policy</a><a href="info.html?p=terms">Terms &amp; Conditions</a>
      <a href="mailto:${C.emails.support}">${C.emails.support}</a>
      ${social.map(s => `<a href="${esc(s[1])}">${s[0]}</a>`).join("")}</div>
  </div><div class="legal">© ${new Date().getFullYear()} AUREZA. All rights reserved.</div></div></footer>`;
}


function splash(){
  try{ if(sessionStorage.getItem("az_splash")) return; sessionStorage.setItem("az_splash","1"); }catch{}
  const svg='<svg class="az-boat" viewBox="0 0 200 130" fill="none" stroke="#C5A77E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M100 14v70"/><path d="M100 18c26 14 44 38 50 62h-50z" fill="rgba(197,167,126,.25)"/><path d="M96 28C74 42 58 60 52 80h44z" fill="rgba(197,167,126,.12)"/><path d="M30 92h140c-8 18-22 28-40 28H70c-18 0-32-10-40-28z" fill="rgba(197,167,126,.2)"/></svg>';
  const d=document.createElement("div"); d.id="az-splash"; d.setAttribute("role","status"); d.setAttribute("aria-label","Loading AUREZA");
  d.innerHTML='<button class="az-skip" type="button">Skip</button><img class="az-boat" alt="" src="assets/boat.png" style="display:none"><div class="az-svg">'+svg+'</div><div class="az-wave"></div><div class="az-word"><span class="az-shine" data-text="AUREZA">AUREZA</span></div><div class="az-slogan"><span class="az-shine" data-text="'+C.slogan+'">'+C.slogan+'</span></div><div class="az-bar"><i></i></div>';
  const img=d.querySelector("img.az-boat"), box=d.querySelector(".az-svg");
  // If you add assets/boat.png it replaces the built-in boat drawing.
  img.onload=()=>{box.style.display="none"; img.style.display="block";};
  document.body.appendChild(d);
  const close=()=>{ d.classList.add("hide"); setTimeout(()=>d.remove(),800); };
  d.querySelector(".az-skip").onclick=close; d.onclick=close;
  setTimeout(close,3300);
}

document.addEventListener("DOMContentLoaded", () => {
  splash();
  const h = $("#site-header"), f = $("#site-footer");
  if (h) h.innerHTML = header(); if (f) f.innerHTML = footer();
  A.refresh();
  const q = new URLSearchParams(location.search).get("q"), i = $(".search input");
  if (i && q) i.value = q;
  document.dispatchEvent(new Event("aureza:ready"));
});
})();
