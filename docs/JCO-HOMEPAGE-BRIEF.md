# JCO OIL & GAS SERVICES LIMITED — HOMEPAGE BUILD BRIEF (Claude Code)

> **How to use this file:** save it in the project as `docs/JCO-HOMEPAGE-BRIEF.md`, save the reference image as `public/reference/refinery-reference.png`, then tell Claude Code:
> *"Read docs/JCO-HOMEPAGE-BRIEF.md and the reference image, then follow the brief."*

---

## 0. YOUR ROLE AND HOW TO WORK

You are a senior creative director, UI/UX designer, motion designer and full-stack front-end engineer. Build the homepage of **JCO Oil and Gas Services Limited** to the standard of a premium, $10,000 international corporate website.

**Working method (follow in order):**

1. **Inspect first.** Read the existing codebase: framework, routing, components, `/data` files (services, mandates, equipment, images) and theme tokens. This is an **enhancement of the existing site**, not a rebuild. Keep what works.
2. **Plan.** Before writing code, give me a short plan: files to create or change, libraries to add, the asset strategy (Section 8), and any conflicts between this brief and the current code. Ask questions only if you are truly blocked. Otherwise state your assumption and proceed.
3. **Build in phases** (Section 11), committing after each phase with a clear message.
4. **Verify visually.** Run the dev server and take Playwright screenshots at 375, 768, 1440 and 1920 px widths. Look at them yourself and fix what's wrong. Run lint, type-check and the production build.
5. **Report.** Finish with the acceptance checklist (Section 12) marked ✅/❌, the changed-file list, and the assets I still need to supply.

**Stack:** keep the existing stack. If the project has none, use **Vite + React + TypeScript + Tailwind CSS**. For motion, use **GSAP + ScrollTrigger** for scroll-linked scenes and **Framer Motion** for UI transitions. For shader overlays, **three.js / @react-three/fiber or OGL** is optional; lazy-load it and give it a non-WebGL fallback. Use **lucide-react** for icons. Add no other heavy dependencies without explaining why.

---

## 1. COMPANY FACTS (source of truth — never invent beyond this)

- **Name:** JCO Oil and Gas Services Limited. Private company limited by shares, **RC 1572769**, incorporated **28 March 2019**.
- **Address:** 51 Lekki Gardens Phase 2, Lekki, Lagos, Nigeria *(updated in the brand integration; supersedes the original directory address)*
- **Email:** info@jcoltd.com (primary) · sales.jcoservicesltd@gmail.com (sales) · **Phone/WhatsApp:** 0906 504 6599 · 0813 079 1418 *(updated in the brand integration)*
- **Positioning:** a Nigerian industrial services, procurement, equipment supply and general contracting company. It supports industrial and energy-sector operations through equipment procurement, technical supplies, maintenance support, fabrication, inspection and general contracting. It helps industrial businesses source essential materials, maintain operational assets and coordinate specialised project requirements.
- **Track record:** use only the mandates in the existing `/data/mandates.ts`. Do not add clients, projects, certifications, offices, locations, statistics or capabilities that are not in the data. Where information is missing, use neutral wording or a visible `[TO CONFIRM]` marker.
- Stock or generated images are **illustrative**. Never caption them as JCO-owned assets or as a named client's facility. Use "Representative image" where needed.

---

## 2. VISUAL DIRECTION

- **Reference image:** `public/reference/refinery-reference.png`, a bright, sunlit, aerial refinery with tall distillation columns, yellow-railed structures, pipe racks and white storage tanks under a clear blue sky. Match its **daylight mood, clarity, scale and depth**. It is an inspiration, not an asset to paste in statically.
- **Mood:** heavy industry, precision, calm authority, bright cloudy-noon daylight, premium, international, and clearly Nigerian.
- **Palette** (Tailwind tokens; keep any existing tokens with these values):
  `refinery-noon #EEF2F5` · `cloud-steel #D6DEE6` · `surface #FFFFFF` · `navy #0E2A47` · `steel-blue #1F4E79` · `brushed-steel #5F6E7D` · `flare-orange #E8611A` (primary CTA) · `hazard-amber #F2B200` (highlights, like the yellow railings in the reference) · `blueprint-cyan #2A8FC7` (technical line art).
- **Typography:** Barlow Condensed (display/headings, uppercase for hero and section titles), Inter (body), JetBrains Mono (eyebrow labels, equipment specs, numbering).
- **Type hierarchy** (use consistently, defined once as tokens or components):
  | Role | Size |
  |---|---|
  | Hero headline | clamp(48px, 7vw, 104px) |
  | Supporting headline | clamp(22px, 2.4vw, 32px) |
  | Section heading | clamp(32px, 4vw, 52px) |
  | Service / industry title | 24–28px |
  | Equipment name | 18–20px, semibold |
  | Body / descriptions | 16–18px |
  | Equipment description / captions | 14–15px |
  | Eyebrow labels | 12px mono, uppercase, +0.12em tracking |
  | Buttons | 15–16px, semibold, uppercase |
- Every text block over an animated background must pass **WCAG AA contrast**. Use gradient scrims, frosted-glass panels (`backdrop-blur`) or positioned content panels to achieve this.

---

## 3. ANIMATED HOMEPAGE BACKGROUND (highest visual priority)

Build **one persistent, fixed background "stage"** behind all three homepage panels (Section 4). As the user moves between panels, the stage **changes scene with cinematic continuity**, so it reads as one camera moving through one industrial world, not three unrelated designs.

### 3.1 The story it must tell
**Industrial requirement → sourcing & procurement → equipment & technical supply → maintenance, fabrication & inspection → project execution.** It covers oil & gas, industrial procurement, equipment supply, engineering and technical supplies, maintenance, project support, general contracting, and infrastructure.

### 3.2 Scenes (crossfade and parallax between them, driven by GSAP ScrollTrigger)
| Panel | Scene | Camera feel |
|---|---|---|
| 1 · Intro & Services | Wide daylight refinery like the reference: columns, pipe racks, storage tanks | Slow aerial drift, gentle push-in |
| 2 · About | Closer view: equipment, valves, pumps, a fabrication/maintenance area, a supply logistics yard | Camera descends and pushes in |
| 3 · Markets | Pan out to the wider industrial landscape: tank farm, offshore platform/marine on the horizon, power plant | Lateral pan and pull-back |

### 3.3 Layer stack (each layer independently animated)
1. **Base media:** for each scene, either a **video loop** (`public/media/scene-{1,2,3}.webm` + `.mp4` + poster `.avif/.jpg`) if supplied, or a **high-resolution photograph** (≥ 2560 px wide, AVIF/WebP) with a slow cinematic Ken Burns move (scale 1.00 → 1.08 over about 30 s, eased).
2. **Live atmospheric overlay** (canvas/WebGL, lazy-loaded): drifting cloud shadows across the ground, steam plumes rising from stacks (soft particle sprites), subtle heat shimmer above a flare stack, and a sun glint sweeping slowly across tank roofs and pipe surfaces.
3. **Flow layer** (SVG): thin light pulses in flare-orange and amber travelling along pipe-rack paths, suggesting product and supply flowing through the facility.
4. **Technical "supply chain" HUD** (SVG, blueprint-cyan, low opacity): fine lines that draw in to connect nodes labelled in mono type, **REQUIREMENT → SOURCING → SUPPLY → EXECUTION**, with small animated spec tags (e.g., `VALVE · ATEX`, `PUMP · 100 L/MIN`, `TANK · 20,000 BBL`). This is what turns a refinery picture into a procurement-and-project-support story. Keep it elegant and sparse.
5. **Readability scrim:** a gradient from `navy/55%` to transparent behind the text zones only.

### 3.4 Motion rules
- Purposeful, cinematic and restrained. Nothing should look like a game. Target 60 fps.
- Mouse parallax on desktop only (max 12–20 px per layer). Scroll parallax on all devices.
- Pause canvas/video when the tab is hidden or the stage is offscreen.
- With `prefers-reduced-motion`, or when WebGL/video fails, show static high-quality posters with the HUD lines drawn in (not animated). The site must still look premium.
- **Never ship a plain, empty background** on any homepage section, the services panel, or the quote form.

---

## 4. HOMEPAGE STRUCTURE — THREE FULL-SCREEN PANELS

The homepage is made of **three principal panels**, each at least one viewport tall, over the shared stage. Use smooth scroll with snap points (keep scroll-snap soft, so it doesn't fight trackpads). Show a small vertical progress indicator (01 / 02 / 03) on the right edge. Do not duplicate content between panels.

### PANEL 1 — Introduction & Our Services

**A. Headline (strong hierarchy, left-aligned, generous spacing):**
- Eyebrow (mono): `LAGOS, NIGERIA · INDUSTRIAL SERVICES & PROCUREMENT`
- Headline: **Connecting Industrial Requirements with Equipment, Technical Supplies and Project Support.**
- Supporting headline: **Through Reliable Procurement and Project Solutions.**
- Reveal the headline word by word with a mask slide-up, then the supporting line.

**B. Request a Quote — exactly ONE on the homepage**
- Position: **the top-right corner of the fixed header**, beside the hamburger icon.
- Style: solid flare-orange, bold uppercase label, subtle glow and pulse every ~6 s, magnetic hover on desktop. It must stand out clearly from the other navigation.
- It opens the **Procurement & Project Enquiries form** (Section 5).
- **There must be no other "Request a Quote" button anywhere on the homepage.** Other sections may link to services or details, but not to the quote form. Add a test or grep check for this.

**C. Our Services button**
- Keep it **in its existing position** with its existing role. (If the current code has no such button, place it as the primary in-panel button below the supporting headline, and tell me you did.)
- Clicking it **reveals the services in place** with a smooth expanding panel or slide-over above the stage. Do not navigate away from the homepage. Include a clear close/back control.

**D. Services panel content — services only**
- It shows **only JCO's actual services**: no company story, no industries, no marketing filler.
- Use the services already defined in the codebase. Check them against the company positioning and the mandates (procurement & equipment supply, technical & instrumentation supplies, fabrication & installation, storage tank inspection/calibration/cleaning/repair, industrial cleaning/blasting/protective coating, inspection/NDT/testing, facility maintenance & general contracting, fire & safety systems). Report any mismatch instead of silently changing the list.
- **Each service card** has: its own distinctive, relevant photo (never the same image on two services unless I have explicitly asked for that), title, a 1–2 sentence description, a small visual cue of the work or equipment involved, and a visible **Explore** button.
- **Explore** opens the full service detail (drawer or route; keep it consistent): overview, scope of work, typical activities, **equipment & materials used** (each with photo, name and description, following Section 6), related mandates pulled from `/data/mandates.ts`, and a "← Back to Services" control.
- *Example:* "Storage Tank Maintenance, Cleaning & Repair" shows real storage tanks and tank cleaning or repair work. Its detail lists the equipment involved (e.g., sludge pumps, blasting units, coating sprayers, gas detectors), each with a photo.

### PANEL 2 — About JCO Oil and Gas Services Limited

- Build it around the positioning in Section 1. Make the Nigerian identity explicit (Lagos-based, RC 1572769, incorporated 2019) and keep it readable for international buyers.
- Layout: a strong heading and short lead paragraph, then **4–6 visual content tiles** (e.g., Equipment Procurement · Technical Supplies · Maintenance Support · Fabrication · Inspection · Project Coordination). Each tile has a photo or animated icon and one line of text. **No long text blocks.**
- **"Learn more" buttons** open well-organised detail views. Suggested views: *Who We Are* · *How We Work* (requirement → sourcing → supply → execution) · *Track Record* (computed figures plus filterable mandates from data) · *QHSE Commitment*.
- Visuals: Black African procurement officers, engineers and technicians at work, plus equipment and supply-yard imagery.

### PANEL 3 — Target Markets & Industries

Five markets, each with a **distinct image or animated visual, a title, one line of positioning, and a "Details" button**:
1. **Oil and Gas Operators:** production facilities, flowstations, wellheads.
2. **Oilfield Services and Engineering Contractors:** field crews, technical equipment, engineering work.
3. **Refineries, Petrochemical Plants and Tank Farm Operators:** process units and storage tanks.
4. **Power Generation and Industrial Manufacturing Companies:** power plant, turbines, manufacturing machinery.
5. **EPC Contractors and Industrial Project Management Companies:** construction, installation, project execution sites.

**Details** opens a view explaining that industry's typical needs and how JCO's procurement, equipment supply, maintenance, fabrication and inspection apply to it, with a link to related services. Text and imagery must differ for each of the five. Base it only on real capabilities, with no invented case studies.

---

## 5. PROCUREMENT & PROJECT ENQUIRIES FORM

- Opens from the single Request a Quote button, as a `/quote` route or a full-screen overlay with its own URL hash.
- **Background:** its own animated scene, never plain. Technical line drawings of a valve, pump and flange draw themselves in (blueprint-cyan on a light steel ground), with faint RFQ "document" cards and flowing supply lines, all behind a frosted form panel. Readability first.
- **Fields (grouped in steps or sections):**
  - *Contact:* full name, company, job title, email, phone/WhatsApp
  - *Enquiry:* enquiry type (Procurement / Equipment Supply / Technical Supplies / Maintenance Support / Fabrication / Inspection & Testing / General Contracting / Other), industry (the five markets plus Other)
  - *Requirement:* item/service description, part numbers or specifications, quantity & unit, required standards (e.g., ATEX, API), required delivery date, delivery location
  - *Attachments:* RFQ, MTO, datasheet or drawings (PDF/XLSX/DOCX/images, size-limited)
  - *Message* and a consent checkbox
- Validation with clear inline errors. Show loading, success and error states.
- **Submission:** use an env-configured provider (`VITE_FORM_ENDPOINT` for Formspree or similar). If it isn't configured, fall back to a `mailto:` with a prefilled summary, and tell me in the report.
- Show "← Back to Home" at the top and in the success state. The browser back button must work.

---

## 6. EQUIPMENT, TOOLS & MATERIALS — PHOTO RULE (strict)

**Every tool, machine, equipment item, material or instrument mentioned anywhere on the site must have a matching photograph, its correct name and a clear description of what it is and what it's used for.**

Implement this as a system, not by hand:
- A single catalogue, `/data/equipment.ts`: `{ id, name, category, description, application, image, imageAlt, imageSource, imageLicense }`.
- Services, tiles and details **reference equipment by `id`**. They must not mention equipment in free text that has no catalogue entry.
- Add `scripts/check-assets.ts` (run in `npm run check`). It fails if any catalogue entry lacks an existing image file or alt text, if any service or industry is missing its image, or if two services share an image file without an `allowSharedImage` flag.
- Minimum catalogue coverage: industrial pumps (centrifugal, pneumatic, ATEX fuel transfer), valves (incl. solenoid/SOV), pressure regulators, air compressors (portable rotary screw), storage tanks, pipelines & pipe spools, flanges, fittings & camlock couplings, hydraulic tensioners/torque wrenches & high-pressure hoses, welding equipment, abrasive blasting units, protective coating materials & spray equipment, NDT/inspection instruments, pressure gauges & calibration fittings, gas/smoke detectors, ATEX extractor fans, cable glands, sensors and level switches. Add any other item the copy mentions.
- The photo must show **that exact type of item**. A generic "industrial" stock photo is not acceptable as a substitute.

---

## 7. PEOPLE & REPRESENTATION

- Wherever people appear, they must be **Black African professionals** (Black American where appropriate): engineers, procurement officers, technicians, project managers, maintenance crews, safety officers and operations staff.
- Show them in correct PPE and in realistic settings, respectfully and credibly. No stereotypes, no exaggerated or uncanny AI faces.
- **Look at every people image yourself** (open it and view it) before using it, and confirm it meets this rule.

---

## 8. ASSET STRATEGY (Claude Code cannot generate photos — plan for it)

1. **Manifest:** create `public/images/manifest.json` listing every required image slot: purpose, subject description, required people representation, target size, and status (`missing` / `placeholder` / `final`).
2. **Sourcing, in order of preference:**
   a. JCO's own photos in `public/images/jco/` (use them first whenever they fit).
   b. If `PEXELS_API_KEY` or `UNSPLASH_ACCESS_KEY` is in `.env`, search, download (never hotlink), convert to AVIF/WebP at responsive sizes, record source and license, and **view each image** to confirm it matches its subject and Section 7.
   c. Otherwise, write `docs/image-prompts.md` with a precise, photorealistic generation prompt for every missing slot (for Gemini/Imagen, or for scene video loops with Veo, using the reference image as a style guide), and use elegant labelled placeholders until the images arrive.
3. **Hero video loops:** support `scene-{1,2,3}` video files if present (≤ 6 MB each, 8–12 s seamless loops, muted, `playsinline`). Without them, the photo-plus-live-overlay approach in Section 3 is the default, and it must look fully finished on its own.
4. Never replace a requested animation with a static image just because it is easier.

---

## 9. NAVIGATION & HAMBURGER MENU

- Fixed header: logo on the left; **Request a Quote** and the **hamburger (☰)** on the right.
- **The hamburger menu must NOT list the three homepage panels** (Intro & Services, About, Target Markets). Remove them if they're there now. The panels stay on the homepage itself.
- The menu holds only genuine other destinations and utilities: e.g., Mandates & QHSE, Equipment Catalogue, Contact details (address, email, phone, map link), a company profile download (`[TO CONFIRM]` if no file exists), and social links. Keep Careers hidden behind its feature flag.
- Menu overlay: full-screen, with an animated industrial background (blueprint grid, slowly rotating gear outlines, flowing pipe lines) behind a frosted panel. Focus-trapped, closes on Esc, and keyboard accessible.
- Every inner page or detail view has "← Back to Home" and breadcrumbs. Scroll resets to the top on route change.

---

## 10. QUALITY, PERFORMANCE & ACCESSIBILITY

- Responsive at 360, 375, 768, 1024, 1440 and 1920 px, with no horizontal scroll. On mobile, keep the stage (lighter layers, fewer particles, smaller media).
- **Budgets:** LCP < 2.5 s on simulated 4G, CLS < 0.05, Lighthouse Performance ≥ 85 on mobile and ≥ 95 on desktop, and Accessibility ≥ 95. Preload the hero poster; lazy-load everything else; size images responsively.
- Semantic HTML, alt text on every image, visible focus states, AA contrast, and full keyboard use of menus, drawers, filters and the form.
- Per-page title/meta, Open Graph tags and Organization JSON-LD (using the Section 1 facts only).

---

## 11. BUILD PHASES (commit after each)

1. Audit & plan (report back, then continue)
2. Theme tokens, typography scale and header (single Quote button, hamburger cleanup)
3. Background stage: three scenes, layers, transitions and fallbacks
4. Panel 1: headline + Our Services reveal + service cards + Explore details
5. Panel 2: About tiles + Learn-more views
6. Panel 3: Five markets + Details views
7. Quote form with animated background and submission
8. Equipment catalogue, asset manifest, `check-assets` script, image sourcing or prompts
9. Responsive, performance and accessibility pass; Playwright screenshots; fixes

---

## 12. ACCEPTANCE CHECKLIST (report each as ✅ / ❌ with a note)

- [ ] Three homepage panels present, in order, with no duplicated content
- [ ] One animated background stage runs across all three panels with continuous scene transitions; reduced-motion and no-WebGL fallbacks still look premium
- [ ] No plain or empty backgrounds on the homepage, services panel, menu or quote form
- [ ] Exactly **one** Request a Quote button on the homepage, top-right of the header (verified by a test or grep)
- [ ] Quote form opens, validates, submits (or falls back to mailto) and has an animated background plus Back to Home
- [ ] Our Services button is in its original position and reveals services only
- [ ] Every service has its own image, description and Explore → detail with an equipment section
- [ ] About panel has visual tiles and working Learn-more buttons
- [ ] Five target markets each have distinct imagery and copy, plus a working Details button
- [ ] Hamburger menu contains none of the three homepage panels
- [ ] Every mentioned equipment item, tool or material has a matching photo, name and description; `npm run check` passes
- [ ] All people imagery shows Black African / Black American professionals, appropriately represented (viewed and confirmed)
- [ ] No invented clients, projects, certifications, statistics or locations; illustrative images are not presented as JCO assets
- [ ] Type hierarchy applied consistently; AA contrast everywhere over the animation
- [ ] Screenshots reviewed at 375 / 768 / 1440 / 1920; performance and accessibility budgets met (or gaps explained)
- [ ] Final report: changed files, remaining `[TO CONFIRM]` items, and the missing assets list

**Do not trade away any requirement for speed. If something truly can't be done as specified, implement the closest high-quality alternative and say exactly what differs.**
