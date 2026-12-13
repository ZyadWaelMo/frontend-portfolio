import { profile, socials } from '~/data/portfolio'

const TITLE = 'Zyad Wael | Frontend Developer, Vue & Nuxt, Cairo'
const DESCRIPTION =
  'Portfolio of Zyad Wael, a frontend developer in Cairo, Egypt. I build fast, accessible, SEO-friendly web apps with Vue, Nuxt, TypeScript and Tailwind CSS.'

/** Title, description, canonical, social cards, icons and JSON-LD for the page. */
export function useSeo() {
  const config = useRuntimeConfig()
  const origin = String(config.public.siteUrl).replace(/\/+$/, '')
  const base = config.app.baseURL.endsWith('/') ? config.app.baseURL : `${config.app.baseURL}/`
  const url = `${origin}${base}`
  const image = `${url}og-image.png`
  const imageAlt = 'Pixel-art portrait of Zyad Wael with the text Frontend Developer'

  useSeoMeta({
    title: TITLE,
    description: DESCRIPTION,
    author: profile.name,
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    ogSiteName: `${profile.name} Portfolio`,
    ogLocale: 'en_US',
    ogTitle: TITLE,
    ogDescription: DESCRIPTION,
    ogUrl: url,
    ogImage: image,
    ogImageAlt: imageAlt,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterCard: 'summary_large_image',
    twitterTitle: TITLE,
    twitterDescription: DESCRIPTION,
    twitterImage: image,
    twitterImageAlt: imageAlt,
  })

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${url}#person`,
        name: profile.name,
        url,
        image,
        jobTitle: 'Frontend Developer',
        description: DESCRIPTION,
        email: `mailto:${profile.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Ain Shams University' },
        worksFor: { '@type': 'Organization', name: '34ML Software House' },
        knowsAbout: ['Vue.js', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Web accessibility', 'SEO', 'UI/UX design'],
        knowsLanguage: ['Arabic', 'English'],
        sameAs: socials.map((s) => s.href),
      },
      {
        '@type': 'WebSite',
        '@id': `${url}#website`,
        url,
        name: `${profile.name} Portfolio`,
        inLanguage: 'en',
        publisher: { '@id': `${url}#person` },
      },
    ],
  }

  useHead({
    link: [
      { rel: 'canonical', href: url },
      { rel: 'icon', href: `${base}favicon.svg`, type: 'image/svg+xml' },
      { rel: 'icon', href: `${base}favicon-48.png`, type: 'image/png', sizes: '48x48' },
      { rel: 'shortcut icon', href: `${base}favicon.ico` },
      { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png`, sizes: '180x180' },
    ],
    script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(structuredData) }],
  })
}
