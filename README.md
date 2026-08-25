# Just Reveal — GOBELINS Paris × AFP

![Just Reveal](./public/og.jpg)

Interactive cartography of the **good** news of the COVID-19 years. Fifty events
between 2020 and 2022, placed on a 3D globe and browsed through a draggable
timeline.

Built in about a week during a GOBELINS Paris workshop in partnership with the
[AFP news agency](https://www.afp.com/en), November 2022. It is a student
project, not a maintained product.

**[Live demo](https://workshop-just-reveal.vercel.app/)**

## Stack

| | |
|---|---|
| Framework | Nuxt 3 (`3.0.0-rc.13`), client-rendered (`ssr: false`) |
| 3D | three.js `0.146` + a vendored fork of `three-globe` |
| Animation | GSAP (Draggable, InertiaPlugin, CustomEase) |
| Audio | Howler |
| Styles | SCSS |
| Hosting | Vercel |

Events live in `constants/events.ts`; country geometry in
`public/data/countries.json`; the WebGL layer in `assets/js/webgl/`.

## Running it

**Requirements**

- **Node 24** (`engines.node` pins it, and it is what this was last built and
  deployed with). The Nuxt RC and nitropack print EBADENGINE warnings above
  Node 19 — they are warnings, the build passes. Node 18 also works if you
  need it locally.
- The two tarballs at the repo root are real dependencies: `package.json`
  resolves `gsap` and `three-globe` from `gsap-bonus.tgz` and
  `threeglobe-custom.tgz` via `file:` specifiers. `gsap-bonus.tgz` is a GSAP
  Club bundle, so it is not interchangeable with the public `gsap` package.
- **No lockfile is committed**, so every install re-resolves the tree. With a
  2022 release candidate pinned and floating `^` ranges around it, a future
  install may not reproduce this build.

```bash
npm install
npm run dev          # http://localhost:3000
npm run generate     # static build -> .output/public (this is what deploys)
npm run preview      # serve the build
```

## Deployment

`ssr: false` means there is nothing to render on a server, so Vercel serves
`.output/public` as plain static files — see `vercel.json`. Two traps live here,
both from nitropack 0.6.1:

- Its `vercel` preset hardcodes `runtime: "nodejs16.x"` into the serverless
  function it emits, and Vercel no longer accepts that runtime. There is no
  config knob for it at this version.
- Nitro picks that preset by **sniffing the environment** (`VERCEL=1`), not from
  Vercel's framework setting. So even with framework detection off, a build on
  Vercel silently writes `.vercel/output/static` instead of `.output/public`.

Hence the explicit `NITRO_PRESET=node-server` in the build command: it pins the
output path regardless of where the build runs. Reproduce either failure locally
with `VERCEL=1 npm run generate`.

## Credits

- [Rama Herbin](https://github.com/RamaHerbin) — Dev
- [Benoît Petit](https://github.com/benbenpetit) — Dev
- [Arthur Chevalier](https://github.com/arthurch3) — Dev
- Émilie Kim — Designer
- Luwdig Pilicer — Designer
- Élie Nissen — Designer

Design research lives in a Figma file with restricted access.

A GOBELINS Paris project.
