const fmt = (n) => "Rs. " + n.toLocaleString("en-US");
const byId = (id) => document.getElementById(id);

let bag = [];
try {
  bag = JSON.parse(localStorage.getItem("mehfil_bag")) || [];
} catch (error) {
  bag = [];
}

function saveBag() {
  localStorage.setItem("mehfil_bag", JSON.stringify(bag));
  renderBag();
}

function addToBag(name, price) {
  const found = bag.find((item) => item.name === name);
  if (found) found.qty++;
  else bag.push({ name: name, price: price, qty: 1 });
  byId("bag-msg").textContent = "";
  saveBag();
  toggleBag(true);
}

function renderBag() {
  byId("bag-count").textContent = bag.reduce((n, item) => n + item.qty, 0);
  byId("bag-items").innerHTML = bag.length
    ? bag
        .map(
          (item, index) =>
            `<div class="bag-item"><span>${item.qty} × ${item.name}</span><span>${fmt(item.price * item.qty)}</span><button data-remove="${index}">remove</button></div>`,
        )
        .join("")
    : "<p>your chilled crate is empty. mix and match any 4-packs or build a custom bundle to get started.</p>";
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_OVER ? 0 : SHIPPING;
  byId("bag-subtotal").textContent = fmt(subtotal);
  byId("bag-shipping").textContent = shipping === 0 ? "free" : fmt(shipping);
  byId("bag-total").textContent = fmt(subtotal + shipping);
}

function toggleBag(open) {
  byId("bag-drawer").classList.toggle("open", open);
  byId("bag-overlay").classList.toggle("open", open);
}

byId("bag-open").addEventListener("click", () => toggleBag(true));
byId("bag-close").addEventListener("click", () => toggleBag(false));
byId("bag-overlay").addEventListener("click", () => toggleBag(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleBag(false);
});
byId("bag-order").addEventListener("click", () => {
  if (bag.length === 0) return;
  bag = [];
  saveBag();
  byId("bag-msg").textContent = "order confirmed — chilled dispatch scheduled.";
});
byId("bag-items").addEventListener("click", (e) => {
  if (e.target.dataset.remove === undefined) return;
  bag.splice(Number(e.target.dataset.remove), 1);
  saveBag();
});

const flavorGrid = byId("flavor-grid");
if (flavorGrid) {
  let homeType = "bottle";

  function renderFlavors() {
    flavorGrid.innerHTML = FLAVORS.map((f) => {
      const isBottle = homeType === "bottle";
      const price = isBottle ? f.pack : f.can;
      const label = isBottle
        ? "250ml glass bottle · 4-pack"
        : "330ml chilled can";
      return `<article class="flavor-card"><img class="flavor-card-photo" src="images/${f.id}-${homeType}.jpg" alt="${f.name} ${isBottle ? "250ml glass bottle" : "330ml can"}"><h3>${f.name}</h3><p class="flavor-card-note">${f.note}</p><p class="flavor-card-price">${fmt(price)} <span>${label}</span></p><button class="add-btn" data-add="${f.id}">add to bag</button></article>`;
    }).join("");
  }

  flavorGrid.addEventListener("click", (e) => {
    const flavor = FLAVORS.find((f) => f.id === e.target.dataset.add);
    if (!flavor) return;
    const isBottle = homeType === "bottle";
    addToBag(
      flavor.name + (isBottle ? " 4-pack (250ml bottles)" : " 330ml can"),
      isBottle ? flavor.pack : flavor.can,
    );
  });

  document.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".size-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      homeType = btn.dataset.type;
      renderFlavors();
    });
  });

  renderFlavors();
}

const contactForm = byId("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    byId("contact-msg").textContent = "note received — we'll write back soon.";
    contactForm.reset();
  });
}

renderBag();
