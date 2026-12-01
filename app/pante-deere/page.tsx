import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SlideUp } from "@/components/ui/animations/SlideUp";
import { MapPin, Users, Sun, ArrowRight } from "lucide-react";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { profilDesaQuery, type ProfilDesa } from "@/sanity/lib/queries";
import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Desa Pante Deere | Desa Pesisir Eksotis Alor NTT · KKN-PPM UGM 2026",
  description:
    "Profil lengkap Desa Pante Deere sebagai desa pesisir yang indah di Kecamatan Kabola, Kabupaten Alor, NTT. Potensi wisata bahari, budaya pesisir, dan kehidupan nelayan. Program KKN-PPM UGM 2026.",
  keywords: [
    "Desa Pante Deere", "Pante Deere Alor", "desa pesisir NTT",
    "wisata bahari Alor", "nelayan Kabola", "KKN UGM Pante Deere",
    "pantai Alor NTT",
  ],
  alternates: { canonical: "/pante-deere" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Desa Pante Deere | Desa Pesisir Eksotis Alor NTT",
    description: "Profil Desa Pante Deere di Kecamatan Kabola, Alor NTT.",
    url: "/pante-deere",
  },
};

export const revalidate = 60;

// Fallback statis jika data Sanity belum diisi
const FALLBACK_JUDUL = "Desa Pante Deere";
const FALLBACK_KONTEN =
  "Desa Pante Deere merupakan salah satu desa yang terletak di pesisir pesona Kecamatan Kabola, Kabupaten Alor. Dikenal dengan garis pantainya yang indah dan masyarakatnya yang ramah, desa ini menyimpan berbagai potensi lokal yang memikat.\n\nMasyarakat Pante Deere sebagian besar berprofesi sebagai nelayan dan petani, menciptakan harmoni yang erat dengan alam sekitar. Kearifan lokal yang masih dijaga dengan baik menjadikan desa ini bukan sekadar destinasi wisata, melainkan juga tempat di mana tradisi dan kehidupan modern berjalan beriringan.";
const FALLBACK_POTENSI = [
  {
    judulPotensi: "Potensi Pariwisata",
    deskripsiPotensi:
      "Pante Deere menawarkan lanskap pantai yang memukau dengan kekayaan bawah laut yang menjadi daya tarik utama Kabupaten Alor. Pasir putih dan ombak yang tenang menjadi tempat sempurna untuk melepas penat dan menikmati senja.",
  },
  {
    judulPotensi: "Ekonomi Kreatif & UMKM",
    deskripsiPotensi:
      "Dari olahan hasil laut hingga kerajinan tangan lokal, UMKM di Desa Pante Deere terus berkembang. Produk-produk buatan warga tidak hanya menjadi tumpuan ekonomi, tetapi juga merepresentasikan budaya lokal yang kaya.",
  },
];

export default async function PanteDeere() {
  // Fetch dari Sanity; jika gagal/kosong, gunakan fallback
  let data: ProfilDesa | null = null;
  try {
    data = await client.fetch<ProfilDesa | null>(profilDesaQuery, { tipe: "pantedeere" });
  } catch (e) {
    console.error("Sanity fetch error profilDesa:", e);
  }

  const judul = data?.judul || FALLBACK_JUDUL;
  const konten = data?.konten || FALLBACK_KONTEN;
  const potensiList =
    data?.potensi && data.potensi.length > 0 ? data.potensi : FALLBACK_POTENSI;

  return (
    <main className="min-h-screen bg-sand">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-ocean-blue pt-32 pb-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10 text-center">
          <SlideUp delay={0}>
            <span className="inline-block bg-white/10 text-white/70 text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full mb-4 border border-white/10">
              Kecamatan Kabola
            </span>
            <h1 className="font-title text-4xl md:text-5xl text-white mb-4">
              {judul}
            </h1>
            <p className="text-white/70 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Mengenal lebih dekat keindahan alam, keramahan warga, dan potensi lokal yang ada di Desa Pante Deere.
            </p>
          </SlideUp>
        </div>
        <div className="wave-bottom pointer-events-none">
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="w-full h-16 md:h-20"
          >
            <path
              d="M0,40 C400,80 900,10 1440,45 L1440,80 L0,80 Z"
              fill="#F7F3EB"
            />
          </svg>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-16 md:py-20 dot-pattern">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl space-y-12">

          {/* Main Description */}
          <SlideUp
            delay={0.1}
            inView={true}
            className="bg-white rounded-3xl p-8 md:p-12 border border-kabola-teal/10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
          >
            <h2 className="font-title text-2xl md:text-3xl text-forest mb-6">
              Sekilas Tentang {judul}
            </h2>
            <div className="space-y-4 text-earth/70 leading-relaxed text-sm md:text-base whitespace-pre-wrap">
              {konten}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-100">
              <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-kabola-teal/5">
                <Sun className="w-6 h-6 text-kabola-teal mb-2" />
                <span className="font-medium text-forest text-sm">Pesona Pesisir</span>
                <span className="text-xs text-earth/60 mt-1">Keindahan pantai Alor</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-ocean-blue/5">
                <Users className="w-6 h-6 text-ocean-blue mb-2" />
                <span className="font-medium text-forest text-sm">Ramah Tamah</span>
                <span className="text-xs text-earth/60 mt-1">Masyarakat yang hangat</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-forest/5">
                <MapPin className="w-6 h-6 text-forest mb-2" />
                <span className="font-medium text-forest text-sm">Lokasi Strategis</span>
                <span className="text-xs text-earth/60 mt-1">Mudah dijangkau</span>
              </div>
            </div>
          </SlideUp>

          {/* Potensi Desa */}
          {potensiList && potensiList.length > 0 && (
            <SlideUp
              delay={0.2}
              inView={true}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {potensiList.map((potensi, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-8 border border-kabola-teal/10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
                >
                  <h3 className="font-title text-xl text-forest mb-4">
                    {potensi.judulPotensi}
                  </h3>
                  <p className="text-earth/65 text-sm leading-relaxed whitespace-pre-wrap">
                    {potensi.deskripsiPotensi}
                  </p>
                </div>
              ))}
            </SlideUp>
          )}

          <div className="text-center pt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-kabola-teal hover:text-kabola-teal-dark transition-colors font-medium"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
