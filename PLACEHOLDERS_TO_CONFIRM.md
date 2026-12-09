# Placeholders and points to confirm with JCO

Nothing below has been invented to fill a gap. Each item is shown on the site as **[TO CONFIRM]**, marked **[CONFIRM WITH JCO]** in the code, or written in deliberately general terms until JCO confirms it.

## Company details (shown on the site)

| # | Item | Where it appears | Current value | What we need |
|---|---|---|---|---|
| 1 | MD/CEO name | Who We Are, Contact, JSON-LD | Francisca Ahalikechi Onyinyechi (from you) | The policy document is signed "Timothy James, MD/CEO". Please confirm the website should show Francisca Ahalikechi Onyinyechi. |
| 2 | WhatsApp line | Floating button, homepage enquiry, Contact | 0813 079 1418 | Confirm this number is on WhatsApp and staffed. |
| 3 | Which email receives quotes | Quote form fallback, FORMS.md | sales.jcoservicesltd@gmail.com, copy to info@jcoltd.com | Confirm the routing, then set up Formspree or Netlify Forms (FORMS.md). |
| 4 | Company profile PDF | Menu | [TO CONFIRM] | Supply the PDF, or leave it hidden. |
| 5 | Social media links | Menu | [TO CONFIRM] | Supply the URLs, or confirm there are none. |
| 6 | QHSE policy, certifications, registrations (NUPRC, NCDMB, ISO) | About → QHSE | [TO CONFIRM] | Supply the certificates. Nothing is claimed until they arrive. |
| 7 | Map pin | Contact "Open map" | Google Maps search for "51 Lekki Gardens Phase 2, Lekki, Lagos" | Confirm the pin lands on the right building, or send a share link. |

## New in Changes 5–7

| # | Item | Where | Note |
|---|---|---|---|
| 8 | The 11 "Equipment we source" families | Our Services gallery | Taken from your brief. Confirm the list matches what JCO actually supplies; remove or add families as needed (`src/data/sourcing.ts`). |
| 9 | "Typical use" lines | Gallery hover text | General industry uses, not claims about JCO jobs. Confirm the wording. |
| 10 | Gallery photos | Our Services gallery | Representative Unsplash photos. Replace with JCO's own photos if available. The "Compressors" photo shows blue rotating machinery with an intake filter, not certainly a compressor: replace it first if JCO has a better image. |
| 11 | Which services sit under each pillar | Pillars strip (Services) | Procurement → Procurement and Logistics; Engineering → Inspection and Maintenance; Construction → Fabrication and Coating. Each pillar links to the first service in its group. Confirm the grouping. |
| 12 | "Raise a concern in confidence by email" | Integrity & Governance | The policy tells employees to report to HR (anonymously if they wish). It does not name an external channel. We pointed clients and suppliers to info@jcoltd.com. Confirm, or give a dedicated address. |
| 13 | "Request our policy" | Integrity & Governance | Opens an email to info@jcoltd.com. Confirm JCO is happy to send the policy on request. |
| 14 | Integrity text | Integrity & Governance | A public summary of the Anti-Bribery, Corruption, Fraud and Search policy. Internal sections (investigation and search powers, discipline, termination, the ₦5,000 gift threshold) are deliberately left out. Ask JCO's Director of Administration to approve the summary. |

## Decisions for you (not changed, because the brief says do not replace or remove existing content)

| # | Item | Detail |
|---|---|---|
| 15 | One photo used twice | `images/about/fabrication.webp` appears as the "Fabrication" About tile on the homepage and again beside the company facts on Who We Are. Say if you want the Who We Are image swapped for a new one. |
| 16 | Equipment cards repeat across service pages | 12 of 36 equipment cards (e.g. air compressor, gas detector, storage tank) appear on two or three service pages, because they are relevant to each. This is how the live site works. Each photo is one file, never a duplicate of another photo. Say if you want each card to appear on one service page only. |
| 17 | Project Activity records | About → Project Activity lists activity records without client names. Confirm JCO is happy for these to be public. |
| 18 | Hero eyebrow | The hero reads "Lagos, Nigeria · Industrial Services & Procurement", and the hero facts show "Head office: Lekki, Lagos". Say if you want the eyebrow itself to read "Head office: Lekki, Lagos". |

## Before going live

- Confirm JCO has authorised the site to be published, and on which domain.
- The "JCO Website Concept: Proposal Demonstration" ribbon stays on until then.
- Set up and test the form service (FORMS.md). Until then the form opens the visitor's email app.
