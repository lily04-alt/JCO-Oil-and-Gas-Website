# Enquiry form: how to switch it on

The site has one enquiry form, used in two places: the **Request a Quote** page (`#/quote`, opened from the header button) and the closing **Request a Quote** section at the bottom of the homepage. Both send through the same code (`src/views/Quote.tsx`).

**Current state (demo):** no form service is configured, so pressing **Submit Enquiry** opens the visitor's email app with the enquiry pre-filled and addressed to `sales.jcoservicesltd@gmail.com`. No enquiry is stored or sent by the website itself. Do not describe the form as "working" until one of the options below is set up and a test enquiry has arrived.

The form already has:

- validation on each step (required fields, email format, phone format, delivery date not in the past, consent)
- a hidden spam trap (`_gotcha`): if a bot fills it, the form shows success and sends nothing
- sending, success and error states (the error message points visitors to `info@jcoltd.com`)
- an email subject line in the form `JCO website RFQ: <enquiry type> · <company>`

## Option A: Formspree (any host)

1. Create a form at formspree.io, signed in with the mailbox that should receive enquiries.
2. In the Formspree form settings, set the recipient(s): for example `sales.jcoservicesltd@gmail.com` as the main recipient and `info@jcoltd.com` as a copy. Each address has to be confirmed from its inbox.
3. Copy the endpoint (`https://formspree.io/f/xxxxxxx`).
4. Set it at build time:
   - **Locally:** create `.env` with `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx`
   - **On Netlify:** Site configuration → Environment variables → `VITE_FORM_ENDPOINT`
5. Rebuild and redeploy, then send a test enquiry and check that it arrives.

File attachments need a paid Formspree plan. On the free plan, ask visitors to email attachments, or keep the mailto fallback.

## Option B: Netlify Forms (only when hosted on Netlify)

1. Set `VITE_FORM_ENDPOINT=netlify` in Netlify's environment variables and redeploy.
2. The hidden `<form name="rfq" data-netlify="true">` in `index.html` registers the form at deploy time. The site then posts to `/` with `form-name=rfq`.
3. In Netlify → Forms → `rfq` → Form notifications, add email notifications to `sales.jcoservicesltd@gmail.com` and `info@jcoltd.com`.
4. Send a test enquiry and check that it shows under Forms and reaches both inboxes.

Netlify Forms accepts uploads up to 8 MB per submission. The form allows up to 10 MB per file, so large attachments may fail. Ask visitors to email very large files.

## WhatsApp

- The floating WhatsApp button (every page) and the "Chat on WhatsApp" buttons (homepage enquiry section and Contact) open `https://wa.me/2348130791418` with the message "Hello JCO Oil and Gas Services, I would like to make an enquiry."
- To change the number or the message, edit `whatsapp` and `whatsappUrl` in `src/data/company.ts`.
- **[CONFIRM WITH JCO]** that 0813 079 1418 is the WhatsApp line.
