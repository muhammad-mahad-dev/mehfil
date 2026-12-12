let bundleType = "bottle";
let sizeIndex = 0;
let buyMode = "once";
const counts = {};
FLAVORS.forEach((f) => (counts[f.id] = 0));

const pickedTotal = () => Object.values(counts).reduce((a, b) => a + b, 0);

function bundleMoney() {
  const size = BUNDLE_SIZES[sizeIndex];
  const subtotal = FLAVORS.reduce(
    (sum, f) => sum + packPrice(f, bundleType) * counts[f.id],
    0,
  );
  const afterBundle = subtotal - Math.round(subtotal * size.save);
  const subscribed = Math.round(afterBundle * (1 - SUBSCRIBE_DISCOUNT));
  const total = buyMode === "sub" ? subscribed : afterBundle;
  return { size, subtotal, afterBundle, subscribed, total };
}

function renderBundle() {
  const money = bundleMoney();
  const target = money.size.packs;
  const picked = pickedTotal();
  const remaining = target - picked;

  byId("bundle-sizes").innerHTML = BUNDLE_SIZES.map(
    (s, i) =>
      `<button class="size-btn ${i === sizeIndex ? "active" : ""}" data-size="${i}">${s.label}</button>`,
  ).join("");

  byId("bundle-list").innerHTML = FLAVORS.map(
    (f) =>
      `<div class="bundle-row"><img class="bundle-row-photo" src="images/${f.id}-${bundleType}.jpg" alt="${f.name}"><div class="bundle-row-text"><h3>${f.name}</h3><p>${fmt(packPrice(f, bundleType))} · 4-pack</p><p>${f.short}</p></div><div class="bundle-row-count"><button data-act="remove" data-id="${f.id}" aria-label="remove one ${f.name} 4-pack">−</button><b>${counts[f.id]}</b><button data-act="add" data-id="${f.id}" aria-label="add one ${f.name} 4-pack">+</button></div></div>`,
  ).join("");

  byId("bundle-title").textContent = "your " + target * 4 + "-pack bundle";
  byId("bundle-progress").textContent =
    remaining > 0
      ? "pick " +
        remaining +
        " more 4-pack" +
        (remaining === 1 ? "" : "s") +
        " to complete"
      : "bundle complete";
  byId("bundle-count").textContent = picked + " / " + target;
  byId("price-once").textContent = fmt(money.afterBundle);
  byId("price-sub").textContent = fmt(money.subscribed);
  byId("bundle-savings").textContent = "-" + fmt(money.subtotal - money.total);
  byId("bundle-total").textContent = fmt(money.total);
  byId("bundle-cadence").disabled = buyMode !== "sub";
  byId("bundle-add").disabled = remaining !== 0;
}

byId("bundle-list").addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  if (
    e.target.dataset.act === "add" &&
    pickedTotal() < BUNDLE_SIZES[sizeIndex].packs
  )
    counts[id]++;
  if (e.target.dataset.act === "remove" && counts[id] > 0) counts[id]--;
  renderBundle();
});

byId("bundle-sizes").addEventListener("click", (e) => {
  if (e.target.dataset.size === undefined) return;
  sizeIndex = Number(e.target.dataset.size);
  if (pickedTotal() > BUNDLE_SIZES[sizeIndex].packs)
    FLAVORS.forEach((f) => (counts[f.id] = 0));
  renderBundle();
});

document.querySelectorAll("[data-type]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll("[data-type]")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    bundleType = btn.dataset.type;
    renderBundle();
  });
});

document.querySelectorAll("input[name='buy']").forEach((radio) => {
  radio.addEventListener("change", () => {
    buyMode = radio.value;
    renderBundle();
  });
});

byId("bundle-add").addEventListener("click", () => {
  const money = bundleMoney();
  const cadence = byId("bundle-cadence").value;
  const kind = bundleType === "bottle" ? "250ml bottles" : "330ml cans";
  const name =
    money.size.packs * 4 +
    "-pack bundle (" +
    kind +
    ")" +
    (buyMode === "sub" ? " · every " + cadence : "");
  addToBag(name, money.total);
  FLAVORS.forEach((f) => (counts[f.id] = 0));
  renderBundle();
});

renderBundle();
