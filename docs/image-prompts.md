# Image generation prompts: people & hero upgrades

All current photographs are licensed Wikimedia Commons images (see `/#/credits` and `public/images/manifest.json`).
**Status (completed):** these five slots now use reviewed Pexels photographs of Black African / Black professionals
(credited on `#/credits` and in the manifest). The prompts below are kept for a future custom JCO shoot or AI generation, to replace
the stock photos with photography of **Black African professionals in correct PPE** (brief §7). Use JCO's own photos first
(`public/images/jco/`). Otherwise generate with Gemini / Imagen using these prompts, or source from Pexels if a key is added.

**Shared style line (append to every prompt):** photorealistic, bright cloudy-noon daylight, crisp clarity, natural skin tones,
realistic proportions, correct PPE (hard hat, safety glasses, gloves, FR coveralls or hi-vis), shot on a 35 mm lens, f/5.6,
subtle depth of field, no logos, no text, no brand names, 3:2 landscape, 2400 px wide.

| Slot (file) | Prompt |
|---|---|
| `images/about/procurement.webp` | A Nigerian procurement officer, a woman in her 30s wearing a hi-vis vest over business attire and a white hard hat, reviews a printed RFQ and a tablet beside racks of boxed industrial valves in a clean Lagos warehouse. |
| `images/about/maintenance.webp` | A Black African maintenance technician in navy FR coveralls, hard hat, safety glasses and gloves services a skid-mounted industrial air compressor with a torque wrench at an outdoor energy facility. |
| `images/about/coordination.webp` | Three Black African project engineers (two men, one woman) in hard hats and hi-vis study an engineering drawing on a site table, with pipe racks and a steel structure in soft focus behind. |
| `images/markets/oilfield-services.webp` | A Nigerian oilfield service crew of four in red FR coveralls and white hard hats works on wellhead equipment and hydraulic hoses at an onshore site, with green vegetation and a clear sky. |
| `images/services/inspection.webp` | A Black African NDT technician in coveralls, hard hat and gloves holds an ultrasonic probe against a large steel pipe weld, reading a hand-held flaw detector. Industrial pipe rack behind. |

## Optional hero video loops (Veo), saved as `public/media/scene-{1,2,3}.webm/.mp4`
- **Scene 1:** a slow aerial drift over a sunlit coastal refinery with distillation columns, yellow-railed structures, pipe racks and white storage tanks; light steam from stacks; seamless 10 s loop; no people; no text.
- **Scene 2:** the camera descends between pipe racks to valves and pumps, with a fabrication bay and a supply yard with stacked line pipe; bright daylight; seamless 10 s loop.
- **Scene 3:** a lateral pan across a tank farm, with an offshore platform on a hazy sea horizon and a gas-turbine power plant; seamless 10 s loop.

After adding videos, set `video: { webm: 'media/scene-1.webm', mp4: 'media/scene-1.mp4' }` in `src/data/scenes.ts`.
