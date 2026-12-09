# Before and after: JCO brand integration (Master Prompt V3)

- **Source of truth:** the live site https://jcooilandgaswebsite.netlify.app/, built from this project.
- **Work:** done on the branch `brand-integration`, one commit per change.
- **Not changed:** the layout, section order, existing photos and animation style. Nothing was removed.
- **Screenshots:**
  - `before/`: 46 screenshots of every live route, desktop 1440×900 and mobile 390×844
  - `after/`: the same routes plus the new ones
  - comparison sheets: `after/compare-changes-1-3.png` and `after/compare-changes-5-7.png`

## The seven changes

| # | Change | Before | After | Commit |
|---|---|---|---|---|
| 1 | Logo | Text "JCO" mark | Official JCO logo: white-lettering version on dark, navy on light. One-off wipe-in and droplet glow. Favicon, touch icon and share image | `e61be41` |
| 2 | Colours | Generic navy / orange / yellow | JCO navy #081848 (darkest #001541), orange #F86808, amber #F8A808, mapped into the existing theme and canvas effects | `1bc8bae` |
| 3 | Company details | Bariga address, old Gmail address, phone [TO CONFIRM] | 51 Lekki Gardens Phase 2, Lekki; info@jcoltd.com (main) and sales.jcoservicesltd@gmail.com (sales); 0906 504 6599 and 0813 079 1418 as `tel:+234` links; MD/CEO Francisca Ahalikechi Onyinyechi; promise line in the footer; JSON-LD updated. No Bariga or old email anywhere (checked by search) | `1d41bc5` |
| 4 | No static backgrounds | Inner pages, Services, Quote and Menu had still backgrounds | Every page, overlay and footer has gentle living motion in the existing style: embers and glows canvas, drifting blueprint grid, flowing pipe pulses, slow pans on service and market headers. Pauses when the tab is hidden; slower but never still with reduced motion | `5440206` |
| 5 | Pictorial services | Six service cards | Added the Procurement • Engineering • Construction strip (letterhead style, linked, small animated icons) and the "Equipment we source" gallery: 11 photo cards, typical use on hover, tap or focus. 11 new credited photos and an automatic no-repeat check | `98de653` |
| 6 | Quote on the homepage, and WhatsApp | Quote only on `#/quote`; no WhatsApp | New closing panel 04 on the homepage with the full enquiry form, promise line, contact details and Chat on WhatsApp. The footer moved below it. Floating WhatsApp button on every page, which steps aside for footers and the form. Chat on WhatsApp on Contact. Form has a spam trap, success and error states, and Formspree or Netlify Forms options (FORMS.md) | `ff32c4d` |
| 7 | Integrity & Governance | Not on the site | Fifth About tab with the public commitments from JCO's anti-bribery policy, the gifts test and Request our policy (email to info@). Linked from QHSE and the menu. BUTTON_FEATURE_MAP.md added | `e5c361f` |

Service detail pages already had a large photo and 4–6 points each, so they were left as they were.

## What was added, not changed

- Homepage panel 04 (Request a Quote) after the Markets panel. The progress rail now reads 01–04.
- One menu item: Integrity & Governance.
- One About tab: Integrity & Governance. The homepage still shows its four About buttons.
- The pillars strip and the gallery in the Services slide-over.

## Verification

| Check | Result |
|---|---|
| Build (`tsc -b && vite build`) | ✔ no errors |
| `npm run check` | ✔ assets: 40 equipment, 6 services, 5 markets, 6 tiles, 3 scenes, all with images and alt text · ✔ one Request a Quote button, one homepage form, WhatsApp button on every page · ✔ 71 distinct photos, no repeats, 71 unique sources |
| Click-through (`scripts/click-check.mjs`) | ✔ 22 routes × 2 viewports, 796 controls, 0 page or console errors, 0 nameless controls. All `tel:`, `mailto:` and WhatsApp links well formed |
| WhatsApp button | ✔ visible on the hero, Contact and inner pages. ✔ hidden when the footer or the enquiry form is on screen (desktop and mobile), so it never covers Submit |
| Form | ✔ empty Continue shows 3 errors. ✔ valid details move to step 2. Submit opens a pre-filled email (no service configured yet, so it is **not** claimed to send) |
| Old details | ✔ no "Bariga", "Timothy" or old email in `src`, `index.html` or `dist` |
| Motion (`scripts/motion-check.mjs`, 2 s apart) | ✔ all 17 views × 3 modes (desktop, mobile, desktop with reduced motion) show change between frames: lowest 2.3% of pixels (homepage panel 04, mobile), inner pages 3–13%, homepage hero 34–50%. Still moving with reduced motion (2.7–11%) |
| Lighthouse (homepage) | **Desktop:** performance 94, accessibility 100, best practices 100, SEO 58 (LCP 1.6 s, CLS 0, TBT 0 ms). **Mobile** (simulated slow 4G): performance 69, accessibility 100, best practices 100, SEO 58 (LCP 6.1 s, CLS 0.07, TBT 180 ms). SEO is 58 only because the concept site deliberately carries `noindex` and has no robots.txt, both already the case on the live site. Remove them at launch. Accessibility was 93 on the first run, because of a list in the new panel 04; fixed, then re-run at 100. Mobile LCP is the large hero photo on a throttled connection; no before-baseline was taken, so treat it as a figure to improve at launch, not a regression claim. Reports: `after/lighthouse/` |

## Known points (details in PLACEHOLDERS_TO_CONFIRM.md)

- One existing photo (`about/fabrication`) is used twice: an About tile and the Who We Are page. Equipment cards repeat across service pages by design. Both are on the live site as it stands and were left alone, because the brief says do not replace or remove existing photos. Your decision.
- The policy document is signed "Timothy James, MD/CEO". The site shows Francisca Ahalikechi Onyinyechi, as you instructed.
- The form does not send by itself until Formspree or Netlify Forms is set up.

## Netlify preview

Not deployed: no Netlify login or CLI is available on this machine, and publishing needs your go-ahead. To preview:

1. Run `npm run build`.
2. Drag the `dist/` folder onto https://app.netlify.com/drop. This creates a separate, unlisted preview URL; it does not replace the live site.
3. Or push the `brand-integration` branch and open a pull request. Netlify then builds a deploy preview automatically, if the site is connected to the repository.
