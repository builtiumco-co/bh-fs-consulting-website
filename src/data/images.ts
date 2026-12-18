import logoAsset from "@/assets/bh-fs-logo.asset.json";
import commercialKitchen800 from "@/assets/images/commercial-kitchen-800.asset.json";
import commercialKitchen1600 from "@/assets/images/commercial-kitchen-1600.asset.json";
import foodInspection800 from "@/assets/images/food-inspection-800.asset.json";
import foodInspection1600 from "@/assets/images/food-inspection-1600.asset.json";
import foodLab800 from "@/assets/images/food-lab-800.asset.json";
import foodLab1600 from "@/assets/images/food-lab-1600.asset.json";
import foodProduction800 from "@/assets/images/food-production-800.asset.json";
import foodProduction1600 from "@/assets/images/food-production-1600.asset.json";
import sanitationDetail800 from "@/assets/images/sanitation-detail-800.asset.json";
import sanitationDetail1600 from "@/assets/images/sanitation-detail-1600.asset.json";
import sanitationTeam800 from "@/assets/images/sanitation-team-800.asset.json";
import sanitationTeam1600 from "@/assets/images/sanitation-team-1600.asset.json";
import stockExecutive800 from "@/assets/images/stock-executive-800.asset.json";
import stockExecutive1600 from "@/assets/images/stock-executive-1600.asset.json";

export const logo = logoAsset.url;

export type StockImage = {
  src: string;
  srcSet: string;
  alt: string;
  source: string;
};

function stockImage(
  small: { url: string },
  large: { url: string },
  alt: string,
  source: string,
): StockImage {
  return {
    src: large.url,
    srcSet: `${small.url} 800w, ${large.url} 1600w`,
    alt,
    source,
  };
}

// Temporary, freely licensed Pexels photography. Replace these centralized
// pointers with approved client photography when it becomes available.
export const images = {
  foodProduction: stockImage(
    foodProduction800,
    foodProduction1600,
    "Food production specialists in protective clothing checking tomatoes on a modern processing line",
    "https://www.pexels.com/photo/women-sorting-tomatoes-on-a-production-line-8877381/",
  ),
  foodLab: stockImage(
    foodLab800,
    foodLab1600,
    "Food science specialist examining grain samples with laboratory sieves",
    "https://www.pexels.com/photo/woman-looking-through-grains-in-a-sieve-11048743/",
  ),
  foodInspection: stockImage(
    foodInspection800,
    foodInspection1600,
    "Food facility worker in protective gloves inspecting cheese rounds during production",
    "https://www.pexels.com/photo/person-in-gloves-working-with-matured-cheese-5953760/",
  ),
  commercialKitchen: stockImage(
    commercialKitchen800,
    commercialKitchen1600,
    "Food handlers in white coats and hair nets working at a stainless steel preparation station",
    "https://www.pexels.com/photo/women-wearing-white-coats-and-hair-nets-3869173/",
  ),
  sanitationTeam: stockImage(
    sanitationTeam800,
    sanitationTeam1600,
    "Professional cleaning team vacuuming and sanitizing a commercial interior",
    "https://www.pexels.com/photo/people-cleaning-the-room-6196692/",
  ),
  sanitationDetail: stockImage(
    sanitationDetail800,
    sanitationDetail1600,
    "Protective-gloved sanitation specialist wiping a stainless steel sink and fixtures",
    "https://www.pexels.com/photo/person-in-latex-gloves-cleaning-washbasin-4098885/",
  ),
  stockExecutive: stockImage(
    stockExecutive800,
    stockExecutive1600,
    "Temporary stock portrait of a professional woman in business attire; not Dr. B. Hagens",
    "https://www.pexels.com/photo/portrait-of-a-woman-in-a-blazer-posing-with-her-arms-crossed-9304685/",
  ),
} as const;
