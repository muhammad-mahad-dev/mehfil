const SHIPPING = 250;
const FREE_OVER = 3000;
const SUBSCRIBE_DISCOUNT = 0.15;

const BUNDLE_SIZES = [
  { label: "12-pack (3 × 4)", packs: 3, save: 0 },
  { label: "16-pack · save 10%", packs: 4, save: 0.1 },
  { label: "24-pack · save 15%", packs: 6, save: 0.15 },
  { label: "48-pack · save 20%", packs: 12, save: 0.2 },
];

const FLAVORS = [
  {
    id: "falsa-fizz",
    name: "falsa fizz",
    pack: 1650,
    can: 360,
    short: "Tart purple falsa & kala namak.",
    note: "Tart purple falsa berry, kala namak & bright fizz",
  },
  {
    id: "elaichi-rose",
    name: "elaichi rose",
    pack: 1750,
    can: 380,
    short: "Green cardamom & rosewater.",
    note: "Green cardamom pods & choha rosewater",
  },
  {
    id: "imli-ginger",
    name: "imli ginger",
    pack: 1650,
    can: 360,
    short: "Roasted tamarind & ginger.",
    note: "Roasted tamarind, fiery ginger & jaggery",
  },
  {
    id: "nimbu-pudina",
    name: "nimbu pudina",
    pack: 1550,
    can: 340,
    short: "Kagzi lime & garden mint.",
    note: "Kagzi lime, crushed garden mint & sea salt",
  },
  {
    id: "aam-chili",
    name: "aam chili",
    pack: 1680,
    can: 370,
    short: "Sindhri mango & smoked chili.",
    note: "Sindhri mango nectar & smoked red chili",
  },
  {
    id: "jamun-tonic",
    name: "jamun tonic",
    pack: 1780,
    can: 390,
    short: "Purple jamun & wild quinine.",
    note: "Deep purple jamun berry & wild quinine",
  },
  {
    id: "kinnow-saffron",
    name: "kinnow saffron",
    pack: 1820,
    can: 400,
    short: "Sargodha mandarin & Kashmiri saffron.",
    note: "Sargodha mandarin citrus & Kashmiri saffron",
  },
];

const packPrice = (flavor, type) =>
  type === "bottle" ? flavor.pack : flavor.can * 4;
