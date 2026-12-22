import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/site-config'
import { blogPosts } from './blogg/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  return [
    // Startsida
    { url: baseUrl, lastModified: '2026-12-22', changeFrequency: 'weekly', priority: 1.0 },

    // Tjänster – hubbsida
    { url: `${baseUrl}/tjanster`, lastModified: '2026-12-22', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tjanster/utslappsmating-dronare`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tjanster/metanmatning`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tjanster/metanmatning-dronare`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tjanster/ldar-inspektion`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tjanster/ogi-kamera`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tjanster/plymmating`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tjanster/vaxthusgasmatning`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tjanster/gasdetektion`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tjanster/luftkvalitet`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/tjanster/leveranser`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/tjanster/metodik`, lastModified: '2026-09-10', changeFrequency: 'monthly', priority: 0.6 },

    // Branscher – hubbsida
    { url: `${baseUrl}/branscher`, lastModified: '2026-12-22', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/branscher/deponier`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/branscher/biogas`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/branscher/reningsverk`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/branscher/olja-gas`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/branscher/gruva`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/branscher/hamnar`, lastModified: '2026-09-11', changeFrequency: 'monthly', priority: 0.7 },

    // Compliance – hubbsida
    { url: `${baseUrl}/compliance`, lastModified: '2026-09-10', changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/compliance/csrd`, lastModified: '2026-09-10', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/compliance/eu-metanforordning`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/compliance/ogmp`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/compliance/miljorapportering`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },

    // Blogg – artiklarna hämtas från posts.ts så att sitemap aldrig
    // driftar mot faktiskt publicerade inlägg
    { url: `${baseUrl}/blogg`, lastModified: '2026-12-22', changeFrequency: 'weekly', priority: 0.7 },
    ...blogPosts.map((post) => ({
      url: `${baseUrl}/blogg/${post.slug}`,
      lastModified: post.dateModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    // Områden och fakta
    { url: `${baseUrl}/fakta/valja-matforetag`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/fakta/metangas`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/fakta/deponigas`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/fakta/biogasanlaggningar-sverige`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/omraden`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/omraden/vastra-gotaland`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/omraden/skane`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/omraden/stockholm`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/omraden/ostergotland`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/omraden/kalmar`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/omraden/jonkoping`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },

    // Övrigt
    { url: `${baseUrl}/ordlista`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/om-oss`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/kontakt`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/case`, lastModified: '2026-12-22', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/integritetspolicy`, lastModified: '2026-12-22', changeFrequency: 'yearly', priority: 0.3 },
  ]
}
