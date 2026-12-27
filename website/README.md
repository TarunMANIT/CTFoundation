# CT Foundation website

React, Tailwind CSS v4 and GSAP, built with Vite.

## Run it

Needs Node 22 or later.

```sh
npm install
npm run dev      # local site with live reload
npm run build    # finished site in dist/
```

Put `dist/` on any static host. Every address must load `index.html`. The files for Netlify (`public/_redirects`) and Vercel (`vercel.json`) already do this.

## Change the words

Most wording is in `src/data/content.ts`: contact details, menus, programmes, promises and events. Longer page text is in `src/pages/`.

## Before launch

- [ ] Have the founders approve the letter on the About page. It is a draft written for them.
- [ ] Confirm the promises on the scholarship, volunteer, donation, story and partner pages. They commit the foundation to real work, such as background checks and yearly reports.
- [ ] Add email, phone and address in `src/data/content.ts`.
- [ ] Set `VITE_FORM_ENDPOINT` (see `.env.example`). Until then the forms say that nothing was sent.
- [ ] Set `VITE_DONATION_URL` only after a chartered accountant has confirmed the registrations.
- [ ] Add a privacy policy, since the forms collect personal details.
- [ ] Have a fluent Telugu reader check the words in `src/data/content.ts`.

## Colours

Set in `src/index.css`: `ink`, `pink`, `turmeric`, `leaf`, `night`, `mist`, `slate`. Use them as `bg-ink`, `text-pink` and so on. Text on `leaf` and `turmeric` is always `night`.

## Motion

Shared motion is in `src/components/motion.ts`. Tiles, the climbing line and the muggu have their own files beside it. All motion is off for visitors who ask their device for less.

## Licences

Fonts: SIL Open Font License 1.1, in `src/assets/fonts/`. GSAP: GreenSock standard no-charge licence.
