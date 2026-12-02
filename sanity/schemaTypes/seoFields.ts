import { defineArrayMember, defineField } from 'sanity'

// Subfield for image types: `fields: [altField]`.
export const altField = defineField({
  name: 'alt',
  title: 'Teks Alternatif (Alt)',
  type: 'string',
  description:
    'Jelaskan isi foto dalam 1 kalimat, misalnya "Dugong muncul di permukaan Teluk Mali saat pagi". Dibaca mesin pencari dan pembaca layar.',
  validation: (Rule) => Rule.max(125).warning('Alt sebaiknya maksimal 125 karakter.'),
})

export const seoDescriptionField = defineField({
  name: 'seoDescription',
  title: 'Deskripsi untuk Google (Opsional)',
  type: 'text',
  rows: 2,
  description:
    'Kalimat yang muncul di hasil pencarian Google. Kosongkan untuk memakai deskripsi singkat. Ideal 120–160 karakter.',
  validation: (Rule) => Rule.max(160).warning('Lebih dari 160 karakter akan terpotong di Google.'),
})

export const faqField = defineField({
  name: 'faq',
  title: 'Tanya Jawab (FAQ)',
  type: 'array',
  description:
    'Pertanyaan yang sering ditanyakan pengunjung, misalnya "Kapan waktu terbaik berkunjung?" atau "Bagaimana cara memesan?". Tampil di halaman dan membantu jawaban di Google/AI.',
  of: [
    defineArrayMember({
      type: 'object',
      fields: [
        defineField({ name: 'pertanyaan', title: 'Pertanyaan', type: 'string', validation: (Rule) => Rule.required() }),
        defineField({ name: 'jawaban', title: 'Jawaban', type: 'text', rows: 3, validation: (Rule) => Rule.required() }),
      ],
      preview: { select: { title: 'pertanyaan', subtitle: 'jawaban' } },
    }),
  ],
})
