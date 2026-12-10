# Patina Homeware: project handoff

Landing page for **Patina Homeware**, a brand selling pre-owned furniture and interior pieces
to an American audience. Site language: **English (US)**. Stack: **Astro 7**, static site,
hosted later on Hostinger.

Full project context (idea, audience, references, design system, decisions) is in **`PROJECT.md`**.
Brand images are in `docs/brand/`.

Read `AGENTS.md` too (Astro dev server notes: use `astro dev --background`).

## Working rules (important)

- Work on the git branch **`landing-v1`**. Never commit, push or publish. The owner does that.
- Write clean, readable code. CSS naming follows **BEM** (`block__element--modifier`).
  One component per section, styles scoped inside the component. Global CSS only holds
  tokens, reset and shared blocks (`.wrap`, `.section`, `.eyebrow`, `.title`, `.lead`, `.btn`).
- No CMS, no cart, no favorites yet. Those are **phase 2**, do not build them now.
  Product cards are added by hand in `src/data/products.json`.
- Do only what is asked; the owner gives commands step by step.

## Concept

- Seller: the client's moving and junk-removal company supplies the furniture. The brand is
  presented **separately** from that company. Do not mention it, and do not emphasise
  "give us your furniture". The site only sells.
- Positioning: premium, clean, calm, trustworthy. "Furniture with a past. Ready for its next home."
- Model for phase 1: curated shop with a showcase. Each piece is one of a kind.
  Buying flow: choose a piece, Inquire / text / call, pickup or delivery.

## Visual style

Palette (tokens in `src/styles/global.css`):
verdigris `#5f8b7e` (the only accent green), deep green `#0f2924`, bronze `#b58d4f`,
ivory `#f6f2ea`, ink `#15211e`.
Fonts: Cormorant Garamond (display, serif) + Montserrat (UI), loaded from Google Fonts in `Layout.astro`.
Logo: serif "PATINA" over widely tracked "HOMEWARE" (`Logo.astro`).
No generated patina textures: the owner rejected them as looking like camouflage. Green blocks
are flat `#5f8b7e` with ivory text; imagery comes from real photos. Keep product areas clean and light.

## Done so far (uncommitted, never built or run)

Nothing has been compiled or viewed in a browser yet. First step: run it and fix any errors.

- `src/config.ts`: site settings and placeholder contacts
- `src/types/product.ts`, `src/data/products.json` (sample products)
- `src/styles/global.css`, `src/layouts/Layout.astro`
- `src/components/`: `Logo`, `Header`, `Hero`, `Intro`, `ProductCard`,
  `Collection`, `Categories`, `Quality`, `HowItWorks`, `Delivery`, `About`, `Faq`
- `src/scripts/header.ts` (sticky header, mobile menu)
- `public/favicon.svg`; `.env.example`

## Still to build

1. **`src/components/InquiryForm.astro`**, props `idPrefix`, `tone` (`light` | `dark`).
   Root: `<form class="form" data-inquiry-form data-webhook={site.inquiryWebhook} data-email={site.email}>`.
   Fields: hidden `item`, `name` (required), `email`, `phone`, `zip`, `message`, plus a
   honeypot `company` (hidden from users, `tabindex=-1`). At least one of email or phone required
   (validate with `setCustomValidity`). BEM: `form__row`, `form__field`, `form__label`,
   `form__input`, `form__textarea`, `form__submit`, `form__status` (`aria-live`), `form__success`.
   Form state via `data-state="idle|sending|sent|error"`.
2. **`src/components/InquiryDialog.astro`**: native `<dialog class="dialog" data-inquiry-dialog>`
   with panel, close button, title (`data-dialog-title`), optional item label (`data-dialog-item`),
   the form, and alternative channels (Text us link, phone). Clicking the backdrop closes it.
3. **`src/scripts/inquiry.ts`**:
   - Any `[data-inquire]` click opens the dialog and passes `data-item`.
   - `[data-text-us]` links get `href = sms:<phone>?&body=<encoded message>`
     (message mentions the item when known).
   - Submit: ignore if honeypot filled. If `data-webhook` is set, `fetch` POST the data as
     **FormData** (a simple CORS request, no preflight) to the **Make** custom webhook, with extra
     fields `source` (page URL) and `submittedAt`. On success show `form__success`. On failure show
     an error with phone and email fallback. If no webhook is set, fall back to a `mailto:` link
     with the details prefilled.
4. **`src/components/Contact.astro`** (`section--dark`): heading, contact list
   (Call, Text, Email, Instagram, Visit, Hours from `src/config.ts`) and an inline `InquiryForm`
   with `tone="dark"`.
5. **`src/components/Footer.astro`**: logo, anchor links, copyright.
6. **`src/pages/index.astro`**: compose `Layout` + `Header`, `Hero`, `Intro`, `Collection`,
   `Categories`, `Quality`, `HowItWorks`, `Delivery`, `About`, `Faq`, `Contact`, `Footer`, `InquiryDialog`.
   Replace the placeholder `index.astro` that the Astro starter created.

## Then verify

- `npm run dev` and view the page at desktop and mobile widths; `npm run build` must pass.
- Check that the patina texture looks good (hero, category tiles, product placeholders).
  Tune thresholds in the `feColorMatrix` values in `Layout.astro` if blotches are too strong or weak.
- Check anchors, sticky header, mobile menu, dialog open/close, keyboard focus, form validation.

## Placeholders to replace before launch

- Phone `(555) 555-0100`, email `hello@patinahomeware.com`, Instagram link, location and hours
  (`src/config.ts`).
- Make webhook URL: copy `.env.example` to `.env` and set `PUBLIC_INQUIRY_WEBHOOK`.
- Sample products in `src/data/products.json` (names, prices, sizes); add real photos to `public/products/`.
- Copy in Quality, Delivery and FAQ is a draft. The owner and client must confirm delivery,
  payment and viewing policies.
- `public/favicon.ico` is still the Astro default.
