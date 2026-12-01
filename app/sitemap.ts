import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";

import { SITE_URL as BASE_URL } from "@/lib/site";

// Sitemap di-regenerate otomatis setiap 1 jam (3600 detik)
// Setiap kali ada konten baru di Sanity, sitemap akan terupdate dalam max 1 jam
export const revalidate = 3600;

type Doc = { slug: string; _updatedAt: string };

// Fetch all slugs for dynamic routes
async function getAllSlugs() {
  try {
    const [wisataList, umkmList, ceritaList, infoList] = await Promise.all([
      client.fetch<Doc[]>(groq`*[_type == "wisata" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`),
      client.fetch<Doc[]>(groq`*[_type == "umkm" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`),
      client.fetch<Doc[]>(groq`*[_type == "ceritaKabola" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`),
      client.fetch<Doc[]>(groq`*[_type == "informasiWisata" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`),
    ]);
    return {
      wisataList: Array.isArray(wisataList) ? wisataList : [],
      umkmList: Array.isArray(umkmList) ? umkmList : [],
      ceritaList: Array.isArray(ceritaList) ? ceritaList : [],
      infoList: Array.isArray(infoList) ? infoList : [],
    };
  } catch (error) {
    console.error("Sitemap fetch error (falling back to static routes):", error);
    return { wisataList: [], umkmList: [], ceritaList: [], infoList: [] };
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { wisataList, umkmList, ceritaList, infoList } = await getAllSlugs();
  const now = new Date();

  // Static pages (lastModified = build/revalidate time)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/wisata`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/umkm`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/umkm/ntt-mart`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/umkm/catatin`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/cerita-kabola`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/peta`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/kelurahan-kabola`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/pante-deere`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/informasi-wisata`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/statistik/kesehatan`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/statistik/peternakan`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/statistik`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  // Dynamic wisata routes
  const wisataRoutes: MetadataRoute.Sitemap = wisataList
    .map((w) => ({
      url: `${BASE_URL}/wisata/${w.slug}`,
      lastModified: new Date(w._updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  // Dynamic umkm routes
  const umkmRoutes: MetadataRoute.Sitemap = umkmList
    .map((u) => ({
      url: `${BASE_URL}/umkm/${u.slug}`,
      lastModified: new Date(u._updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  // Dynamic cerita routes
  const ceritaRoutes: MetadataRoute.Sitemap = ceritaList
    .map((c) => ({
      url: `${BASE_URL}/cerita-kabola/${c.slug}`,
      lastModified: new Date(c._updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  const infoRoutes: MetadataRoute.Sitemap = infoList.map((i) => ({
    url: `${BASE_URL}/informasi-wisata/${i.slug}`,
    lastModified: new Date(i._updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...wisataRoutes, ...umkmRoutes, ...ceritaRoutes, ...infoRoutes];
}
