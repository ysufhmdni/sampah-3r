"use client";

import { useState } from "react";
import {
  Recycle,
  Leaf,
  RotateCcw,
  Trash2,
  Sparkles,
  ArrowRight,
  Apple,
  FileWarning,
  GlassWater,
  CheckCircle2,
  XCircle,
  RefreshCw,
  MapPin,
} from "lucide-react";


const fakta = [
  {
    angka: "±70%",
    label: "Sampah rumah tangga adalah sampah organik yang sebenarnya bisa jadi kompos.",
  },
  {
    angka: "400+",
    label: "Tahun dibutuhkan plastik untuk terurai sempurna di alam.",
  },
  {
    angka: "3 Langkah",
    label: "Reduce, Reuse, Recycle — cara paling sederhana memulai dari rumah.",
  },
];

const jenisTempatSampah = [
  {
    warna: "bg-emerald-600",
    ring: "ring-emerald-200",
    label: "Tempat Sampah Hijau — Organik",
    contoh: "Sisa makanan, kulit buah, sayur busuk, daun kering",
    catatan: "Bisa langsung dijadikan kompos atau pakan ternak.",
    icon: Apple,
  },
  {
    warna: "bg-amber-500",
    ring: "ring-amber-200",
    label: "Tempat Sampah Kuning — Anorganik",
    contoh: "Botol plastik, kaleng, kertas, kaca, kemasan",
    catatan: "Bisa dipilah lagi lalu disetor ke bank sampah untuk didaur ulang.",
    icon: GlassWater,
  },
  {
    warna: "bg-red-600",
    ring: "ring-red-200",
    label: "Tempat Sampah Merah — B3 (Berbahaya)",
    contoh: "Baterai bekas, obat kedaluwarsa, lampu, pecahan kaca",
    catatan: "Jangan dicampur sampah biasa — perlu penanganan khusus.",
    icon: FileWarning,
  },
];

const langkahMemilah = [
  {
    judul: "Siapkan 3 wadah di rumah",
    isi: "Cukup ember atau kardus bekas juga bisa, yang penting terpisah antara organik, anorganik, dan B3.",
  },
  {
    judul: "Pisahkan sejak dari dapur",
    isi: "Sisa masakan langsung masuk wadah organik, bungkus atau botol langsung ke wadah anorganik.",
  },
  {
    judul: "Bersihkan sampah anorganik",
    isi: "Bilas bekas kemasan makanan/minuman supaya tidak bau dan lebih mudah didaur ulang.",
  },
  {
    judul: "Setor ke bank sampah atau TPS 3R",
    isi: "Sampah anorganik yang sudah terpilah bisa ditabung dan bernilai ekonomi bagi warga.",
  },
];

const kuis = [
  {
    pertanyaan: "Kulit pisang termasuk jenis sampah apa?",
    opsi: ["Organik", "Anorganik", "B3 (Berbahaya)"],
    jawaban: 0,
    penjelasan: "Kulit pisang berasal dari bahan alami dan mudah terurai, jadi termasuk sampah organik.",
  },
  {
    pertanyaan: "Baterai bekas sebaiknya dibuang ke tempat sampah warna apa?",
    opsi: ["Hijau (Organik)", "Kuning (Anorganik)", "Merah (B3)"],
    jawaban: 2,
    penjelasan: "Baterai mengandung bahan kimia berbahaya sehingga masuk kategori B3, tidak boleh dicampur sampah lain.",
  },
  {
    pertanyaan: "Membawa tas belanja sendiri dari rumah adalah contoh prinsip 3R yang mana?",
    opsi: ["Reduce", "Reuse", "Recycle"],
    jawaban: 0,
    penjelasan: "Ini mengurangi (reduce) pemakaian kantong plastik baru setiap kali belanja.",
  },
];


export default function EdukasiSampahPage() {
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#20291F]">
      <Nav />
      <Hero />
      <FaktaSingkat />
      <ApaItu3R />
      <JenisSampah />
      <CaraMemilah />
      <Kuis />
      <BankSampah />
      <TipsPraktis />
      <Footer />
    </div>
  );
}


function Nav() {
  return (
    <nav className="sticky top-0 z-30 backdrop-blur bg-[#F7F5EC]/85 border-b border-black/5">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <div className="flex items-center gap-2 font-bold text-lg text-emerald-800">
          <Leaf size={22} />
          <span>Kenali Sampah 3R</span>
        </div>
        <div className="hidden md:flex gap-7 text-sm font-medium text-[#3A4A3C]">
          <a href="#apa-itu" className="hover:text-emerald-700">Apa itu 3R</a>
          <a href="#jenis" className="hover:text-emerald-700">Jenis Sampah</a>
          <a href="#cara" className="hover:text-emerald-700">Cara Memilah</a>
          <a href="#kuis" className="hover:text-emerald-700">Kuis</a>
          <a href="#bank-sampah" className="hover:text-emerald-700">Bank Sampah</a>
        </div>
        <a
          href="#kuis"
          className="text-sm font-semibold bg-emerald-700 text-white px-4 py-2 rounded-full hover:bg-emerald-800 transition-colors"
        >
          Coba Kuis
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="px-6 md:px-10 pt-16 pb-20 md:pt-24 md:pb-28 max-w-4xl mx-auto text-center">
      <span className="inline-flex items-center gap-2 text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-full mb-6">
        <Sparkles size={14} /> Program Edukasi Lingkungan KKN
      </span>
      <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] mb-5 tracking-tight">
        Sampah Bukan Musuh,
        <br />
        Kalau Kita Tahu Cara Mengelolanya
      </h1>
      <p className="text-[#4B5B4D] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
        Halaman ini dibuat untuk membantu warga mengenal sampah sehari-hari dan
        prinsip <strong>3R (Reduce, Reuse, Recycle)</strong> dengan bahasa yang
        sederhana — tidak perlu latar belakang ilmu lingkungan untuk mengerti.
      </p>
      <div className="flex flex-wrap gap-3 justify-center mt-8">
        <a
          href="#apa-itu"
          className="inline-flex items-center gap-2 bg-emerald-700 text-white text-sm font-semibold px-5 py-3 rounded-full hover:bg-emerald-800 transition-colors"
        >
          Mulai Belajar <ArrowRight size={16} />
        </a>
        <a
          href="#kuis"
          className="inline-flex items-center gap-2 bg-white border border-emerald-700 text-emerald-800 text-sm font-semibold px-5 py-3 rounded-full hover:bg-emerald-50 transition-colors"
        >
          Uji Pemahaman
        </a>
      </div>
    </section>
  );
}

function FaktaSingkat() {
  return (
    <section className="px-6 md:px-10 pb-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
        {fakta.map((f, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm"
          >
            <div className="text-3xl font-bold text-emerald-700 mb-2">{f.angka}</div>
            <p className="text-sm text-[#4B5B4D] leading-relaxed">{f.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ApaItu3R() {
  const items = [
    {
      icon: Trash2,
      color: "text-orange-500",
      title: "Reduce — Mengurangi",
      desc: "Mengurangi jumlah sampah sebelum ia sempat tercipta.",
      contoh: ["Bawa tas belanja sendiri", "Hindari sedotan plastik", "Beli isi ulang, bukan kemasan baru"],
    },
    {
      icon: RotateCcw,
      color: "text-blue-500",
      title: "Reuse — Menggunakan Kembali",
      desc: "Memakai ulang barang yang masih layak sebelum membuangnya.",
      contoh: ["Botol kaca jadi wadah bumbu", "Kardus jadi tempat penyimpanan", "Kain perca jadi lap"],
    },
    {
      icon: Recycle,
      color: "text-emerald-600",
      title: "Recycle — Mendaur Ulang",
      desc: "Mengolah sampah menjadi bahan atau barang baru yang bernilai.",
      contoh: ["Plastik jadi biji plastik daur ulang", "Kertas jadi kertas daur ulang", "Sampah organik jadi kompos"],
    },
  ];

  return (
    <section id="apa-itu" className="px-6 md:px-10 py-16 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Apa Itu Prinsip 3R?</h2>
        <p className="text-[#4B5B4D] max-w-xl mx-auto">
          Tiga kebiasaan sederhana yang, kalau dilakukan bersama-sama satu kampung, bisa mengurangi sampah secara signifikan.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <div
              key={i}
              className="p-6 rounded-2xl border border-black/5 bg-white hover:shadow-md transition-shadow"
            >
              <Icon className={it.color} size={30} />
              <h3 className="font-bold text-lg mt-4 mb-2">{it.title}</h3>
              <p className="text-sm text-[#4B5B4D] mb-4">{it.desc}</p>
              <ul className="space-y-1.5">
                {it.contoh.map((c, j) => (
                  <li key={j} className="text-xs text-[#4B5B4D] flex gap-2">
                    <span className="text-emerald-600">•</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function JenisSampah() {
  return (
    <section id="jenis" className="px-6 md:px-10 py-16 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Kenali Jenis Sampah dari Warna Tempatnya</h2>
          <p className="text-[#4B5B4D] max-w-xl mx-auto">
            Cara termudah mengingat: hafalkan warnanya, bukan istilahnya.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {jenisTempatSampah.map((j, i) => {
            const Icon = j.icon;
            return (
              <div
                key={i}
                className={`rounded-2xl p-6 bg-[#F7F5EC] ring-1 ${j.ring}`}
              >
                <div className={`w-12 h-12 rounded-xl ${j.warna} flex items-center justify-center mb-4`}>
                  <Icon className="text-white" size={22} />
                </div>
                <h3 className="font-bold mb-1">{j.label}</h3>
                <p className="text-sm text-[#4B5B4D] mb-3">{j.contoh}</p>
                <p className="text-xs text-[#6B7A6D] italic">{j.catatan}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CaraMemilah() {
  return (
    <section id="cara" className="px-6 md:px-10 py-16 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Cara Memilah Sampah dari Rumah</h2>
        <p className="text-[#4B5B4D]">Empat langkah berurutan, cukup diikuti satu per satu.</p>
      </div>
      <ol className="space-y-5">
        {langkahMemilah.map((l, i) => (
          <li key={i} className="flex gap-4 bg-white rounded-2xl p-5 border border-black/5">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-700 text-white text-sm font-bold flex items-center justify-center">
              {i + 1}
            </div>
            <div>
              <h4 className="font-semibold mb-1">{l.judul}</h4>
              <p className="text-sm text-[#4B5B4D]">{l.isi}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Kuis() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [selesai, setSelesai] = useState(false);

  const soal = kuis[step];

  function pilih(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === soal.jawaban) setScore((s) => s + 1);
  }

  function lanjut() {
    if (step + 1 < kuis.length) {
      setStep(step + 1);
      setSelected(null);
    } else {
      setSelesai(true);
    }
  }

  function ulangi() {
    setStep(0);
    setSelected(null);
    setScore(0);
    setSelesai(false);
  }

  return (
    <section id="kuis" className="px-6 md:px-10 py-16 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Uji Pemahamanmu</h2>
          <p className="text-[#4B5B4D]">Tiga pertanyaan singkat, langsung ada penjelasannya.</p>
        </div>

        {!selesai ? (
          <div className="bg-[#F7F5EC] rounded-2xl p-6 md:p-8 border border-black/5">
            <p className="text-xs font-semibold text-emerald-700 mb-2">
              Pertanyaan {step + 1} dari {kuis.length}
            </p>
            <h3 className="text-lg font-bold mb-5">{soal.pertanyaan}</h3>
            <div className="space-y-3">
              {soal.opsi.map((opsi, idx) => {
                const isJawabanBenar = idx === soal.jawaban;
                const isDipilih = idx === selected;
                let stateClass = "border-black/10 bg-white hover:border-emerald-400";
                if (selected !== null && isJawabanBenar) {
                  stateClass = "border-emerald-500 bg-emerald-50";
                } else if (selected !== null && isDipilih && !isJawabanBenar) {
                  stateClass = "border-red-400 bg-red-50";
                }
                return (
                  <button
                    key={idx}
                    onClick={() => pilih(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between ${stateClass}`}
                  >
                    <span>{opsi}</span>
                    {selected !== null && isJawabanBenar && (
                      <CheckCircle2 className="text-emerald-600" size={18} />
                    )}
                    {selected !== null && isDipilih && !isJawabanBenar && (
                      <XCircle className="text-red-500" size={18} />
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-5 text-sm text-[#4B5B4D] bg-white rounded-xl p-4 border border-black/5">
                {soal.penjelasan}
              </div>
            )}

            {selected !== null && (
              <button
                onClick={lanjut}
                className="mt-5 inline-flex items-center gap-2 bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-emerald-800 transition-colors"
              >
                {step + 1 < kuis.length ? "Pertanyaan Berikutnya" : "Lihat Hasil"} <ArrowRight size={16} />
              </button>
            )}
          </div>
        ) : (
          <div className="bg-[#F7F5EC] rounded-2xl p-8 border border-black/5 text-center">
            <h3 className="text-xl font-bold mb-2">Hasil Kamu</h3>
            <p className="text-4xl font-bold text-emerald-700 mb-3">
              {score} / {kuis.length}
            </p>
            <p className="text-sm text-[#4B5B4D] mb-6">
              {score === kuis.length
                ? "Mantap, kamu sudah paham dasar-dasar memilah sampah!"
                : "Sudah cukup paham — coba baca ulang bagian jenis sampah di atas untuk lebih yakin."}
            </p>
            <button
              onClick={ulangi}
              className="inline-flex items-center gap-2 bg-white border border-emerald-700 text-emerald-800 text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-emerald-50 transition-colors"
            >
              <RefreshCw size={16} /> Ulangi Kuis
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function BankSampah() {
  return (
    <section
      id="bank-sampah"
      className="px-6 md:px-10 py-16 max-w-4xl mx-auto"
    >
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Bank Sampah
        </h2>
        <p className="text-[#4B5B4D] max-w-2xl mx-auto leading-relaxed">
          Bank Sampah adalah tempat di mana masyarakat dapat menyetorkan sampah
          yang masih memiliki nilai guna, seperti botol plastik, kertas, kaleng,
          dan kaca. Sampah yang telah dipilah akan ditimbang, dicatat sebagai
          tabungan, kemudian didaur ulang atau dijual kembali. Melalui Bank
          Sampah, masyarakat tidak hanya membantu menjaga kebersihan lingkungan,
          tetapi juga memperoleh manfaat ekonomi dari sampah yang dikelola
          dengan baik.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm">
          <h3 className="font-semibold text-emerald-700 mb-2">
            1. Pilah Sampah
          </h3>
          <p className="text-sm text-[#4B5B4D]">
            Pisahkan sampah yang dapat didaur ulang seperti plastik, kertas,
            kaleng, dan botol dari sampah organik.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm">
          <h3 className="font-semibold text-emerald-700 mb-2">
            2. Setorkan ke Bank Sampah
          </h3>
          <p className="text-sm text-[#4B5B4D]">
            Sampah yang telah dipilah dibawa ke Bank Sampah untuk ditimbang dan
            dicatat sebagai tabungan.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm">
          <h3 className="font-semibold text-emerald-700 mb-2">
            3. Dapatkan Manfaat
          </h3>
          <p className="text-sm text-[#4B5B4D]">
            Selain lingkungan menjadi lebih bersih, masyarakat juga dapat
            memperoleh nilai ekonomi dari hasil penjualan sampah yang telah
            dikumpulkan.
          </p>
        </div>
      </div>
    </section>
  );
}

function TipsPraktis() {
  const tips = [
    "Bawa tas belanja sendiri agar tidak selalu memakai kantong plastik baru.",
    "Pisahkan sampah organik dan anorganik langsung dari rumah, bukan nanti di TPS.",
    "Gunakan kembali wadah bekas seperti botol atau toples untuk menyimpan barang.",
    "Setorkan sampah anorganik ke bank sampah terdekat — bisa bernilai ekonomi.",
    "Jangan campur sampah B3 (baterai, obat, lampu) dengan sampah rumah tangga biasa.",
  ];
  return (
    <section className="px-6 md:px-10 py-16 max-w-3xl mx-auto text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-8">Tips Praktis untuk Mulai Hari Ini</h2>
      <ul className="text-left space-y-4">
        {tips.map((t, i) => (
          <li key={i} className="flex gap-3 items-start bg-white rounded-xl p-4 border border-black/5">
            <ArrowRight className="text-emerald-600 flex-shrink-0 mt-0.5" size={18} />
            <span className="text-sm text-[#3A4A3C]">{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 md:px-10 py-10 border-t border-black/5 bg-white">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#6B7A6D]">
        <div className="flex items-center gap-2">
          <Leaf size={16} className="text-emerald-700" />
          <span>Program Edukasi Sampah 3R — Kegiatan KKN</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={14} />
          <span>Ganti dengan nama desa/lokasi KKN kamu</span>
        </div>
      </div>
    </footer>
  );
}