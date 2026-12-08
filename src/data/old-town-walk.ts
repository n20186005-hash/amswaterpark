import { nearbyPath } from "./nearby";

export const oldTownStops = ["museum-benteng-heritage", "boen-tek-bio", "pasar-lama", "cisadane-walk"];

export function oldTownWalkPath(lang: "id" | "en") {
  return nearbyPath(lang, lang === "id" ? "rute-jalan-kaki-kota-lama-tangerang" : "tangerang-old-town-walk");
}

export const oldTownWalkTitle = {
  id: "Rute Jalan Kaki Setengah Hari di Kota Lama Tangerang",
  en: "Tangerang Old Town Half-Day Walking Route"
};
