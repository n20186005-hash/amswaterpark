import raw from "./nearby-planning.tsv?raw";

export const nearbyPlanning = Object.fromEntries(raw.trim().split("\n").map((line) => {
  const [slug, minutes, idPlan, enPlan, idStay, enStay, idPractical, enPractical] = line.split("|");
  return [slug, { minutes, id: { plan: idPlan, stay: idStay, practical: idPractical }, en: { plan: enPlan, stay: enStay, practical: enPractical } }];
}));

export const visitSources: Record<string, { source: string; id: { hours?: string; admission?: string }; en: { hours?: string; admission?: string } }> = {
  "museum-benteng-heritage": {
    source: "https://tangerangkota.go.id/berita/detail/44659/bingung-akhir-pekan-mau-ke-mana-ke-museum-benteng-heritage-kota-tangerang-aja",
    id: { admission: "Tarif yang dicantumkan Pemkot Tangerang Rp30.000 untuk dewasa dan Rp20.000 untuk pelajar." },
    en: { admission: "Tangerang City lists Rp30,000 for adults and Rp20,000 for students." }
  },
  "pasar-lama": {
    source: "https://sisparnas.kemenpar.go.id/p/130447",
    id: { hours: "Sentra kuliner tercatat buka setiap hari pukul 17.00–00.00 WIB. Jam tiap lapak berbeda." },
    en: { hours: "The food area is listed as open daily from 17:00 to midnight WIB. Individual stalls set their own hours." }
  },
  "taman-potret": {
    source: "https://tangerangkota.go.id/berita/detail/44751/taman-potret-masih-jadi-pilihan-masyarakat-menikmati-rekreasi-gratis-di-kota-tangerang",
    id: { admission: "Gratis masuk ke taman. Parkir dan belanja di sekitar taman terpisah." },
    en: { admission: "Park admission is free. Parking and nearby purchases are separate." }
  },
  "taman-bambu": {
    source: "https://e-paper.tangerangkota.go.id/file/emajalah/106/pdf/LIVE.pdf#page=14",
    id: { hours: "Panduan Pemkot mencantumkan 08.00–22.00 WIB setiap hari.", admission: "Gratis masuk ke taman." },
    en: { hours: "The city guide lists 08:00–22:00 WIB daily.", admission: "Park admission is free." }
  },
  "taman-elektrik": {
    source: "https://sisparnas.kemenpar.go.id/p/130445",
    id: { hours: "Terbuka 24 jam setiap hari. Ikuti pengaturan akses saat ada kegiatan di pelataran.", admission: "Gratis masuk ke taman." },
    en: { hours: "Open 24 hours daily. Follow any temporary access arrangements during plaza events.", admission: "Park admission is free." }
  },
  "taman-gajah-tunggal": {
    source: "https://tangerangkota.go.id/berita/detail/67743/taman-gajah-kota-tangerang-gratis-asri-dan-ramah-anak",
    id: { admission: "Gratis masuk ke taman dan area bermain." },
    en: { admission: "Admission to the park and play area is free." }
  },
  "taman-pramuka": {
    source: "https://sisparnas.kemenpar.go.id/p/74318",
    id: { hours: "Terbuka 24 jam setiap hari.", admission: "Gratis masuk ke taman." },
    en: { hours: "Open 24 hours daily.", admission: "Park admission is free." }
  },
  "batavia-splash": {
    source: "https://www.traveloka.com/id-id/activities/indonesia/product/batavia-splash-water-adventure-tickets-2000981576720",
    id: { hours: "Kanal tiket mencantumkan Senin–Kamis 09.00–17.00 WIB dan 08.00–17.30 pada akhir pekan. Pilih tanggal untuk melihat hari buka dan batas penukaran.", admission: "Tiket daring tercantum mulai Rp32.000, bergantung pada tanggal dan jenis tiket." },
    en: { hours: "The ticket seller lists 09:00–17:00 WIB Monday–Thursday and 08:00–17:30 on weekends. Select a date for open days and last redemption.", admission: "Online tickets are listed from Rp32,000, depending on date and ticket type." }
  },
  "world-of-wonders": {
    source: "https://www.traveloka.com/id-id/activities/indonesia/product/citra-raya-world-of-wonders-theme-park-tickets-2001361619258",
    id: { hours: "Kanal tiket mencantumkan 09.00–17.00 WIB pada hari buka, dengan batas penukaran pukul 15.30.", admission: "Tiket daring tercantum mulai Rp75.000. Pilih hari dan paket sebelum membeli." },
    en: { hours: "The ticket seller lists 09:00–17:00 WIB on operating days, with last redemption at 15:30.", admission: "Online tickets are listed from Rp75,000. Select your date and package before buying." }
  },
  "scientia-square-park": {
    source: "https://www.traveloka.com/id-id/activities/indonesia/product/scientia-square-park-9971297441594",
    id: { hours: "Kanal tiket mencantumkan Senin–Jumat 07.00–20.00 WIB dan Sabtu–Minggu 06.00–21.00 WIB. Batas penukaran tercantum pukul 19.00." },
    en: { hours: "The ticket seller lists 07:00–20:00 WIB Monday–Friday and 06:00–21:00 Saturday–Sunday, with last redemption at 19:00." }
  },
  "ocean-park-bsd": {
    source: "https://www.traveloka.com/id-id/activities/indonesia/product/ocean-park-bsd-tickets-6246130569742",
    id: { hours: "Kanal tiket mencantumkan Senin–Kamis 11.00–16.00 WIB dan Sabtu, Minggu serta hari libur nasional 09.00–16.00 WIB. Tutup pada Jumat dalam jadwal reguler." },
    en: { hours: "The ticket seller lists 11:00–16:00 WIB Monday–Thursday and 09:00–16:00 on weekends and public holidays. Closed Fridays on the regular schedule." }
  },
  "taman-kota-1-bsd": {
    source: "https://www.traveloka.com/id-id/activities/indonesia/area/serpong-100294",
    id: { admission: "Gratis masuk ke taman." },
    en: { admission: "Park admission is free." }
  },
  "taman-kota-2-bsd": {
    source: "https://www.traveloka.com/id-id/explore/destination/pesan-travel-aragon-transport-pasteur-outlet-pamulang-info-harga-gt/580160",
    id: { hours: "Panduan kunjungan mencantumkan 06.00–18.00 WIB setiap hari.", admission: "Gratis masuk ke taman." },
    en: { hours: "The visitor guide lists 06:00–18:00 WIB daily.", admission: "Park admission is free." }
  },
  "pulau-cangkir": {
    source: "https://sisparnas.kemenpar.go.id/p/77646",
    id: { hours: "Kawasan mangrove tercatat buka 08.00–18.00 WIB pada hari biasa dan 08.00–18.30 WIB pada akhir pekan.", admission: "SISPARNAS mencantumkan Rp7.000 hari biasa dan Rp10.000 akhir pekan untuk kawasan mangrove. Biaya kendaraan bisa terpisah." },
    en: { hours: "The mangrove area is listed as open 08:00–18:00 WIB on weekdays and 08:00–18:30 on weekends.", admission: "SISPARNAS lists Rp7,000 on weekdays and Rp10,000 on weekends for the mangrove area. Vehicle charges may be separate." }
  },
  "tanjung-pasir": {
    source: "https://sisparnas.kemenpar.go.id/p/77698",
    id: { hours: "Pantai menerima kunjungan setiap hari. Untuk jalan santai, datang selagi terang.", admission: "SISPARNAS mencantumkan Rp15.000 pada hari biasa dan Rp20.000 pada akhir pekan." },
    en: { hours: "The beach is listed as open daily. Visit in daylight for a walk.", admission: "SISPARNAS lists Rp15,000 on weekdays and Rp20,000 on weekends." }
  },
  "ketapang-urban-aquaculture": {
    source: "https://sisparnas.kemenpar.go.id/p/74390",
    id: { hours: "Hari biasa 08.00–18.00 WIB, akhir pekan 07.00–19.00 WIB.", admission: "SISPARNAS mencantumkan Rp15.000 pada hari biasa, akhir pekan, dan hari libur." },
    en: { hours: "Weekdays 08:00–18:00 WIB, weekends 07:00–19:00 WIB.", admission: "SISPARNAS lists Rp15,000 on weekdays, weekends and holidays." }
  }
};
