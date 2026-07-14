/* ===================================================================
   سوشي باتو — Menu data, cart logic, WhatsApp checkout
=================================================================== */

const WHATSAPP_NUMBER = "9647752529292";
const DELIVERY_FEE = 3000;

/* ---------- Menu data (exactly as specified) ----------
   Every item carries an `image` path under /images. Drop matching
   files (same filenames) into an /images folder next to index.html.
   Missing files fall back to images/placeholder.jpg automatically. */
const MENU = [
  {
    id: "traditional",
    name: "السوشي الياباني التقليدي",
    subs: [
      {
        id: "trad-special",
        name: "الرولات المميزة",
        type: "roll",
        items: [
          { name: "أوجاشيما رول", price: 7000, image: "images/t_oujashima.jpg" },
          { name: "باتو رول الياباني", price: 7000, image: "images/t_bato.jpg" },
          { name: "رول السالمون", price: 7000, image: "images/t_salmon_roll.jpg" },
          { name: "رول التونا", price: 7000, image: "images/t_tuna_roll.jpg" },
          { name: "توبيكو رول", price: 7000, image: "images/t_tobiko.jpg" },
          { name: "رول الأرز", price: 7000, image: "images/t_rice_roll.jpg" },
          { name: "رول افوكادو", price: 7000, image: "images/t_avocado_roll.jpg" },
          { name: "مانغو رول", price: 7000, image: "images/t_mango_roll.jpg" },
          { name: "رول الكراب", price: 7000, image: "images/t_crab_roll.jpg" },
          { name: "رول الروبيان", price: 7000, image: "images/t_shrimp_roll.jpg" },
          { name: "رول السالمون المشوي", price: 7000, image: "images/t_grilled_salmon_roll.jpg" },
          { name: "كرسبي رول", price: 7000, image: "images/t_crispy_roll.jpg" },
          { name: "سبايسي رول", price: 7000, image: "images/t_spicy_roll.jpg" },
          { name: "ساموراي رول", price: 7000, image: "images/t_samurai_roll.jpg" },
          { name: "روكي رول", price: 8000, image: "images/t_rocky_roll.jpg" },
          { name: "دراغون رول", price: 8000, image: "images/t_dragon_roll.jpg" },
        ],
      },
      {
        id: "trad-maki",
        name: "الماكي",
        type: "maki",
        items: [
          { name: "ماكي جزر", price: 5000, image: "images/m_carrot.jpg" },
          { name: "ماكي خيار", price: 5000, image: "images/m_cucumber.jpg" },
          { name: "ماكي افكادو", price: 5000, image: "images/m_avocado.jpg" },
          { name: "ماكي مانغو", price: 5000, image: "images/m_mango.jpg" },
          { name: "ماكي دجاج", price: 5000, image: "images/m_chicken.jpg" },
          { name: "ماكي روبيان", price: 5000, image: "images/m_shrimp.jpg" },
          { name: "ماكي كراب", price: 5000, image: "images/m_crab.jpg" },
          { name: "ماكي سلمون", price: 5000, image: "images/m_salmon.jpg" },
          { name: "ماكي تونا", price: 5000, image: "images/m_tuna.jpg" },
          { name: "ماكي كافيار", price: 5000, image: "images/m_caviar.jpg" },
        ],
      },
      {
        id: "trad-nigiri",
        name: "نيجيري وسبرنغ رول",
        type: "nigiri",
        items: [
          { name: "نيجيري سالمون", price: 2000, unit: "للقطعة", image: "images/n_salmon.jpg" },
          { name: "نيجيري تونا", price: 2000, unit: "للقطعة", image: "images/n_tuna.jpg" },
          { name: "نيجيري افكادو", price: 2000, unit: "للقطعة", image: "images/n_avocado.jpg" },
          { name: "نيجيري مانغو", price: 2000, unit: "للقطعة", image: "images/n_mango.jpg" },
          { name: "فروت رول", price: 7000, image: "images/n_fruit_roll.jpg" },
          { name: "سبرنغ رول سالمون", price: 6000, image: "images/n_spring_salmon.jpg" },
          { name: "سبرنغ رول تونا", price: 6000, image: "images/n_spring_tuna.jpg" },
        ],
      },
    ],
  },
  {
    id: "cooked",
    name: "السوشي المطبوخ والمقلي",
    subs: [
      {
        id: "cooked-special",
        name: "الرولات المميزة",
        type: "roll",
        note: "متوفر مع خيارات الحشوات المطبوخة والمقرمشة: دجاج، روبيان مقرمش، سلطعون (كراب)، خضار",
        items: [
          { name: "رول افوكادو", price: 7000, image: "images/c_avocado_roll.jpg" },
          { name: "مانغو رول", price: 7000, image: "images/c_mango_roll.jpg" },
          { name: "كالفورنيا رول", price: 7000, image: "images/c_california.jpg" },
          { name: "كرانشي رول", price: 7000, image: "images/c_crunchy.jpg" },
          { name: "كلاسك رول", price: 6000, image: "images/c_classic.jpg" },
        ],
      },
      {
        id: "cooked-sandwich",
        name: "ساندويتش وتيماكي",
        type: "sandwich",
        items: [
          { name: "ساندويتش سوشي روبيان مطبوخ", price: 6000, image: "images/s_sandwich_shrimp.jpg" },
          { name: "ساندويتش سوشي كراب", price: 6000, image: "images/s_sandwich_crab.jpg" },
          { name: "ساندويتش سوشي سالمون مطبوخ", price: 6000, image: "images/s_sandwich_salmon.jpg" },
          { name: "تيماكي روبيان مطبوخ", price: 6000, image: "images/s_temaki_shrimp.jpg" },
          { name: "تيماكي سالمون مطبوخ", price: 6000, image: "images/s_temaki_salmon.jpg" },
          { name: "تيماكي كراب", price: 6000, image: "images/s_temaki_crab.jpg" },
        ],
      },
      {
        id: "cooked-nigiri",
        name: "نيجيري وسبرنغ رول",
        type: "nigiri",
        items: [
          { name: "نيجيري روبيان", price: 2000, unit: "للقطعة", image: "images/cn_shrimp.jpg" },
          { name: "نيجيري كراب", price: 2000, unit: "للقطعة", image: "images/cn_crab.jpg" },
          { name: "نيجيري سالمون مشوي", price: 2000, unit: "للقطعة", image: "images/cn_grilled_salmon.jpg" },
          { name: "نيجيري تونا مشوي", price: 2000, unit: "للقطعة", image: "images/cn_grilled_tuna.jpg" },
          { name: "سبرنغ رول روبيان", price: 6000, image: "images/cn_spring_shrimp.jpg" },
        ],
      },
    ],
  },
  {
    id: "combo",
    name: "البوكسات المشكلة",
    subs: [
      {
        id: "combo-boxes",
        name: "",
        type: "combo",
        items: [
          { name: "مشكل سوشي", price: 35000, image: "images/box_sushi.jpg" },
          { name: "مشكل ماكي", price: 20000, image: "images/box_maki.jpg" },
          { name: "مشكل نيجيري", price: 15000, image: "images/box_nigiri.jpg" },
        ],
      },
    ],
  },
];

/* give every item a stable unique id */
let _idCounter = 0;
MENU.forEach((cat) => {
  cat.subs.forEach((sub) => {
    sub.items.forEach((item) => {
      item.id = `item-${_idCounter++}`;
      item.category = cat.id;
    });
  });
});

/* ---------- Cart state ---------- */
const cart = {}; // { itemId: qty }

function fmt(n) {
  return n.toLocaleString("en-US") + " د.ع";
}

function findItem(id) {
  for (const cat of MENU) {
    for (const sub of cat.subs) {
      const found = sub.items.find((i) => i.id === id);
      if (found) return found;
    }
  }
  return null;
}

/* ---------- Render menu ---------- */
const menuContainer = document.getElementById("menuContainer");
const noResults = document.getElementById("noResults");
let activeCategory = "all";
let searchTerm = "";

function renderMenu() {
  menuContainer.innerHTML = "";
  let anyVisible = false;

  MENU.forEach((cat) => {
    if (activeCategory !== "all" && activeCategory !== cat.id) return;

    const visibleSubs = cat.subs
      .map((sub) => {
        const items = sub.items.filter((i) =>
          i.name.toLowerCase().includes(searchTerm)
        );
        return { ...sub, items };
      })
      .filter((sub) => sub.items.length > 0);

    if (visibleSubs.length === 0) return;
    anyVisible = true;

    const catEl = document.createElement("div");
    catEl.className = "menu-category";
    catEl.innerHTML = `<h3 class="menu-category-title">${cat.name}</h3>`;

    visibleSubs.forEach((sub) => {
      const subEl = document.createElement("div");
      subEl.className = "menu-subcategory";
      subEl.innerHTML = `
        ${sub.name ? `<h4 class="menu-subcategory-title">${sub.name}</h4>` : ""}
        ${sub.note ? `<p class="menu-subcategory-note">${sub.note}</p>` : ""}
        <div class="menu-grid"></div>
      `;
      const grid = subEl.querySelector(".menu-grid");
      sub.items.forEach((item) => grid.appendChild(renderCard(item, sub.type)));
      catEl.appendChild(subEl);
    });

    menuContainer.appendChild(catEl);
  });

  noResults.hidden = anyVisible;
}

function renderCard(item, type) {
  const card = document.createElement("article");
  card.className = "menu-card";
  const qty = cart[item.id] || 0;

  card.innerHTML = `
    <div class="menu-card-media">
      <img src="${item.image}" alt="${item.name}" class="product-img" loading="lazy"
           onerror="this.onerror=null;this.src='images/placeholder.jpg';">
    </div>
    <div class="menu-card-body">
      <h5 class="menu-card-name">${item.name}</h5>
      <div>
        <span class="menu-card-price">${fmt(item.price)}</span>
        ${item.unit ? `<span class="menu-card-unit">${item.unit}</span>` : ""}
      </div>
      <div class="menu-card-footer">
        ${
          qty > 0
            ? `<div class="qty-stepper">
                 <button type="button" data-action="dec">−</button>
                 <span>${qty}</span>
                 <button type="button" data-action="inc">+</button>
               </div>`
            : `<button type="button" class="add-btn" data-action="add">
                 <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>
                 أضف
               </button>`
        }
      </div>
    </div>
  `;

  card.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      if (action === "add" || action === "inc") addToCart(item.id);
      if (action === "dec") removeFromCart(item.id);
    });
  });

  return card;
}

/* ---------- Cart actions ---------- */
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  onCartChange();
  showToast("أُضيف إلى السلة");
}
function removeFromCart(id) {
  if (!cart[id]) return;
  cart[id] -= 1;
  if (cart[id] <= 0) delete cart[id];
  onCartChange();
}
function onCartChange() {
  renderMenu();
  renderCart();
}

/* ---------- Cart drawer ---------- */
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const subtotalEl = document.getElementById("subtotal");
const deliveryEl = document.getElementById("delivery");
const totalEl = document.getElementById("total");
const cartCountEl = document.getElementById("cartCount");

function cartEntries() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ item: findItem(id), qty }))
    .filter((e) => e.item);
}

function renderCart() {
  const entries = cartEntries();
  cartItemsEl.innerHTML = "";

  if (entries.length === 0) {
    cartItemsEl.appendChild(cartEmptyEl);
    cartEmptyEl.hidden = false;
  } else {
    cartEmptyEl.hidden = true;
    entries.forEach(({ item, qty }) => {
      const line = document.createElement("div");
      line.className = "cart-line";
      line.innerHTML = `
        <div class="cart-line-info">
          <div class="cart-line-name">${item.name} × ${qty}</div>
          <div class="cart-line-price">${fmt(item.price * qty)}</div>
        </div>
        <button class="cart-line-remove" type="button">إزالة</button>
      `;
      line.querySelector(".cart-line-remove").addEventListener("click", () => {
        delete cart[item.id];
        onCartChange();
      });
      cartItemsEl.appendChild(line);
    });
  }

  const itemsTotal = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
  const totalQty = entries.reduce((sum, e) => sum + e.qty, 0);
  const grandTotal = totalQty > 0 ? itemsTotal + DELIVERY_FEE : 0;

  subtotalEl.textContent = fmt(itemsTotal);
  deliveryEl.textContent = totalQty > 0 ? fmt(DELIVERY_FEE) : fmt(0);
  totalEl.textContent = fmt(grandTotal);
  cartCountEl.textContent = totalQty;
}

/* ---------- Cart drawer open/close ---------- */
const cartDrawer = document.getElementById("cartDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const cartToggle = document.getElementById("cartToggle");
const cartClose = document.getElementById("cartClose");

function openCart() {
  cartDrawer.setAttribute("data-open", "");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerOverlay.hidden = false;
  cartToggle.setAttribute("aria-expanded", "true");
}
function closeCart() {
  cartDrawer.removeAttribute("data-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerOverlay.hidden = true;
  cartToggle.setAttribute("aria-expanded", "false");
}
cartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
drawerOverlay.addEventListener("click", closeCart);

/* ---------- Category filter ---------- */
document.getElementById("categoryBar").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => {
    c.classList.remove("is-active");
    c.setAttribute("aria-selected", "false");
  });
  btn.classList.add("is-active");
  btn.setAttribute("aria-selected", "true");
  activeCategory = btn.dataset.category;
  renderMenu();
});

/* ---------- Search ---------- */
const searchToggle = document.getElementById("searchToggle");
const searchBar = document.getElementById("searchBar");
const menuSearch = document.getElementById("menuSearch");

searchToggle.addEventListener("click", () => {
  const isHidden = searchBar.hidden;
  searchBar.hidden = !isHidden;
  searchToggle.setAttribute("aria-expanded", String(isHidden));
  if (isHidden) menuSearch.focus();
});
menuSearch.addEventListener("input", (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderMenu();
});

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById("navToggle");
const mobileNav = document.getElementById("mobileNav");
navToggle.addEventListener("click", () => {
  const isHidden = mobileNav.hidden;
  mobileNav.hidden = !isHidden;
  if (isHidden) mobileNav.setAttribute("data-open", "");
  else mobileNav.removeAttribute("data-open");
  navToggle.setAttribute("aria-expanded", String(isHidden));
});

/* ---------- Toast ---------- */
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.setAttribute("data-show", "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.removeAttribute("data-show"), 1800);
}

/* ---------- Checkout / WhatsApp ---------- */
const checkoutBtn = document.getElementById("checkoutBtn");
const custName = document.getElementById("custName");
const custPhone = document.getElementById("custPhone");
const custAddress = document.getElementById("custAddress");
const custNotes = document.getElementById("custNotes");
const formError = document.getElementById("formError");

checkoutBtn.addEventListener("click", () => {
  const entries = cartEntries();
  if (entries.length === 0) {
    showToast("سلتك فارغة");
    return;
  }

  const name = custName.value.trim();
  const phone = custPhone.value.trim();
  const address = custAddress.value.trim();
  const notes = custNotes.value.trim();

  if (!name || !phone || !address) {
    formError.hidden = false;
    closeCart();
    document.getElementById("checkoutForm").scrollIntoView({ behavior: "smooth", block: "center" });
    custName.focus();
    return;
  }
  formError.hidden = true;

  const itemsTotal = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);
  const grandTotal = itemsTotal + DELIVERY_FEE;

  const itemsList = entries
    .map((e) => `- ${e.item.name} × ${e.qty} = ${fmt(e.item.price * e.qty)}`)
    .join("\n");

  let message = "الطلب الجديد من مطعم سوشي باتو\n";
  message += `الزبون: ${name}\n`;
  message += `الهاتف: ${phone}\n`;
  message += `العنوان: ${address}\n`;
  if (notes) message += `ملاحظات: ${notes}\n`;
  message += `التفاصيل:\n${itemsList}\n`;
  message += `سعر الأكلات: ${fmt(itemsTotal)}\n`;
  message += `التوصيل: ${fmt(DELIVERY_FEE)}\n`;
  message += `المجموع الكلي: ${fmt(grandTotal)}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
});

/* ---------- Init ---------- */
renderMenu();
renderCart();
