# portfolio

My personal site. Next.js, TypeScript and Tailwind, exported as a static site (no backend, no API keys).

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in ./out
```

## Editing

All the text and links are in [`src/content.ts`](src/content.ts), so you don't need to touch the components.

- Set a project's `code` or `live` link to `""` to hide that button. If there's no code link, `codeNote` shows instead.
- Each section and project has a `readout` for the speed display in the corner. `label` and `caption` are the text, and `v` is a speed in m/s that sets where the marker sits on the scale.
- `site.url` is used for link previews and the sitemap. Change it once the real domain is set up. On Vercel the production URL is picked up automatically.

## Images and resume

Images live in `public/images/`. To replace one, add a file with the same name, or use a new name and update the path in `src/content.ts`.

| File | Where it shows up | Shape |
| --- | --- | --- |
| `headshot.jpg` | About | 4:5 |
| `cosmic-ray-detector.jpg` | Cosmic ray detector card | 16:10 |
| `vex-robot.jpg` | VEX card | 16:10 |
| `joby.webp`, `finance-assistant.webp`, `sprint.webp` | Project cards, from each repo's screenshots | 16:10 |
| `quarknet/*.webp` | Photo row under the QuarkNet research entry | 3:4 |
| `jhu/*.webp` | Spectra under the Johns Hopkins research entry | 4:3 |
| `umbc/*.webp` | Plots from the poster under the UMBC research entry | 4:3 |

The headshot, Raspberry Pi detector and robot images are placeholders for now. Cards crop from the top. Photos around 1600 px wide and under 250 KB keep the page fast. If an image is missing, the card shows a plain placeholder.

`public/resume.pdf` is a placeholder copy of the real resume with the phone number taken out and the Penn email in the header. When you replace it, use a version that has no phone number or address.

## Deploying on Vercel

1. Import the repo in Vercel (Add New, then Project). The default Next.js settings work, since `next.config.ts` already sets `output: "export"`.
2. To use a custom domain, go to Settings, then Domains, add it, and copy the DNS records Vercel shows into your registrar. HTTPS is set up automatically.
3. Update `site.url` in `src/content.ts` and push.

`vercel.json` only sets the content type for the link-preview image. The `out/` folder also works on any static host.

## Notes

- The sections go from fast to slow, and the corner readout shows a speed for each one (muons at 0.998c, the Sun orbiting the galaxy at 220 km/s, walking at 1.4 m/s). For readouts that aren't speeds, like τ ≈ 10⁻¹² s, the marker uses the speed of whatever's involved.
- The research charts are drawn from model curves, not my measured data, and are labeled as schematic.
- Dark mode is the default. The toggle remembers your choice.
- Fonts are Instrument Serif, Hanken Grotesk and JetBrains Mono (it has the Greek letters for μ, τ and Δ), self-hosted with `next/font`.
- If your system is set to reduce motion, smooth scrolling and the sideways project scroll turn off, the hero shows a still frame, and everything else just fades in.
- The sideways project scroll only runs on screens at least 1024 × 640. Smaller screens get a normal list.
- A local Lighthouse run on the production build scored 95 for mobile performance and 100 for desktop, with 100 for accessibility, best practices and SEO.
