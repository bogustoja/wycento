import type { MetadataRoute } from "next";

const BASE = "https://wycento.app";

// Data ręczna: zmieniaj ją TYLKO gdy faktycznie zmieniasz treść stron.
// `new Date()` ustawiało datę builda przy każdym deployu — Google przestaje wtedy ufać lastmod.
const UPDATED = new Date("2026-11-24");

const CHANGED = new Date("2026-12-24");
const CHANGED_PATHS = ["/wycena-remontu-poznan", "/wycena-remontu-lodz", "/wycena-remontu-katowice", "/wycena-remontu-warszawa", "/wycena-remontu-krakow", "/wycena-remontu-wroclaw", "/wycena-remontu-gdansk", "/en/renovation-cost-calculator", "/en/bathroom-renovation-cost", "/en/kitchen-renovation-cost", "/dla-ekip", "/ile-kosztuje-remont-mieszkania", "/ile-kosztuje-wykonczenie-mieszkania", "/cennik-uslug-remontowych", "/regulamin", "/prywatnosc", "/en", "/en/terms", "/en/privacy"];

const PATHS = [
  "",
  "/kalkulator-remontu",
  "/dla-ekip",
  "/ile-kosztuje-remont-lazienki",
  "/ile-kosztuje-remont-kuchni",
  "/wycena-remontu-pokoju",
  "/wycena-remontu-warszawa",
  "/wycena-remontu-krakow",
  "/ile-kosztuje-remont-mieszkania",
  "/ile-kosztuje-wykonczenie-mieszkania",
  "/cennik-uslug-remontowych",
  "/wycena-remontu-wroclaw",
  "/wycena-remontu-gdansk",
  "/wycena-remontu-poznan",
  "/wycena-remontu-lodz",
  "/wycena-remontu-katowice",
  "/en",
  "/en/renovation-cost-calculator",
  "/en/bathroom-renovation-cost",
  "/en/kitchen-renovation-cost",
  "/en/terms",
  "/en/privacy",
  "/regulamin",
  "/prywatnosc",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: BASE + path,
    lastModified: CHANGED_PATHS.includes(path) ? CHANGED : UPDATED,
  }));
}
