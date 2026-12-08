import raw from "./nearby.tsv?raw";
import metadata from "./nearby-sources.json";

type Language = "id" | "en";
type Group = "old" | "civic" | "cityparks" | "west" | "south" | "coast";
type Access = "ticket" | "public" | "event" | "worship" | "market";

interface Sources {
  image: string;
  credit: string;
  source: string;
  mapPlaceId?: string;
  mapUrl?: string;
  review?: { score: number; count: number; provider: string; url: string; date: string };
}

export const groupNames: Record<Group, Record<Language, string>> = {
  old: { id: "Pasar Lama dan Cisadane", en: "Old Town and the Cisadane" },
  civic: { id: "Pusat Kota Tangerang", en: "Central Tangerang" },
  cityparks: { id: "Cikokol, Babakan dan Cipondoh", en: "Cikokol, Babakan and Cipondoh" },
  west: { id: "Pasar Kemis dan Tangerang barat", en: "Pasar Kemis and western Tangerang" },
  south: { id: "Gading Serpong, BSD dan Ciputat", en: "Gading Serpong, BSD and Ciputat" },
  coast: { id: "Pesisir Kabupaten Tangerang", en: "Tangerang Regency coast" }
};

export const nearby = raw.trim().split("\n").map((line) => {
  const [slug, name, group, address, access, operator, idIntro, enIntro, idRoute, enRoute, idTip, enTip] = line.split("|");
  const sources = (metadata as Record<string, Sources>)[slug];
  const mapQuery = new URLSearchParams({ api: "1", query: `${name}, ${address}, Banten, Indonesia` });
  if (sources.mapPlaceId) mapQuery.set("query_place_id", sources.mapPlaceId);
  return {
    slug, name, group: group as Group, address, access: access as Access, operator, sources,
    photo: `/nearby/${slug}.webp`,
    map: sources.mapUrl ?? `https://www.google.com/maps/search/?${mapQuery}`,
    body: { id: { intro: idIntro, route: idRoute, tip: idTip }, en: { intro: enIntro, route: enRoute, tip: enTip } }
  };
});

export type NearbyPlace = (typeof nearby)[number];

export function nearbyPath(lang: Language, slug?: string) {
  return `${lang === "id" ? "/sekitar/" : "/en/nearby/"}${slug ? `${slug}/` : ""}`;
}

export const accessNotes: Record<Access, Record<Language, { hours: string; admission: string; practical: string }>> = {
  ticket: {
    id: { hours: "Lihat jadwal di sumber kunjungan sebelum memilih tanggal.", admission: "Siapkan tiket masuk dan cek biaya wahana atau sesi tambahan.", practical: "Tentukan titik temu di dekat pintu keluar sebelum rombongan berpencar." },
    en: { hours: "Check the visitor source for opening times before choosing a date.", admission: "Budget for admission and check for separate activity or session fees.", practical: "Agree on a meeting point near the exit before splitting up." }
  },
  public: {
    id: { hours: "Rencanakan jalan santai pada siang atau sore hari dan ikuti jam di pintu masuk.", admission: "Cek biaya parkir atau layanan terpisah yang ingin digunakan.", practical: "Bawa air minum dan siapkan titik jemput yang mudah dikenali." },
    en: { hours: "Plan a daylight walk and follow any posted gate hours.", admission: "Check parking fees or charges for any separate services you plan to use.", practical: "Bring drinking water and choose an easy-to-find pickup point." }
  },
  event: {
    id: { hours: "Lihat agenda dan akses hari kunjungan melalui sumber setempat.", admission: "Tanyakan ketentuan tiket atau biaya masuk pada hari kunjungan.", practical: "Tentukan titik kembali sebelum berangkat dari area pintu masuk." },
    en: { hours: "Check the local source for schedules and access on your visit day.", admission: "Check the admission arrangements for the date of your visit.", practical: "Choose a return point before leaving the entrance area." }
  },
  worship: {
    id: { hours: "Sesuaikan waktu dengan jadwal ibadah dan arahan di pintu masuk.", admission: "Ikuti ketentuan kunjungan dan donasi di lokasi.", practical: "Kenakan pakaian sopan dan beri ruang bagi kegiatan ibadah." },
    en: { hours: "Plan around worship times and follow instructions at the entrance.", admission: "Follow the visitor and donation arrangements on site.", practical: "Dress respectfully and give worshippers room." }
  },
  market: {
    id: { hours: "Jam layanan mengikuti masing-masing pedagang.", admission: "Harga makanan ditetapkan per lapak.", practical: "Bawa uang pecahan kecil untuk berbelanja." },
    en: { hours: "Trading hours vary by vendor.", admission: "Each stall sets its own food prices.", practical: "Carry small denominations for purchases." }
  }
};

export const visitOverrides: Record<string, Record<Language, { hours?: string; admission?: string }>> = {
  "museum-benteng-heritage": {
    id: { hours: "Selasa–Minggu 10.00–17.00 WIB. Hubungi museum untuk jadwal tur." },
    en: { hours: "Tuesday–Sunday, 10:00–17:00 WIB. Contact the museum for tour times." }
  },
  "cisadane-walk": {
    id: { hours: "Jalur tepi sungai terbuka 24 jam. Datang sore jika ingin berjalan sebelum gelap." },
    en: { hours: "The promenade is open 24 hours. Visit in the late afternoon for a walk before dark." }
  },
  "citra-raya-water-world": {
    id: { hours: "Selasa–Minggu 08.00–18.00 WIB.", admission: "Tarif umum yang tercantum Rp60.000 hari kerja dan Rp70.000 akhir pekan. Cek tarif tanggal kunjungan." },
    en: { hours: "Tuesday–Sunday, 08:00–18:00 WIB.", admission: "Listed general admission is Rp60,000 on weekdays and Rp70,000 on weekends. Check your visit date for rates." }
  },
  "scientia-square-park": {
    id: { admission: "Tiket disesuaikan dengan tanggal dan jenis aktivitas. Pilih tanggal dan paket di loket daring resmi." },
    en: { admission: "Tickets vary by date and activity. Select your date and package at the official online ticket desk." }
  }
};
