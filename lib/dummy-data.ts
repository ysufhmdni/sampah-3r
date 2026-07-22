export type Kategori = "organik" | "anorganik" | "residu" | "daurulang";

export const komposisiSampah: { kategori: Kategori; label: string; kg: number }[] = [
  { kategori: "organik", label: "Organik", kg: 482 },
  { kategori: "anorganik", label: "Anorganik", kg: 265 },
  { kategori: "daurulang", label: "Bernilai Jual", kg: 158 },
  { kategori: "residu", label: "Residu / B3", kg: 41 },
];

export const trenMingguan = [
  { hari: "Sen", organik: 58, anorganik: 32 },
  { hari: "Sel", organik: 64, anorganik: 29 },
  { hari: "Rab", organik: 49, anorganik: 41 },
  { hari: "Kam", organik: 71, anorganik: 35 },
  { hari: "Jum", organik: 66, anorganik: 44 },
  { hari: "Sab", organik: 88, anorganik: 52 },
  { hari: "Min", organik: 52, anorganik: 23 },
];

export const penjemputanTerbaru = [
  { id: "PJ-1042", warga: "Bu Ratna — RT 04", jenis: "Organik", berat: 12.5, status: "Selesai", waktu: "08:20" },
  { id: "PJ-1041", warga: "Pak Herman — RT 02", jenis: "Anorganik", berat: 6.2, status: "Selesai", waktu: "07:55" },
  { id: "PJ-1040", warga: "Bu Sari — RT 07", jenis: "Bernilai Jual", berat: 9.8, status: "Dijemput", waktu: "07:30" },
  { id: "PJ-1039", warga: "Pak Yusuf — RT 01", jenis: "Residu", berat: 2.1, status: "Menunggu", waktu: "07:10" },
  { id: "PJ-1038", warga: "Bu Wulan — RT 05", jenis: "Organik", berat: 15.4, status: "Selesai", waktu: "06:45" },
] as const;

export const papanPeringkat = [
  { rt: "RT 04", poin: 2840, kg: 312 },
  { rt: "RT 02", poin: 2510, kg: 274 },
  { rt: "RT 07", poin: 2205, kg: 241 },
  { rt: "RT 01", poin: 1890, kg: 198 },
  { rt: "RT 05", poin: 1640, kg: 176 },
];