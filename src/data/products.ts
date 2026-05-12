import uvcImg1 from "@/assets/ChatGPT Image May 7, 2026, 05_02_21 PM.png";
import uvcImg2 from "@/assets/ChatGPT_Image_May_7_2026_02_26_00_PM.png";
import uvcImg3 from "@/assets/ChatGPT_Image_May_7_2026_02_30_58_PM.png";
import wipesImg from "@/assets/Untitled_Artwork.png";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: number;
  images: string[];
  description: string;
  ingredients: string[];
};

export const products: Product[] = [
  {
    id: "uvc-cleaner",
    name: "Lineo UVC Cleaner",
    tagline: "Deep clean. Dry. Done.",
    price: 349,
    images: [uvcImg1, uvcImg2, uvcImg3],
    description:
      "The Lineo UVC Cleaner uses medical-grade UVC light combined with a built-in drying fan to disinfect and dry your prosthetic liner in a single cycle. No chemicals, no residue — just hospital-level hygiene at home in under 10 minutes.",
    ingredients: [
      "UVC-C lamp (260–280 nm)",
      "Brushless silent drying fan",
      "Medical-grade ABS housing",
      "Anti-microbial silicone insert",
      "USB-C powered",
    ],
  },
  {
    id: "cleaning-wipes",
    name: "Lineo Cleaning Wipes",
    tagline: "Clean liners, anywhere.",
    price: 12,
    images: [wipesImg],
    description:
      "Pocket-sized cleaning wipes designed specifically for prosthetic liners. Skin-safe, fast-drying, and tested for daily use on silicone and gel liners. Perfect for travel, work, and on-the-go freshening up.",
    ingredients: [
      "Purified water (95%)",
      "Plant-derived cleansing agents",
      "Aloe vera extract",
      "Vitamin E",
      "Chamomile extract",
      "Free from alcohol, parabens & fragrance",
    ],
  },
];

export const getProduct = (id: string) =>
  products.find((p) => p.id === id);