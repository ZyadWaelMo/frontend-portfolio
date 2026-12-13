// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-01",
  devtools: { enabled: false },
  css: [
    // Self-hosted fonts (latin subset), bundled at build time: no request to Google Fonts at runtime.
    "@fontsource/inter/latin-400.css",
    "@fontsource/inter/latin-500.css",
    "@fontsource/inter/latin-600.css",
    "@fontsource/pixelify-sans/latin-400.css",
    "@fontsource/pixelify-sans/latin-600.css",
    "@fontsource/pixelify-sans/latin-700.css",
    "@fontsource/press-start-2p/latin-400.css",
    "~/assets/css/main.css",
  ],

  // Set these through env vars when you deploy (see README):
  //   NUXT_PUBLIC_SITE_URL  the full public origin, e.g. https://zyadwaelmo.github.io
  //   NUXT_APP_BASE_URL     "/" for a user site or custom domain, "/repo-name/" for a project site
  runtimeConfig: {
    public: {
      siteUrl: "https://zyadwaelmo.vercel.app",
    },
  },

  app: {
    baseURL: import.meta.env.NUXT_APP_BASE_URL || "/",
    head: {
      htmlAttrs: { lang: "en" },
      meta: [
        { charset: "utf-8" },
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1, viewport-fit=cover",
        },
        { name: "theme-color", content: "#0a0506" },
      ],
    },
  },

  // A single static page does not need a separate payload request.
  experimental: { payloadExtraction: false },

  // `nuxt generate` writes plain HTML files to .output/public
  nitro: {
    prerender: {
      routes: ["/", "/sitemap.xml", "/robots.txt"],
    },
  },
});
