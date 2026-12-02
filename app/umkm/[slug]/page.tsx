import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, PhoneCall, Tag, User, ShieldCheck, CheckCircle2, Award, Building2 } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { client } from "@/sanity/lib/client";
import { umkmBySlugQuery, type Umkm } from "@/sanity/lib/queries";
import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE } from "@/lib/site";
import JsonLd, { absUrl, breadcrumb } from "@/components/seo/JsonLd";
import FaqSection, { faqJsonLd } from "@/components/seo/FaqSection";

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const umkm = await client.fetch<Umkm | null>(umkmBySlugQuery, { slug });
  if (!umkm) return { title: "UMKM | Kabola Digital Hub" };
  const isNttMart = umkm.jenis === "nttMart";
  const sectionLabel = isNttMart ? "NTT Mart by Dekranasda Alor" : "UMKM Lokal";
  return {
    title: `${umkm.nama} | ${sectionLabel} Kabola · Alor NTT`,
    description: umkm.seoDescription || (umkm.deskripsi
      ? `${umkm.deskripsi.slice(0, 155)}...`
      : `${umkm.nama}, produk ${sectionLabel} dari Kecamatan Kabola, Alor NTT. ${umkm.harga ? `Harga: ${umkm.harga}.` : ""} Program KKN-PPM UGM 2026.`),
    keywords: [umkm.nama, sectionLabel, "UMKM Alor", "produk lokal NTT", "KKN UGM Alor", umkm.kategori || ""].filter(Boolean),
    alternates: { canonical: `/umkm/${slug}` },
    openGraph: {
      title: `${umkm.nama} | ${sectionLabel} Kabola`,
      description: umkm.deskripsi ? umkm.deskripsi.slice(0, 155) : `Produk ${sectionLabel} dari Kabola, Alor NTT.`,
      url: `/umkm/${slug}`,
      images: [umkm.imageUrl ? { url: umkm.imageUrl, alt: umkm.imageAlt || umkm.nama } : DEFAULT_OG_IMAGE],
    },
  };
}

export default async function UmkmDetail({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  let umkm: Umkm | null = null;
  try {
    umkm = await client.fetch<Umkm | null>(umkmBySlugQuery, { slug: resolvedParams.slug });
  } catch (e) {
    console.error("Sanity fetch error umkmBySlug:", e);
  }

  if (!umkm) {
    notFound();
  }

  const getUmkmFallback = (slug: string, kategori?: string) => {
    if (slug === 'tenun-ikat-alor-bunda') return '/images/culture-2.jpg';
    if (slug === 'kerajinan-anyaman-lontar') return '/images/culture-3.jpg';
    if (slug === 'kopi-alor-kalabahi') return '/images/culture-1.jpg';
    if (slug === 'kacang-kenari-kupas') return '/images/view-5.jpg';
    if (slug === 'ikan-kering-kayu-alor') return '/images/culture-4.jpg';
    if (kategori === 'kriya') return '/images/culture-2.jpg';
    if (kategori === 'pangan' || kategori === 'kuliner') return '/images/culture-1.jpg';
    return '/images/culture-1.jpg';
  };

  const formatKategoriLabel = (kat?: string) => {
    if (!kat) return "";
    if (kat.toLowerCase() === "pangan") return "Pangan";
    if (kat.toLowerCase() === "kriya") return "Kriya";
    if (kat.toLowerCase() === "kuliner") return "Pangan / Kuliner";
    return kat.charAt(0).toUpperCase() + kat.slice(1);
  };

  const isCertified = (val?: string) => {
    if (!val) return false;
    const v = val.trim().toLowerCase();
    return v !== "" && v !== "tidak" && v !== "tidak ada" && v !== "belum" && v !== "false" && v !== "no" && v !== "-";
  };

  const displayImage = umkm.imageUrl || getUmkmFallback(resolvedParams.slug, umkm.kategori);

  const backHref = umkm.jenis === 'nttMart' ? '/umkm/ntt-mart' : '/umkm';
  const backLabel = umkm.jenis === 'nttMart' ? 'Kembali ke Katalog NTT Mart by Dekranasda Alor' : 'Kembali ke Katalog UMKM';
  const isNttMart = umkm.jenis === 'nttMart';

  const hasNib = isCertified(umkm.nib);
  const hasPirt = isCertified(umkm.pirt);
  const hasHalal = isCertified(umkm.halal);
  const hasCertifications = hasNib || hasPirt || hasHalal;

  return (
    <main className="min-h-screen bg-sand">
      <JsonLd
        data={[
          {
            "@type": "LocalBusiness",
            name: umkm.namaIkm || umkm.nama,
            description: umkm.deskripsi,
            image: absUrl(displayImage),
            url: absUrl(`/umkm/${umkm.slug}`),
            telephone: umkm.kontakWa ? `+${umkm.kontakWa}` : undefined,
            priceRange: umkm.harga,
            address: { "@type": "PostalAddress", addressLocality: "Kecamatan Kabola", addressRegion: "Kabupaten Alor, Nusa Tenggara Timur", addressCountry: "ID" },
            makesOffer: { "@type": "Offer", itemOffered: { "@type": "Product", name: umkm.nama, image: absUrl(displayImage) } },
          },
          ...faqJsonLd(umkm.faq),
          breadcrumb([{ name: "UMKM", path: "/umkm" }, { name: umkm.nama, path: `/umkm/${umkm.slug}` }]),
        ]}
      />
      <Navbar />
      
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 dot-pattern">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <Link href={backHref} className="inline-flex items-center gap-2 text-earth/60 hover:text-kabola-teal mb-8 text-sm font-medium transition-colors">
            <ArrowLeft className="w-4 h-4" /> {backLabel}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Image Card */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
              <div className="bg-white rounded-3xl p-4 border border-kabola-teal/10 shadow-xl shadow-kabola-teal/5">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-50">
                  <Image src={displayImage} alt={umkm.imageAlt || umkm.nama} fill className="object-cover" />
                  {umkm.kategori && (
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-ocean-blue text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full z-20">
                      {formatKategoriLabel(umkm.kategori)}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Content Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-12 border border-kabola-teal/10 shadow-xl shadow-kabola-teal/5">
              {hasCertifications && (
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {hasPirt && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-ocean-blue/10 text-ocean-blue border border-ocean-blue/25 px-3.5 py-1.5 rounded-full">
                      <Award className="w-3.5 h-3.5 text-ocean-blue" />
                      P-IRT
                    </span>
                  )}
                  {hasHalal && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-kabola-teal/10 text-kabola-teal-dark border border-kabola-teal/25 px-3.5 py-1.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5 text-kabola-teal-dark" />
                      Halal
                    </span>
                  )}
                  {hasNib && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-surface-teal text-kabola-teal border border-kabola-teal/30 px-3.5 py-1.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5 text-kabola-teal" />
                      NIB
                    </span>
                  )}
                </div>
              )}

              <h1 className="font-title text-3xl md:text-5xl text-forest mb-2">{umkm.nama}</h1>
              {umkm.namaIkm && (
                <div className="flex items-center gap-2 text-kabola-teal mb-6">
                  <Building2 className="w-4 h-4" />
                  <h2 className="text-lg font-medium tracking-wide">{umkm.namaIkm}</h2>
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 p-4 bg-sand/40 rounded-2xl border border-kabola-teal/5">
                {umkm.pemilik && (
                  <div className="flex items-center gap-3 text-earth/80">
                    <div className="w-10 h-10 rounded-full bg-kabola-teal/10 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-kabola-teal" />
                    </div>
                    <div>
                      <p className="text-xs text-earth/50">Pemilik Usaha</p>
                      <p className="font-medium text-forest text-sm">{umkm.pemilik}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3 text-earth/80">
                  <div className="w-10 h-10 rounded-full bg-kabola-teal/10 flex items-center justify-center flex-shrink-0">
                    <Tag className="w-4 h-4 text-kabola-teal" />
                  </div>
                  <div>
                    <p className="text-xs text-earth/50">Harga Produk</p>
                    <p className="font-medium text-forest text-sm">{umkm.harga || "Hubungi Penjual"}</p>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="font-title text-xl text-forest mb-3">Deskripsi Produk</h3>
                <div className="text-earth/70 leading-relaxed text-sm whitespace-pre-line">
                  {umkm.deskripsi || "Belum ada deskripsi khusus untuk produk ini."}
                </div>
              </div>

              <div className="mt-auto pt-8 border-t border-slate-100">
                <p className="text-xs text-earth/50 mb-3 text-center">
                  {isNttMart ? "Dukung Produk Pilihan NTT Mart by Dekranasda Alor · Kabupaten Alor" : "Dukung UMKM Lokal Kabola"}
                </p>
                {umkm.kontakWa ? (
                  <a
                    href={`https://wa.me/${umkm.kontakWa}?text=Halo, saya tertarik dengan produk ${umkm.nama} dari Kabola Digital Hub.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold shadow-md transition-all bg-kabola-teal text-white hover:bg-kabola-teal-dark shadow-kabola-teal/20 hover:-translate-y-0.5"
                  >
                    <PhoneCall className="w-4 h-4" /> 
                    Pesan via WhatsApp
                  </a>
                ) : (
                  <span className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold shadow-md transition-all bg-slate-100 text-slate-400 cursor-not-allowed">
                    <PhoneCall className="w-4 h-4" /> 
                    Kontak Belum Tersedia
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection items={umkm.faq} />

      <Footer />
    </main>
  );
}
