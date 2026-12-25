# Alaa Morsy Fathy: portfolio

The source of [alaamorsi.github.io/portfolio](https://alaamorsi.github.io/portfolio/). Built with Next.js, TypeScript, Tailwind CSS and Framer Motion, and exported as static files for GitHub Pages.

## Run it

You need Node.js 22 or later.

```bash
npm install
npm run dev        # preview at http://localhost:3000
npm run typecheck
npm run build      # writes the finished site to out/
```

## Where things are

| To change | Open |
| :-- | :-- |
| Text, projects and links | `src/data` |
| Screenshots | `public/work` |
| Photo | `public/portrait-circle.webp` (640 × 640, made from `portrait.png`) |
| Showreel | `public/showreel.mp4`, the small silent `showreel-preview.mp4` and the poster, `showreel.webp` |
| Quran recitation | the link in `src/hooks/useQuranAudio.ts`, streamed from mp3quran.net |
| Colors, text sizes and entrances | `src/app/globals.css` |
| Motion presets | `src/lib/motion.ts` |

## Publish it

GitHub Pages serves the `gh-pages` branch, which holds only finished files. Run `npm run build`, replace everything in that branch with the contents of `out/`, then commit and push.

Keep `public/flutter_service_worker.js`. The first version of this site was a Flutter app that cached itself in browsers, and this file clears that cache for returning visitors.
