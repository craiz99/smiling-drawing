# Smiling Drawing

A joyful, iPad-first stay-in-the-lines digital coloring game designed for 5-year-olds, featuring **65 playable coloring pages** across **Smiling Critters**, **Nightmare Critters**, **Playtime & Prototype (1006)**, multi-character **Big Scenes**, **Cartoon & Nightmare versions** of every character and scene, **Free Draw**, and a local **My Art Gallery**!

**Play Live on GitHub Pages:** https://craiz99.github.io/smiling-drawing/

## Highlights

- **65 Playable Canvases**:
  - **8 Multi-Character Big Scenes** (*Critters Picnic*, *Sun & Moon Sky*, *Art Party*, *Nightmare Hangout*, *Swamp & Reef*, *Playtime Party*, *Toy Room Trio*, *Prototype Showdown*) — each in Cartoon & Nightmare editions
  - **8 Smiling Critters** (*DogDay*, *CatNap*, *CraftyCorn*, *Hoppy Hopscotch*, *Bobby BearHug*, *Bubba Bubbaphant*, *PickyPiggy*, *KickinChicken*)
  - **8 Nightmare Critters** (*Baba Chops*, *Icky Licky*, *Rabie Baby*, *Allister Gator*, *Simon Smoke*, *Poe*, *Touille*, *Maggie Mako*)
  - **8 Playtime & Prototype Friends** (*The Prototype 1006*, *Yarnaby*, *Doey the Doughman*, *Pianosaurus*, *Lily Lovebraids*, *Huggy Wuggy*, *Kissy Missy*, *Mommy Long Legs*)
  - **Free Draw** unrestricted sketchbook pad
- **Magic Stay-in-the-Lines Marker**: Vector `Path2D` region masks with higher-layer punch-outs keep marker and **Rainbow Glitter** strokes crisply inside the outlines with zero line bleed.
- **iPad-First Tactile UI**: Candy-glossy 3D icon-first buttons (`60–72px` tap targets), 14 standing pop-up markers, removable floating **Color Guide**, strict palm/scroll lock, and PWA **Add to Home Screen** fullscreen support.
- **Local "My Art Gallery"**: Powered by IndexedDB (with automatic `localStorage` fallback) so kids can save dozens of drawings locally, view them full-screen, **Keep Coloring** with Stay-in-the-Lines intact, or export PNGs.
- **Synthesized Web Audio**: Gentle, toggleable sound effects with zero external audio downloads.

## Development & Testing

```bash
npm install
npm run dev            # Local Vite dev server
npm run typecheck      # Strict TypeScript check
npm run test:coverage  # Vitest unit & integration tests with V8 coverage
npm run test:e2e       # Playwright real-browser E2E tests
npm run build          # Production static bundle in dist/
```