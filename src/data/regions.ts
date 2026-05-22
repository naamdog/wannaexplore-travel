export type Region = {
  id: "north" | "central" | "south";
  name: string;
  blurb: string;
  highlights: string[];
  bestFor: string[];
  daysRecommended: string;
  image: string;
  imageAlt: string;
};

export const regions: Region[] = [
  {
    id: "north",
    name: "Northern Vietnam",
    blurb:
      "Limestone karsts in Ha Long Bay, terraced rice fields in Sapa, and the soul of the country in Hanoi's Old Quarter.",
    highlights: ["Hanoi", "Ha Long Bay", "Sapa", "Ninh Binh", "Mai Chau"],
    bestFor: ["First-time visitors", "Culture lovers", "Trekkers"],
    daysRecommended: "5–7 days",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Limestone karsts rising from emerald water in Ha Long Bay at sunrise",
  },
  {
    id: "central",
    name: "Central Vietnam",
    blurb:
      "Lantern-lit Hoi An, the imperial city of Hue, dragon bridges in Da Nang, and beach mornings on the Cham Coast.",
    highlights: ["Hoi An", "Hue", "Da Nang", "Phong Nha caves", "My Son"],
    bestFor: ["Honeymooners", "Foodies", "History buffs"],
    daysRecommended: "4–6 days",
    image:
      "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Glowing silk lanterns over Hoi An's ancient town at dusk",
  },
  {
    id: "south",
    name: "Southern Vietnam",
    blurb:
      "Saigon's energy, Mekong floating markets, and tropical beach days on Phu Quoc and Con Dao.",
    highlights: ["Ho Chi Minh City", "Mekong Delta", "Phu Quoc", "Cu Chi", "Con Dao"],
    bestFor: ["Families", "Beach lovers", "Repeat visitors"],
    daysRecommended: "4–6 days",
    image:
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Wooden boats at sunrise on Cai Rang floating market in the Mekong Delta",
  },
];
