# JCO Oil and Gas Services Limited: homepage demo

Premium single-page site with deep-linked views, built with **Vite + React + TypeScript + Tailwind**, **GSAP ScrollTrigger** (scroll-linked stage) and **Framer Motion** (UI transitions). Icons come from **lucide-react**.

## Run

```powershell
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run check      # asset rules (photo per equipment item, alt text, unique service images) + single "Request a Quote" guard
npm run lint
npm run shots      # Playwright screenshots at 375 / 768 / 1440 / 1920 (dev server must be running)
```

`dist/` is fully static, uses relative paths, and can be hosted anywhere (Netlify, Vercel, cPanel, S3).

## Structure

| Path | What it is |
|---|---|
| `src/components/stage/` | Fixed background stage: 3 scenes with Ken Burns, a scroll-driven camera (push-in, descend, lateral pan), a canvas atmosphere (cloud shadows, steam, flare and heat shimmer), SVG flow pulses, a supply-chain HUD, and readability scrims |
| `src/views/Home.tsx` | The three homepage panels: Intro & Services, About, Target Markets |
| `src/views/Services.tsx` | Our Services slide-over, plus service detail with equipment and related activity |
| `src/views/Inner.tsx` | About views (Who / How / Project Activity / QHSE), market details, equipment catalogue, contact, credits |
| `src/views/Quote.tsx` | Procurement & Project Enquiries form (4 steps, validation, attachments, animated blueprint background) |
| `src/data/*` | Single source of truth: company facts, services, **equipment catalogue**, mandates, markets, scenes |
| `scripts/` | Image pipeline, manifest, `check-assets`, `check-quote`, screenshots, optional Pexels fetch |

## Configuration

Copy `.env.example` to `.env`:

- `VITE_FORM_ENDPOINT`: a Formspree (or similar) endpoint. **If empty, the form falls back to a pre-filled `mailto:`** to jcooilandgasservicesltd@gmail.com (attachments must then be added in the email client).
- `PEXELS_API_KEY`: optional. `node scripts/fetch-pexels.mjs` downloads people-photo candidates for review.

## Images

Photos are licensed Wikimedia Commons and Pexels images, downloaded (never hotlinked) and converted to responsive WebP. Sources and licences are listed on the `#/credits` view and in `public/images/manifest.json`. The five people photos are Pexels stock: `docs/image-prompts.md` has briefs for replacing them with a custom JCO shoot. Add hero video loops as `public/media/scene-{1,2,3}.webm/.mp4` and reference them in `src/data/scenes.ts`.

## Items to confirm with JCO

Phone/WhatsApp · official logo · company profile PDF · social links · QHSE certifications · the relationship between Evinfield Limited and JCO (it determines how the 2025–2026 project activity may be attributed) · permission before naming any client.
