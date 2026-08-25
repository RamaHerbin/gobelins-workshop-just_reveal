import glsl from "vite-plugin-glsl";

// https://v3.nuxtjs.org/api/configuration/nuxt.config
export default defineNuxtConfig({
  ssr: false,
  vite: {
    plugins: [glsl()],
  },
  css: [
    // normalize.css is load-bearing: its html{line-height:1.15} is inherited by
    // the country title, the timeline milestone and the loader letters.
    "normalize.css",
  ],
  app: {
    head: {
      htmlAttrs: { lang: "fr" },
      title: "Just Reveal - Gobelins / AFP",
      meta: [
        { name: "description", content: "Interactive cartography" },
        { property: "og:title", content: "Just Reveal - Gobelins / AFP" },
        {
          property: "og:description",
          content:
            "Cartographie interactive des bonnes nouvelles de 2020-2022.",
        },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "/og.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "/og.jpg" },
      ],
      // Note: under ssr:false at this Nuxt RC the served document carries no
      // head tags at all, so the og:/twitter: pairs above and this noscript
      // are groundwork -- crawlers will not see them until prerendering is on.
      noscript: [{ children: "Javascript is required" }],
    },
  },
});
