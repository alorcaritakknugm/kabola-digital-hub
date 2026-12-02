import { groq } from "next-sanity";

// Query untuk mengambil semua UMKM
export const umkmQuery = groq`*[_type == "umkm"] | order(_createdAt desc) {
  _id,
  nama,
  namaIkm,
  "slug": slug.current,
  pemilik,
  deskripsi,
  harga,
  "imageUrl": foto.asset->url,
  kontakWa,
  kategori,
  jenis,
  nib,
  pirt,
  halal
}`;

// Query untuk mengambil semua UMKM Lokal (jenis == 'lokal' atau belum diset)
export const umkmLokalQuery = groq`*[_type == "umkm" && (jenis == "lokal" || !defined(jenis))] | order(_createdAt desc) {
  _id,
  nama,
  namaIkm,
  "slug": slug.current,
  pemilik,
  deskripsi,
  harga,
  "imageUrl": foto.asset->url,
  kontakWa,
  kategori,
  jenis,
  nib,
  pirt,
  halal
}`;

// Query untuk mengambil semua NTT Mart
export const nttMartQuery = groq`*[_type == "umkm" && jenis == "nttMart"] | order(_createdAt desc) {
  _id,
  nama,
  namaIkm,
  "slug": slug.current,
  pemilik,
  deskripsi,
  harga,
  "imageUrl": foto.asset->url,
  kontakWa,
  kategori,
  jenis,
  nib,
  pirt,
  halal
}`;

// Query untuk mengambil satu UMKM berdasarkan slug
export const umkmBySlugQuery = groq`*[_type == "umkm" && slug.current == $slug][0] {
  _id,
  nama,
  namaIkm,
  "slug": slug.current,
  pemilik,
  deskripsi,
  harga,
  "imageUrl": foto.asset->url,
  "imageAlt": foto.alt,
  kontakWa,
  kategori,
  jenis,
  nib,
  pirt,
  halal,
  faq[]{ pertanyaan, jawaban },
  seoDescription,
  _updatedAt
}`;

// Query untuk mengambil semua Tempat Wisata
export const wisataQuery = groq`*[_type == "wisata"] | order(_createdAt desc) {
  _id,
  nama,
  "slug": slug.current,
  deskripsi,
  overview,
  highlights,
  namaPengelola,
  "imageUrl": foto.asset->url,
  "galleryUrls": galeri[].asset->url,
  lokasiMaps,
  fasilitas,
  hargaTiket,
  durasiWisata,
  kontakWa
}`;

// Query untuk mengambil satu Wisata berdasarkan slug (halaman detail)
export const wisataBySlugQuery = groq`*[_type == "wisata" && slug.current == $slug][0] {
  _id,
  nama,
  "slug": slug.current,
  deskripsi,
  overview,
  highlights,
  namaPengelola,
  "imageUrl": foto.asset->url,
  "imageAlt": foto.alt,
  "galleryUrls": galeri[].asset->url,
  "galleryAlts": galeri[].alt,
  lokasiMaps,
  fasilitas,
  hargaTiket,
  durasiWisata,
  kontakWa,
  faq[]{ pertanyaan, jawaban },
  seoDescription,
  _updatedAt
}`;

// Query untuk mengambil Profil Desa berdasarkan tipe (kabola / pantedeere)
export const profilDesaQuery = groq`*[_type == "profilDesa" && tipe == $tipe][0] {
  _id,
  judul,
  konten,
  tipe,
  potensi[]{
    judulPotensi,
    deskripsiPotensi
  }
}`;

// Query untuk mengambil semua data Kabola dalam Cerita
export const ceritaKabolaQuery = groq`*[_type == "ceritaKabola"] | order(_createdAt desc) {
  _id,
  judul,
  "slug": slug.current,
  subtitle,
  kategori,
  deskripsi,
  "imageUrl": gambar.asset->url,
  keteranganGambar,
  tag,
  konten[]{
    judulSection,
    isiSection,
    "fotoSection": fotoSection.asset->url,
    keteranganFotoSection
  }
}`;

// Query untuk mengambil satu Cerita Kabola berdasarkan slug (halaman detail)
export const ceritaKabolaBySlugQuery = groq`*[_type == "ceritaKabola" && slug.current == $slug][0] {
  _id,
  judul,
  "slug": slug.current,
  subtitle,
  kategori,
  deskripsi,
  "imageUrl": gambar.asset->url,
  "imageAlt": gambar.alt,
  keteranganGambar,
  tag,
  konten[]{
    judulSection,
    isiSection,
    "fotoSection": fotoSection.asset->url,
    "altFotoSection": fotoSection.alt,
    keteranganFotoSection
  },
  faq[]{ pertanyaan, jawaban },
  seoDescription,
  _updatedAt
}`;

// Query untuk mengambil semua Informasi Wisata (Artikel)
export const informasiWisataQuery = groq`*[_type == "informasiWisata"] | order(_createdAt desc) {
  _id,
  judul,
  subjudul,
  "slug": slug.current,
  kategori,
  ringkasan,
  "fotoUtama": fotoUtama.asset->url,
  keteranganFotoUtama,
  tanggalDiperbarui,
  tags,
  konten[]{
    judulSection,
    isiSection,
    "fotoSection": fotoSection.asset->url,
    keteranganFotoSection
  }
}`;

// Query untuk mengambil satu Informasi Wisata berdasarkan slug
export const informasiWisataBySlugQuery = groq`*[_type == "informasiWisata" && slug.current == $slug][0] {
  _id,
  judul,
  subjudul,
  "slug": slug.current,
  kategori,
  ringkasan,
  "fotoUtama": fotoUtama.asset->url,
  "altFotoUtama": fotoUtama.alt,
  keteranganFotoUtama,
  tanggalDiperbarui,
  tags,
  konten[]{
    judulSection,
    isiSection,
    "fotoSection": fotoSection.asset->url,
    "altFotoSection": fotoSection.alt,
    keteranganFotoSection
  },
  faq[]{ pertanyaan, jawaban },
  seoDescription,
  _updatedAt
}`;

export interface Faq {
  pertanyaan: string;
  jawaban: string;
}

/** Fields only projected by the *BySlug detail queries. */
interface SeoContent {
  faq?: Faq[] | null;
  seoDescription?: string | null;
  _updatedAt?: string;
}

// Result shapes of the projections above (image fields are projected to URLs).
export interface Umkm extends SeoContent {
  imageAlt?: string | null;
  _id: string;
  nama: string;
  namaIkm?: string;
  slug: string;
  pemilik?: string;
  deskripsi?: string;
  harga?: string;
  imageUrl?: string;
  kontakWa?: string;
  kategori?: string;
  jenis?: string;
  nib?: string;
  pirt?: string;
  halal?: string;
}

export interface Wisata extends SeoContent {
  imageAlt?: string | null;
  galleryAlts?: (string | null)[] | null;
  _id?: string;
  nama: string;
  slug: string;
  kategori?: string;
  deskripsi?: string;
  overview?: string;
  highlights?: string[];
  namaPengelola?: string;
  imageUrl?: string;
  galleryUrls?: string[];
  lokasiMaps?: string;
  fasilitas?: string[];
  hargaTiket?: string;
  durasiWisata?: string;
  kontakWa?: string;
}

export interface Potensi {
  judulPotensi: string;
  deskripsiPotensi: string;
}

export interface ProfilDesa {
  _id: string;
  judul?: string;
  konten?: string;
  tipe: string;
  potensi?: Potensi[];
}

export interface KontenSection {
  judulSection?: string | null;
  isiSection: string;
  fotoSection?: string | null;
  altFotoSection?: string | null;
  keteranganFotoSection?: string | null;
}

export interface Cerita extends SeoContent {
  imageAlt?: string | null;
  _id: string;
  judul: string;
  slug: string;
  subtitle?: string;
  kategori: string;
  deskripsi: string;
  imageUrl?: string;
  keteranganGambar?: string;
  tag?: string;
  konten?: KontenSection[];
}

export interface InformasiWisata extends SeoContent {
  altFotoUtama?: string | null;
  _id: string;
  judul: string;
  subjudul?: string;
  slug: string;
  kategori?: string;
  ringkasan?: string;
  fotoUtama?: string;
  keteranganFotoUtama?: string;
  tanggalDiperbarui?: string;
  tags?: string[];
  konten?: KontenSection[];
}
