import Navbar from "@/components/layout/Navbar";
import Tourism from "@/components/pages/Tourism";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import { client } from "@/sanity/lib/client";
import { wisataQuery, type Wisata } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Kegiatan Wisata Kabola | Ekowisata & Budaya Alor NTT · KKN-PPM UGM 2026",
  description:
    "Kegiatan wisata resmi Kecamatan Kabola, Alor NTT yang mencakup Ekowisata Bahari Jejak Laut Kabola (Dugong, Sika, Mangrove) dan Wisata Budaya Jejak Warisan Kabola (Monbang, Pakaian Kulit Kayu, Lego-Lego). Reservasi via Pengelola.",
  keywords: [
    "kegiatan wisata Alor NTT", "Jejak Laut Kabola", "Jejak Warisan Kabola",
    "konservasi dugong Alor", "wisata budaya Monbang", "Pokdarwis Alor",
    "KKN UGM wisata Alor", "wisata alam Kabola",
  ],
  alternates: { canonical: "/wisata" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Kegiatan Wisata Kabola | Ekowisata & Budaya Alor NTT",
    description:
      "Jelajahi kegiatan wisata pilihan Kecamatan Kabola seperti Jejak Laut Kabola & Jejak Warisan Kabola Alor NTT.",
    url: "/wisata",
  },
};

export const revalidate = 0;

export default async function WisataPage() {
  let wisataList: Wisata[] = [];
  try {
    const res = await client.fetch<Wisata[]>(wisataQuery);
    if (Array.isArray(res)) {
      wisataList = res;
    }
  } catch (e) {
    console.error("Sanity fetch error wisata:", e);
  }

  return (
    <main className="min-h-screen bg-sand">
      <Navbar />
      <Tourism wisataList={wisataList} />
      <Footer />
    </main>
  );
}

