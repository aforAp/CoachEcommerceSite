import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "../../..");

function getArg(name, fallback) {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const COUNT = Math.max(1, Number(getArg("--count", process.env.PRODUCT_COUNT || "100000")));
const OUTPUT = path.resolve(projectRoot, getArg("--output", "public/data/products.json"));
const SEED = Number(getArg("--seed", "20261201"));

function seededRandom(seed) {
  let value = seed >>> 0;
  return () => {
    value += 0x6D2B79F5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = seededRandom(SEED);
const pick = (items) => items[Math.floor(random() * items.length)];
const int = (min, max) => Math.floor(random() * (max - min + 1)) + min;
const money = (min, max, step = 1) => Math.round(int(min, max) / step) * step;
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const CATALOG = {
  Bags: {
    subcategories: {
      women: ["Shoulder Bags", "Totes", "Crossbody Bags", "Satchels", "Clutches"],
      men: ["Backpacks", "Tote Bags", "Crossbody Bags", "Messenger Bags", "Shoulder Bags"]
    },
    brands: ["Carrywell", "Nomad Supply", "Field & Form", "Daypack Co", "Wayfarer"],
    adjectives: ["Metro", "Transit", "Utility", "Compact", "Weekender", "Explorer"],
    colors: ["Black", "Brown", "Tan", "Navy", "Olive", "Cream"],
    sizes: ["Small", "Medium", "Large"],
    price: [799, 12999]
  },
  Wallets: {
    subcategories: {
      women: ["Wallets", "Card Cases", "Wristlets", "Zip-Around Wallets"],
      men: ["Wallets", "Card Cases", "Billfolds", "Money Clips"]
    },
    brands: ["Carrywell", "Nomad Supply", "Field & Form", "Daypack Co", "Wayfarer"],
    adjectives: ["Compact", "Heritage", "Essential", "Signature", "Slim", "Classic"],
    colors: ["Black", "Brown", "Silver", "Gold", "Blue", "Tan"],
    sizes: ["One Size"],
    price: [249, 8999]
  },
  Clothing: {
    subcategories: {
      women: ["Tops", "Dresses", "Jeans", "Jackets and Outerwear", "Sweaters"],
      men: ["Tops", "Bottoms", "Jackets and Outerwear", "Sweaters", "Shirts"]
    },
    brands: ["Threadline", "Common Form", "Northstar Apparel", "Mode Foundry", "Daywear"],
    adjectives: ["Essential", "Relaxed", "Classic", "Modern", "Studio", "Weekend", "Everyday", "Heritage"],
    colors: ["Black", "White", "Navy", "Red", "Blue", "Grey", "Olive", "Cream"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    price: [399, 5999]
  },
  Shoes: {
    subcategories: {
      women: ["Sneakers", "Sandals", "Flats", "Boots", "Loafers"],
      men: ["Sneakers", "Loafers", "Boots", "Casual Shoes"]
    },
    brands: ["Northstar", "StrideLab", "Urban Pace", "AeroForm", "Everyday Athletics"],
    adjectives: ["Velocity", "Cloud", "Motion", "Flex", "Summit", "Pulse", "Core", "Aero"],
    colors: ["Black", "White", "Red", "Blue", "Grey", "Olive", "Tan"],
    sizes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
    price: [1499, 10999]
  },
  Accessories: {
    subcategories: {
      women: ["Belts", "Sunglasses", "Watches", "Hats", "Scarves"],
      men: ["Belts", "Sunglasses", "Watches", "Hats"]
    },
    brands: ["Forma", "Minute House", "Northstar", "Modern Utility", "Good Objects"],
    adjectives: ["Minimal", "Heritage", "Daily", "Signature", "Essential", "Studio"],
    colors: ["Black", "Brown", "Silver", "Gold", "Blue", "Tan"],
    sizes: ["One Size"],
    price: [249, 8999]
  }
};

// Curated Unsplash CDN image pools. These are sample/editorial photos, not verified SKU photography.
// For production, replace these with your own licensed catalog images or connect an image provider.
const IMAGE_POOLS = {
  Shoes: {
    Black: ["photo-1495555961986-6d4c1ecb7be3", "photo-1542291026-7eec264c27ff"],
    White: ["photo-1600185365483-26d7a4cc7519", "photo-1608231387042-66d1773070a5"],
    Red: ["photo-1542291026-7eec264c27ff", "photo-1552346154-21d32810aba3"],
    Blue: ["photo-1552346154-21d32810aba3", "photo-1460353581641-37baddab0fa2"],
    Grey: ["photo-1460353581641-37baddab0fa2", "photo-1552346154-21d32810aba3"],
    Olive: ["photo-1495555961986-6d4c1ecb7be3", "photo-1460353581641-37baddab0fa2"],
    Tan: ["photo-1600185365483-26d7a4cc7519", "photo-1608231387042-66d1773070a5"]
  },
  Clothing: {
    Black: ["photo-1521572163474-6864f9cf17ab", "photo-1529139574466-a303027c1d8b"],
    White: ["photo-1521572163474-6864f9cf17ab", "photo-1503342217505-b0a15ec3261c"],
    Navy: ["photo-1529139574466-a303027c1d8b", "photo-1515886657613-9f3515b0c78f"],
    Red: ["photo-1566206091558-7f218b696731", "photo-1503342217505-b0a15ec3261c"],
    Blue: ["photo-1529139574466-a303027c1d8b", "photo-1515886657613-9f3515b0c78f"],
    Grey: ["photo-1503342217505-b0a15ec3261c", "photo-1521572163474-6864f9cf17ab"],
    Olive: ["photo-1503342217505-b0a15ec3261c", "photo-1515886657613-9f3515b0c78f"],
    Cream: ["photo-1503342217505-b0a15ec3261c", "photo-1521572163474-6864f9cf17ab"]
  },
  Bags: {
    Black: ["photo-1553062407-98eeb64c6a62", "photo-1584917865442-de89df76afd3"],
    Brown: ["photo-1548036328-c9fa89d128fa", "photo-1584917865442-de89df76afd3"],
    Tan: ["photo-1548036328-c9fa89d128fa", "photo-1553062407-98eeb64c6a62"],
    Navy: ["photo-1553062407-98eeb64c6a62", "photo-1584917865442-de89df76afd3"],
    Olive: ["photo-1553062407-98eeb64c6a62", "photo-1548036328-c9fa89d128fa"],
    Cream: ["photo-1584917865442-de89df76afd3", "photo-1548036328-c9fa89d128fa"]
  },
  Accessories: {
    Black: ["photo-1523275335684-37898b6baf30", "photo-1524592094714-0f0654e20314"],
    Brown: ["photo-1524592094714-0f0654e20314", "photo-1523275335684-37898b6baf30"],
    Silver: ["photo-1523275335684-37898b6baf30", "photo-1524592094714-0f0654e20314"],
    Gold: ["photo-1524592094714-0f0654e20314", "photo-1523275335684-37898b6baf30"],
    Blue: ["photo-1523275335684-37898b6baf30", "photo-1524592094714-0f0654e20314"],
    Tan: ["photo-1524592094714-0f0654e20314", "photo-1523275335684-37898b6baf30"]
  },
  Home: {
    White: ["photo-1494438639946-1ebd1d20bf85", "photo-1490312278390-ab64016e0aa9"],
    Black: ["photo-1490312278390-ab64016e0aa9", "photo-1494438639946-1ebd1d20bf85"],
    Terracotta: ["photo-1490312278390-ab64016e0aa9", "photo-1494438639946-1ebd1d20bf85"],
    Sage: ["photo-1494438639946-1ebd1d20bf85", "photo-1490312278390-ab64016e0aa9"],
    Sand: ["photo-1494438639946-1ebd1d20bf85", "photo-1490312278390-ab64016e0aa9"],
    Grey: ["photo-1490312278390-ab64016e0aa9", "photo-1494438639946-1ebd1d20bf85"]
  },
  Electronics: {
    Black: ["photo-1505740420928-5e560c06d30e", "photo-1583394838336-acd977736f90"],
    White: ["photo-1505740420928-5e560c06d30e", "photo-1583394838336-acd977736f90"],
    Silver: ["photo-1583394838336-acd977736f90", "photo-1505740420928-5e560c06d30e"],
    Blue: ["photo-1505740420928-5e560c06d30e", "photo-1583394838336-acd977736f90"],
    Graphite: ["photo-1583394838336-acd977736f90", "photo-1505740420928-5e560c06d30e"]
  }
};

function imageUrl(photoId, width = 1000) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=82`;
}

function buildProduct(index) {
  const gender = index % 2 === 1 ? "women" : "men";
  const categories = Object.keys(CATALOG);
  const category = categories[Math.floor((index - 1) / 2) % categories.length];
  const config = CATALOG[category];
  const subcategory = pick(config.subcategories[gender]);
  const adjective = pick(config.adjectives);
  const brand = pick(config.brands);
  const model = `${adjective} ${subcategory}`;
  const id = `PRD-${String(index).padStart(6, "0")}`;
  const basePrice = money(config.price[0], config.price[1], 10);
  const colorCount = int(3, Math.min(5, config.colors.length));
  const chosenColors = [...config.colors].sort(() => random() - 0.5).slice(0, colorCount);

  const variants = chosenColors.map((color, variantIndex) => {
    const imageCategory = category === "Wallets" ? "Accessories" : category;
    const pool = IMAGE_POOLS[imageCategory][color] || IMAGE_POOLS[imageCategory][config.colors[0]];
    const gallery = pool.map((photoId) => imageUrl(photoId));
    return {
      id: `${id}-V${variantIndex + 1}`,
      sku: `${id}-${slug(color).toUpperCase()}`,
      color,
      colorHex: ({
        Black: "#171717", White: "#F5F5F4", Red: "#C62828", Blue: "#2457A7",
        Grey: "#858585", Olive: "#68734B", Tan: "#B98A5B", Navy: "#17284D",
        Brown: "#795548", Cream: "#E9DFC9", Silver: "#BFC4CA", Gold: "#C6A04A",
        Terracotta: "#B85D45", Sage: "#A3AE91", Sand: "#D7C5A6", Graphite: "#45484D"
      })[color] || "#999999",
      sizes: config.sizes,
      stock: int(0, 85),
      images: gallery
    };
  });

  return {
    id,
    slug: `${slug(model)}-${index}`,
    name: model,
    gender,
    brand,
    category,
    subcategory,
    description: `${brand} ${model.toLowerCase()} designed with a focus on everyday style, comfort and practical use. Check the available colours, sizes and product gallery.`,
    price: basePrice,
    currency: "INR",
    compareAtPrice: Math.round(basePrice * (1 + int(10, 35) / 100)),
    rating: Number((3.5 + random() * 1.5).toFixed(1)),
    reviewCount: int(0, 3200),
    tags: [slug(category), slug(subcategory), slug(brand)],
    variants,
    createdAt: new Date(Date.UTC(2024 + int(0, 2), int(0, 11), int(1, 27))).toISOString()
  };
}

async function main() {
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  const stream = fs.createWriteStream(OUTPUT, { encoding: "utf8" });
  stream.write("[");
  for (let i = 1; i <= COUNT; i++) {
    const product = buildProduct(i);
    if (i > 1) stream.write(",");
    if (!stream.write(JSON.stringify(product))) {
      await new Promise((resolve) => stream.once("drain", resolve));
    }
    if (i % 10000 === 0 || i === COUNT) {
      console.log(`Generated ${i.toLocaleString()} / ${COUNT.toLocaleString()} products`);
    }
  }
  stream.end("]");
  await new Promise((resolve, reject) => {
    stream.once("finish", resolve);
    stream.once("error", reject);
  });
  console.log(`\nDone: ${OUTPUT}`);
  console.log("Note: this creates synthetic product data and references curated sample photos.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
