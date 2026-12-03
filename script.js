// cart: { productId: quantity }
const cart = {};

const $ = (id) => document.getElementById(id);

// দশমিকের float error এড়াতে ২ ঘর পর্যন্ত round করা
function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
function fmt(n) {
  return round2(n).toLocaleString("en-US", { maximumFractionDigits: 2 });
}
function money(n) {
  return CONFIG.currency + fmt(n);
}

// ---------- Product grid ----------
function renderProducts() {
  const grid = $("productGrid");
  grid.innerHTML = "";

  products.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="price-row">
          <span class="dp">DP ${money(p.dp)}</span>
          <span class="mrp">MRP ${money(p.mrp)}</span>
        </div>
        <div class="pv-row">
          <span class="chip">PV ${fmt(p.pv)}</span>
          <span class="chip">SV ${fmt(p.sv)}</span>
        </div>
        <div class="qty" data-id="${p.id}">
          <button type="button" class="qty-btn" data-act="minus" aria-label="কমান">−</button>
          <span class="qty-num" aria-live="polite">0</span>
          <button type="button" class="qty-btn" data-act="plus" aria-label="বাড়ান">+</button>
        </div>
      </div>`;

    // ছবি load না হলে placeholder
    const img = card.querySelector("img");
    img.addEventListener("error", () => {
      card.querySelector(".card-img").classList.add("no-img");
      img.remove();
    });

    grid.appendChild(card);
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const id = Number(btn.parentElement.dataset.id);
    const current = cart[id] || 0;
    const next = btn.dataset.act === "plus" ? current + 1 : current - 1;
    setQty(id, next);
  });
}

function setQty(id, qty) {
  if (qty <= 0) delete cart[id];
  else cart[id] = Math.min(qty, 99);
  updateUI();
}

// ---------- Totals ----------
function calcTotals() {
  let dp = 0, mrp = 0, pv = 0, sv = 0, count = 0;
  products.forEach((p) => {
    const q = cart[p.id] || 0;
    dp += p.dp * q;
    mrp += p.mrp * q;
    pv += p.pv * q;
    sv += p.sv * q;
    count += q;
  });
  return { dp: round2(dp), mrp: round2(mrp), pv: round2(pv), sv: round2(sv), count };
}

function updateUI() {
  // প্রতিটা card এর সংখ্যা
  document.querySelectorAll(".qty").forEach((el) => {
    el.querySelector(".qty-num").textContent = cart[el.dataset.id] || 0;
  });

  // cart list
  const list = $("cartItems");
  const items = products.filter((p) => cart[p.id]);
  if (items.length === 0) {
    list.innerHTML = `<p class="empty">এখনও কিছু বাছা হয়নি। উপরে product এর পাশে + চাপুন।</p>`;
  } else {
    list.innerHTML = items
      .map(
        (p) => `
        <div class="cart-row">
          <div>
            <strong>${p.name}</strong>
            <span class="muted">${cart[p.id]} × ${money(p.dp)}</span>
          </div>
          <strong>${money(p.dp * cart[p.id])}</strong>
        </div>`
      )
      .join("");
  }

  // totals
  const t = calcTotals();
  $("totals").innerHTML = `
    <div><dt>মোট DP</dt><dd class="strong">${money(t.dp)}</dd></div>
    <div><dt>মোট MRP</dt><dd>${money(t.mrp)}</dd></div>
    <div><dt>মোট PV</dt><dd>${fmt(t.pv)}</dd></div>
    <div><dt>মোট SV</dt><dd>${fmt(t.sv)}</dd></div>`;

  // sticky bar
  const bar = $("stickyBar");
  if (t.count > 0) {
    bar.hidden = false;
    $("stickyInfo").textContent = `${t.count} টি item · DP ${money(t.dp)}`;
  } else {
    bar.hidden = true;
  }
}

// ---------- WhatsApp message ----------
function buildMessage(name, phone, address) {
  const t = calcTotals();
  const lines = [];
  lines.push(`*নতুন Order | ${CONFIG.shopName}*`);
  lines.push("");
  lines.push(`নাম: ${name}`);
  lines.push(`মোবাইল: ${phone}`);
  lines.push(`ঠিকানা: ${address}`);
  lines.push("");
  lines.push("*Product:*");
  products
    .filter((p) => cart[p.id])
    .forEach((p, i) => {
      lines.push(`${i + 1}. ${p.name} × ${cart[p.id]} = DP ${money(p.dp * cart[p.id])}`);
    });
  lines.push("");
  lines.push(`মোট DP: ${money(t.dp)}`);
  lines.push(`মোট MRP: ${money(t.mrp)}`);
  lines.push(`মোট PV: ${fmt(t.pv)}`);
  lines.push(`মোট SV: ${fmt(t.sv)}`);
  return lines.join("\n");
}

function showError(msg) {
  const el = $("formError");
  el.textContent = msg;
  el.hidden = !msg;
}

function onConfirm() {
  const name = $("custName").value.trim();
  const phoneRaw = $("custPhone").value.trim();
  const address = $("custAddress").value.trim();

  if (calcTotals().count === 0) return showError("আগে অন্তত একটা product বেছে নিন।");
  if (name.length < 2) return showError("আপনার নাম লিখুন।");

  // +88 বা space থাকলে বাদ দিয়ে 01XXXXXXXXX format check
  const phone = phoneRaw.replace(/[\s-]/g, "").replace(/^\+?88/, "");
  if (!/^01[3-9]\d{8}$/.test(phone)) return showError("সঠিক মোবাইল নম্বর দিন (যেমন 01712345678)।");
  if (address.length < 5) return showError("ডেলিভারি ঠিকানা লিখুন।");

  showError("");
  const msg = buildMessage(name, phone, address);
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank", "noopener");
}

// ---------- Start ----------
document.addEventListener("DOMContentLoaded", () => {
  $("shopName").textContent = CONFIG.shopName;
  $("footerName").textContent = `© ${new Date().getFullYear()} ${CONFIG.shopName}`;
  renderProducts();
  updateUI();
  $("confirmBtn").addEventListener("click", onConfirm);
});
