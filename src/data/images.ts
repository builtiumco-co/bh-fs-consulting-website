import logoImage from "@/assets/bh-fs-consulting-logo.svg";
import headshotImage from "@/assets/bridget pic.webp";
import vegetableProcessingImage from "@/assets/vegetable-processing-plant-upscaled.webp";
import vsbeSealImage from "@/assets/VSBE Program Seal.webp";
import commercialKitchen800 from "@/assets/images/commercial-kitchen-800.asset.json";
import commercialKitchen1600 from "@/assets/images/commercial-kitchen-1600.asset.json";
import foodInspection800 from "@/assets/images/food-inspection-800.asset.json";
import foodInspection1600 from "@/assets/images/food-inspection-1600.asset.json";
import foodLab800 from "@/assets/images/food-lab-800.asset.json";
import foodLab1600 from "@/assets/images/food-lab-1600.asset.json";
import foodProduction800 from "@/assets/images/food-production-800.asset.json";
import foodProduction1600 from "@/assets/images/food-production-1600.asset.json";
import peanuts800 from "@/assets/images/peanuts-800.asset.json";
import peanuts1600 from "@/assets/images/peanuts-1600.asset.json";
import poultryProcessing800 from "@/assets/images/poultry-processing-800.asset.json";
import poultryProcessing1280 from "@/assets/images/poultry-processing-1280.asset.json";
import restaurantTraining800 from "@/assets/images/restaurant-training-800.asset.json";
import restaurantTraining1600 from "@/assets/images/restaurant-training-1600.asset.json";
import sanitationDetail800 from "@/assets/images/sanitation-detail-800.asset.json";
import sanitationDetail1600 from "@/assets/images/sanitation-detail-1600.asset.json";
import sanitationTeam800 from "@/assets/images/sanitation-team-800.asset.json";
import sanitationTeam1600 from "@/assets/images/sanitation-team-1600.asset.json";

export const logo = logoImage;

export type StockImage = {
  src: string;
  srcSet: string;
  alt: string;
  source: string;
  width: number;
  height: number;
};

function stockImage(
  small: { url: string },
  large: { url: string },
  alt: string,
  source: string,
  width = 1600,
  height = 1067,
): StockImage {
  return {
    src: large.url,
    srcSet: `${small.url} 800w, ${large.url} ${width}w`,
    alt,
    source,
    width,
    height,
  };
}

// Temporary photography. Replace these centralized pointers with approved
// client photography when it becomes available.
export const images = {
  poultryProcessing: stockImage(
    poultryProcessing800,
    poultryProcessing1280,
    "Poultry processing worker inspecting chickens on a commercial processing line",
    "https://i.ytimg.com/vi/OZWYW7u11LI/maxresdefault.jpg",
    1280,
    720,
  ),
  restaurantTraining: stockImage(
    restaurantTraining800,
    restaurantTraining1600,
    "Restaurant staff receiving instruction during a food safety training session",
    "https://images.pexels.com/photos/11309656/pexels-photo-11309656.jpeg",
  ),
  peanuts: stockImage(
    peanuts800,
    peanuts1600,
    "Fresh peanuts in their shells after harvest",
    "https://www.visitkennett.com/pages/pages/peanuts.html",
  ),
  headshot: {
    src: headshotImage,
    srcSet: headshotImage,
    alt: "Dr. B. Hagens-Akinde, founder of BH FS Consulting",
    source: "",
    width: 400,
    height: 533,
  },
  vegetableProcessing: {
    src: vegetableProcessingImage,
    srcSet: vegetableProcessingImage,
    alt: "Fresh vegetables moving along a stainless steel food processing and inspection line",
    source: "",
    width: 1600,
    height: 1200,
  },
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
} as const;

export const vsbeSeal = {
  src: vsbeSealImage,
  alt: "Official Veteran-Owned Small Business Enterprise (VSBE) Program seal",
  width: 400,
  height: 400,
} as const;
