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
      ],
      // Inert under ssr:false: the served document carries no head tags at all
      // at this Nuxt RC. Kept so it starts working the day prerendering is on.
      noscript: [{ children: "Javascript is required" }],
    },
  },
});
