import indonesian from "./nearby-guide-id.tsv?raw";
import english from "./nearby-guide-en.tsv?raw";

function parseGuides(raw: string) {
  return Object.fromEntries(raw.trim().split("\n").map((line) => {
    const [slug, features, walk, photo, question, answer] = line.split("|");
    return [slug, { features, walk, photo, question, answer }];
  }));
}

export const nearbyEditorial = { id: parseGuides(indonesian), en: parseGuides(english) };

const cityParks = {
  name: "Dinas Kebudayaan dan Pariwisata Kota Tangerang",
  source: "https://disbudpar.tangerangkota.go.id/assets/uploads/informationpublic_20250124_1737692816.pdf#page=40"
};
const southParks = {
  name: "Pemerintah Kota Tangerang Selatan",
  source: "https://disdukcapil.tangerangselatankota.go.id/uploads/informasi_lain/Rencana_Kerja_Pemerintah_Daerah_Tahun_2024.pdf#page=105"
};

export const management: Record<string, { name: string; source: string }> = {
  "museum-benteng-heritage": { name: "Yayasan Benteng Heritage", source: "https://bentengheritage.com/contact/" },
  "alun-alun-ahmad-yani": { name: "Dispora Kota Tangerang", source: "https://tangerangkota.go.id/berita/detail/34851/jaga-kenyamanan-pengunjung-pemkot-tangerang-lakukan-perawatan-alun-alun-kota-tangerang" },
  "cisadane-walk": { name: "Pemerintah Kota Tangerang", source: "https://tamankita.tangerangkota.go.id/taman/detail/TMTTNG41" },
  "taman-potret": { ...cityParks, source: "https://tamankita.tangerangkota.go.id/sitante/kategori_taman/taman_id/844" },
  "taman-gajah-tunggal": { ...cityParks, source: "https://tamankita.tangerangkota.go.id/sitante/kategori_taman/taman_id/852" },
  "taman-elektrik": cityParks,
  "taman-pramuka": cityParks,
  "taman-kota-1-bsd": southParks,
  "taman-kota-2-bsd": southParks,
  "boen-san-bio": { name: "Yayasan Vihara Nimmala", source: "https://tangerangkota.go.id/berita/detail/45865/melihat-lebih-dekat-boen-san-bio-vihara-warisan-leluhur-tionghoa-di-kota-tangerang" }
};

export const detailPhotos: Record<string, { source: string; id: string; en: string }> = {
  "museum-benteng-heritage": {
    source: "https://www.eviindrawanto.com/2014/12/pasar-lama-tangerang-yang-unik/",
    id: "Fasad rumah toko Museum Benteng Heritage di Jalan Cilame",
    en: "Benteng Heritage Museum’s shophouse facade on Jalan Cilame"
  },
  "boen-tek-bio": {
    source: "https://travel.kompas.com/read/2023/01/18/093810227/sejarah-kelenteng-tertua-di-tangerang-boen-tek-bio-sejak-1684?page=all",
    id: "Pintu masuk dan atap Klenteng Boen Tek Bio",
    en: "Entrance and roof of Boen Tek Bio Temple"
  },
  "cisadane-walk": {
    source: "https://travel.detik.com/cerita-perjalanan/d-8196916/cisadane-walk-tempat-favorit-pengunjung-untuk-bersantai",
    id: "Penanda warna-warni Cisadane Walk di Jalan Benteng Jaya",
    en: "Colourful Cisadane Walk sign on Jalan Benteng Jaya"
  },
  "masjid-al-azhom": {
    source: "https://galamedia.pikiran-rakyat.com/pariwisata/pr-356566663/7-rekomendasi-wisata-kota-tangerang-saat-lebaran-bersama-keluarga-dan-kuliner-jajanan-yang-enak",
    id: "Kubah biru dan menara Masjid Raya Al-A’zhom dari udara",
    en: "Aerial view of the blue domes and minarets of Masjid Raya Al-A’zhom"
  }
};
