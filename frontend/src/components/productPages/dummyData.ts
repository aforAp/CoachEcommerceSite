export interface DummyColorPalette {
  name: string;
  hex: string;

  images: string[];
}

export interface DummyProduct {
  id: string;
  name: string;
  price: number;
  colorPalettes: DummyColorPalette[];
}

const imageUrl = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&q=80`;

const products: DummyProduct[] = [
  {
    id: "DUMMY-BAG-001",
    name: "Studio Leather Tote",
     price: 295.00,
    colorPalettes: [
      {
        name: "Black",
        hex: "#171717",
       
        images: [
          imageUrl("photo-1553062407-98eeb64c6a62"),
          imageUrl("photo-1590874103328-eac38a683ce7"),
          imageUrl("photo-1591561954557-26941169b49e"),
        ],
      },
      {
        name: "Brown",
        hex: "#795548",
        images: [
          imageUrl("photo-1548036328-c9fa89d128fa"),
          imageUrl("photo-1584917865442-de89df76afd3"),
          imageUrl("photo-1591561954557-26941169b49e"),
        ],
      },
      {
        name: "Tan",
        hex: "#B98A5B",
        images: [
          imageUrl("photo-1564422170194-896b89110ef8"),
          imageUrl("photo-1553062407-98eeb64c6a62"),
          imageUrl("photo-1548036328-c9fa89d128fa"),
        ],
      },
    ],
  },
  {
    id: "DUMMY-SHOE-001",
    name: "Everyday Runner",
     price: 295.00,
    colorPalettes: [
      {
        name: "Black",
        hex: "#171717",
        images: [
          imageUrl("photo-1495555961986-6d4c1ecb7be3"),
          imageUrl("photo-1542291026-7eec264c27ff"),
          imageUrl("photo-1515955656352-a1fa3ffcd111"),
        ],
      },
      {
        name: "White",
        hex: "#F5F5F4",
        images: [
          imageUrl("photo-1600185365483-26d7a4cc7519"),
          imageUrl("photo-1608231387042-66d1773070a5"),
          imageUrl("photo-1551107696-a4b0c5a0d9a2"),
        ],
      },
      {
        name: "Red",
        hex: "#C62828",
        images: [
          imageUrl("photo-1552346154-21d32810aba3"),
          imageUrl("photo-1460353581641-37baddab0fa2"),
          imageUrl("photo-1542291026-7eec264c27ff"),
        ],
      },
    ],
  },
  {
    id: "DUMMY-CLOTHING-001",
    name: "Essential Cotton Tee",
     price: 295.00,
    colorPalettes: [
      {
        name: "Black",
        hex: "#171717",
        images: [
          imageUrl("photo-1521572163474-6864f9cf17ab"),
          imageUrl("photo-1529139574466-a303027c1d8b"),
          imageUrl("photo-1503342217505-b0a15ec3261c"),
        ],
      },
      {
        name: "White",
        hex: "#F5F5F4",
        images: [
          imageUrl("photo-1503342217505-b0a15ec3261c"),
          imageUrl("photo-1515886657613-9f3515b0c78f"),
          imageUrl("photo-1521572163474-6864f9cf17ab"),
        ],
      },
      {
        name: "Navy",
        hex: "#17284D",
        images: [
          imageUrl("photo-1566206091558-7f218b696731"),
          imageUrl("photo-1529139574466-a303027c1d8b"),
          imageUrl("photo-1515886657613-9f3515b0c78f"),
        ],
      },
    ],
  },
  {
    id: "DUMMY-WATCH-001",
    name: "Signature Analog Watch",
     price: 295.00,
    colorPalettes: [
      {
        name: "Black",
        hex: "#171717",
        images: [
          imageUrl("photo-1523275335684-37898b6baf30"),
          imageUrl("photo-1524592094714-0f0654e20314"),
          imageUrl("photo-1508685096489-7aacd43bd3b1"),
        ],
      },
      {
        name: "Silver",
        hex: "#BFC4CA",
        images: [
          imageUrl("photo-1524592094714-0f0654e20314"),
          imageUrl("photo-1508685096489-7aacd43bd3b1"),
          imageUrl("photo-1524805444758-089113d48a6d"),
        ],
      },
      {
        name: "Gold",
        hex: "#C6A04A",
        images: [
          imageUrl("photo-1524805444758-089113d48a6d"),
          imageUrl("photo-1523275335684-37898b6baf30"),
          imageUrl("photo-1434056886845-dac89ffe9b56"),
        ],
      },
    ],
  },
];

const STYLES_PER_PRODUCT = 50;

export const dummyData: DummyProduct[] = Array.from(
  { length: STYLES_PER_PRODUCT },
  (_, styleIndex) => {
    const styleNumber = styleIndex + 1;

    return products.map((product) => ({
      ...product,
      id: `${product.id.replace(/-\d+$/, "")}-${String(styleNumber).padStart(3, "0")}`,
      name: styleNumber === 1 ? product.name : `${product.name} ${styleNumber}`,
      colorPalettes: product.colorPalettes.map((palette) => ({
        ...palette,
        images: [...palette.images],
      })),
    }));
  },
).flat();
