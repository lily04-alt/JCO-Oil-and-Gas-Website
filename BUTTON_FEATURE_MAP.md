# Button and feature map

Every interactive control on the site, what it does, and whether it was tested. "Tested" means checked by `scripts/click-check.mjs`, which follows every link on 22 routes at desktop and mobile sizes (796 controls, no errors). Items marked **(new)** were added in Changes 5–7.

## Site-wide

| Control | Where | What it does | Tested |
|---|---|---|---|
| JCO logo | Header | Returns to the top of the homepage | ✔ |
| **Request a Quote** | Header (the site's only "Request a Quote" button) | Opens the Request a Quote page `#/quote` | ✔ |
| Menu (☰) | Header | Opens the full-screen menu | ✔ |
| **WhatsApp** floating button (new) | Bottom right, every page | Opens `wa.me/2348130791418` in a new tab with "Hello JCO Oil and Gas Services, I would like to make an enquiry." Hides itself while a footer or the enquiry form is on screen, so it never covers the footer or the Submit button | ✔ link, ✔ hide behaviour (desktop and mobile) |
| Progress rail 01–04 | Right edge, homepage (desktop) | Scrolls to each homepage panel; **04 Request a Quote** added | ✔ |
| Skip to content | Keyboard focus | Jumps to the main heading | ✔ |
| Concept ribbon | Bottom edge | Notice only (not clickable) | n/a |

## Menu

| Control | What it does |
|---|---|
| Our Services, Products & Equipment Catalogue, Project Activity, QHSE Commitment, Contact Details | Open those pages |
| **Integrity & Governance** (new) | Opens `#/about/integrity` |
| Office address | Opens Google Maps in a new tab |
| info@ / sales@ email, both phone numbers | Email (`mailto:`) and call (`tel:+234…`) links |
| Image credits | Opens `#/credits` |
| Close / Esc | Closes the menu |

## Homepage

| Panel | Control | What it does |
|---|---|---|
| 01 Hero | Our Services | Opens the Services slide-over |
| 01 Hero | About JCO | Scrolls to panel 02 |
| 02 About | Who We Are, How We Work, Project Activity, QHSE Commitment | Open the About pages (unchanged: four buttons) |
| 02 About | Six tile links | Open the related About page |
| 03 Markets | Details (×5) | Open each market page |
| **04 Request a Quote** (new) | Enquiry form: Continue / Previous / Submit Enquiry | Four-step form with validation per step. Submit opens a pre-filled email to sales@ until a form service is configured (FORMS.md) |
| 04 | Address, emails, phones | Map, `mailto:` and `tel:` links |
| 04 | **Chat on WhatsApp** (new) | Same WhatsApp link as the floating button |
| Footer | info@, sales@, both phones, Contact, Image credits | As labelled |

## Our Services (slide-over)

| Control | What it does |
|---|---|
| Close / backdrop / Esc | Returns to the homepage |
| **Procurement • Engineering • Construction strip** (new) | Each pillar links to its lead service page: Procurement → Industrial Procurement; Engineering → Inspection & Asset Integrity; Construction → Fabrication & Installation |
| Explore (×6) | Opens each service page |
| **Equipment we source: 11 photo cards** (new) | Hover, tap or keyboard focus reveals "Typical use" (always shown on mobile) |
| **Full equipment catalogue** (new) | Opens `#/equipment` |
| **Need something not listed? Contact us** (new) | Opens `#/contact` |

## Inner pages

| Page | Controls |
|---|---|
| Service pages (×6) | Back to Services, breadcrumbs, Next service |
| About pages | Tabs: Who We Are, How We Work, Project Activity, QHSE Commitment, **Integrity & Governance (new)**. Project Activity has year filters and links to services |
| QHSE | **Integrity & Governance card (new)** opens the Integrity tab |
| **Integrity & Governance (new)** | **Request our policy** opens an email to info@jcoltd.com with the subject "Request: JCO Anti-Bribery and Corruption Policy" |
| Market pages (×5) | View service links, Back to Home, Next market |
| Equipment catalogue | Category filters, search, equipment cards |
| Contact | Open map, info@ and sales@ emails, both phones, **Chat on WhatsApp (new)** |
| Request a Quote `#/quote` | Back to Home, the same four-step form (ids are prefixed so both copies can exist) |
| Image credits | 71 source links, each opening the original photo page |

## Form features

- validation on each step, with errors announced to screen readers and focus moved to the first error
- hidden spam trap (`_gotcha`)
- sending, success and error states
- file checks (type, 10 MB each, 20 MB total)
- Formspree or Netlify Forms via `VITE_FORM_ENDPOINT`; email fallback when unset
- see FORMS.md for setup
