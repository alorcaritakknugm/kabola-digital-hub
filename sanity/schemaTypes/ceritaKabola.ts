import { defineField, defineType } from 'sanity'
import { altField, faqField, seoDescriptionField } from './seoFields'

export const ceritaKabola = defineType({
  name: 'ceritaKabola',
  title: 'Kabola dalam Cerita',
  type: 'document',
  fields: [
    defineField({
      name: 'judul',
      title: 'Judul Cerita',
      type: 'string',
      description: 'Contoh: Hutan Mangrove & Nelayan Kabola, Tenun Ikat Alor, Jagung Bose, dll.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      description: 'Dibuat otomatis dari Judul Cerita. Klik "Generate". Digunakan sebagai URL halaman detail cerita.',
      options: {
        source: 'judul',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
      description: 'Kalimat singkat di bawah judul. Contoh: Ekologi Pesisir, Warisan Tekstil Nusantara.',
    }),
    defineField({
      name: 'kategori',
      title: 'Kategori Tab',
      type: 'string',
      description: 'Menentukan di tab mana cerita ini tampil di halaman Kabola dalam Cerita.',
      options: {
        list: [
          { title: 'Gastronomi (Makanan & Kuliner)', value: 'gastronomi' },
          { title: 'Eko-Naratif (Alam & Lingkungan)', value: 'eko-naratif' },
          { title: 'Tradisi & Budaya', value: 'tradisi-budaya' },
          { title: 'Lensa Kabola (Foto & Visual)', value: 'lensa-kabola' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Label Tag',
      type: 'string',
      description: 'Label pendek yang tampil di pojok kiri atas gambar kartu. Contoh: Kuliner Tradisional, Seni Tekstil, Potret.',
    }),
    defineField({
      name: 'deskripsi',
      title: 'Deskripsi / Isi Cerita',
      type: 'text',
      rows: 6,
      description: 'Narasi utama cerita ini. Tampil di kartu (dipotong 3 baris) dan halaman detail cerita.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gambar',
      title: 'Gambar Utama / Header',
      type: 'image',
      description: 'Foto atau gambar yang mewakili cerita ini. Tampil sebagai header kartu. Disarankan rasio 4:3.',
      options: { hotspot: true },
      fields: [altField],
    }),
    defineField({
      name: 'keteranganGambar',
      title: 'Keterangan / Sumber Gambar Utama (Opsional)',
      type: 'string',
      description: 'Contoh: Foto oleh Dokumentasi Sanggar Ehenghulu.',
    }),
    defineField({
      name: 'konten',
      title: 'Konten Cerita (Section, Sub-judul & Paragraf)',
      type: 'array',
      description: 'Tambah section/paragraf teks bebas, sub-judul, dan foto ilustrasi sesuai struktur cerita.',
      of: [
        {
          type: 'object',
          title: 'Section Cerita',
          fields: [
            defineField({
              name: 'judulSection',
              title: 'Sub-judul Section (Opsional)',
              type: 'string',
              description: 'Sub-judul bagian cerita.',
            }),
            defineField({
              name: 'isiSection',
              title: 'Isi Paragraf Teks',
              type: 'text',
              rows: 6,
              description: 'Teks naskah cerita.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'fotoSection',
              title: 'Foto Ilustrasi Section (Opsional)',
              type: 'image',
              options: { hotspot: true },
              fields: [altField],
            }),
            defineField({
              name: 'keteranganFotoSection',
              title: 'Keterangan / Sumber Gambar Section (Opsional)',
              type: 'string',
              description: 'Contoh: Foto oleh Dokumentasi Tim KKN UGM 2026.',
            }),
          ],
        },
      ],
    }),
    faqField,
    seoDescriptionField,
  ],
})
