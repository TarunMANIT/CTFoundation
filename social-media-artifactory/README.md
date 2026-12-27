# CT Foundation social media kit

Everything needed to run CT Foundation's social media: profile pictures, covers, patterns, templates, captions and a plan. Ask Claude for a post, attach whatever it is about, and get a PNG that is ready to upload.

## For Tarun: how to ask for a post

Say what the post is for and attach anything useful (a note, a photo, an event plan). For example:

- "Make a post announcing our career guidance day on 14 February at ZP High School, Guntur. 10 am to 1 pm."
- "Turn this report into a carousel for Instagram and LinkedIn."
- "Make a story asking for mentors."
- "Make a Telugu word post about friendship."

You get the PNG, the caption, the hashtags and the alt text. In a chat outside this project, attach the .zip of this kit first.

Ready now, before you ask for anything: `profile-pictures/`, `covers/` and nine finished posts in `posts/starter-set/`. Setting up the accounts is covered in `guides/profile-setup.md`.

---

## For Claude: how to make a post

You need no other context than this folder. Work through these steps.

1. **Read** `facts.json`, `guides/brand-context.md` and `guides/voice-and-captions.md`. For fields and examples, use `guides/templates.md`, and look at `guides/template-gallery.png`.
2. **Find the one idea** in what Tarun sent. One post holds one idea. If there are several, make a carousel.
3. **Choose a template** from the table below, and a theme colour that differs from the last few posts in `posts/`.
4. **Write the post file** at `posts/YYYY-MM-DD-topic/post.json`. Copy the closest file in `examples/` to start.
5. **Render it** from this folder:
   ```
   node make/render.mjs posts/YYYY-MM-DD-topic/post.json
   ```
   The PNG appears beside the file. It needs Node 22 or newer and any Chrome or Chromium, with nothing to install.
6. **Open the PNG and look at it.** Check spelling, line breaks, names, dates and whether the main point is clear at phone size. Fix and render again.
7. **Write** `caption.md` in the same folder: caption, up to five hashtags, alt text.
8. **Deliver** the PNG files and paste the caption into the reply, so Tarun can post straight away. Say if anything needs checking.

If an account name, date, venue or figure is missing, do not invent it. Use what is there, make the post, and say what is missing.

### Which template

| Tarun wants to | Template |
|---|---|
| Say something general, introduce, invite | `tiles` |
| Make one strong statement | `statement` |
| Share a Telugu word | `word` |
| Announce an event | `event` |
| Explain steps, rules or a checklist | `list` |
| Share someone's words | `quote` |
| Explain a programme or topic | `programme` |
| Report one result | `number` |
| Introduce a team member, mentor or volunteer | `person` |
| Show what happened at an event | `photo` |
| Mark a festival, say thank you | `muggu` |
| Ask for one action, or end a carousel | `cta` |

### Which size

| Size | Pixels | Use |
|---|---|---|
| `portrait` | 1080 x 1350 | Default. Instagram, Facebook and LinkedIn feed, and carousels |
| `story` | 1080 x 1920 | Instagram and Facebook stories, WhatsApp status |
| `reel` | 1080 x 1920 | Reel and YouTube Shorts covers. Words sit in the middle |
| `square` | 1080 x 1080 | WhatsApp messages |
| `landscape` | 1200 x 630 | Link previews |
| `thumbnail` | 1280 x 720 | YouTube thumbnails |

Put `"sizes": ["portrait", "story"]` in the file to make several at once, or add `--size story` to the command. Add `--pdf` to a carousel to get the PDF that LinkedIn needs.

### When the renderer stops or prints "Check"

- **The text does not fit.** Cut words. Do not work around it.
- **It mentions tax relief, or asks for money.** Those facts are not confirmed in `facts.json`. Change the wording. Update `facts.json` only when Tarun confirms the fact.
- **Telugu is not in the list.** The word has not been checked. Tell Tarun, and suggest a Telugu reader looks at it. Add it to `telugu-words.json` once checked.
- **No Chrome found.** Run `npx playwright install chromium`, or set `CHROME_PATH`.

### When no template fits

Build a page from `make/brand.mjs`, which has the logo, icons, tiles, muggu and colours, and add it to `make/templates.mjs` as a new template so it can be used again. Keep to the visual rules in `guides/brand-context.md`.

---

## Rules that always apply

1. **Nothing invented.** No made-up numbers, students, quotes, partners or results.
2. **Planned is not done.** No programme or event has started yet. Write "we plan to" until `programmes_started` in `facts.json` is true.
3. **No tax, 80G, 12A or CSR claims** until the registrations are confirmed.
4. **No photo without written consent** from everyone who can be recognised. For a child, that is a parent or guardian. First name only, and never the school, address or marks.
5. **No pictures of children made by AI, and no stock photos.** The brand look is abstract shapes and icons. Use `photo` only for real pictures from real events.
6. **Ability before hardship.** Never pity.
7. **At most one donation request in every ten posts,** and none until donations are open.

## What is in the folder

| Folder or file | What it holds |
|---|---|
| `profile-pictures/` | Eight profile pictures. `01-ink-blue-main` is the one to use everywhere. `round/` has cut-out versions |
| `covers/` | Facebook page, group and event, LinkedIn page and personal, YouTube and X |
| `highlight-covers/` | Eleven Instagram highlight covers |
| `patterns/` | Tile and muggu backgrounds, as PNG and SVG |
| `frames/` | Clear-centre frames for supporters, volunteers, mentors and event photos |
| `video/` | Reel end card, YouTube end screen, watermark and corner logos |
| `brand/` | Logo, 14 icons, fonts and colours |
| `posts/` | Every post, with its PNG and caption. `starter-set/` has the first nine |
| `examples/` | One file to copy for each template |
| `guides/` | Brand context, templates, voice and captions, content plan, profile setup |
| `make/` | The code that draws everything |
| `overview.png` | A quick look at the main pieces |
| `facts.json` | Confirmed facts. Update it when Tarun confirms one |
| `telugu-words.json` | Telugu words with sound and meaning |

After changing the logo, colours or an icon in `make/brand.mjs`, run `node make/build-assets.mjs` to redraw the fixed files.

Fonts are Anek Latin, Anek Telugu and Figtree, under the SIL Open Font License. Licences are in `brand/fonts/`. The logo has not been checked against registered trademarks.
