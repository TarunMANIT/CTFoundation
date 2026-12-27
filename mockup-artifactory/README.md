# CT Foundation mockup kit

Pictures of CT Foundation designs on real things: visiting cards, T-shirts, ID cards, banners, a stage, phones and more. Ask Claude for a mockup, attach a design if you have one, and get a PNG.

## For Tarun: how to ask for a mockup

Say which item, and what should be on it. For example:

- "Show this poster on a wall." (attach the poster)
- "Put our Diwali post on a phone, on a yellow background."
- "Make a white volunteer T-shirt with the big pattern on the back."
- "Show an ID card for Kamal, and a certificate for the digital skills workshop."
- "Make a mockup of an umbrella." (Claude can build items that are not here yet)

In a chat outside this project, attach `mockup-artifactory-small.zip` first. It can make everything the full kit can, and leaves out only the finished pictures so that it is small enough to attach.

Ready now, before you ask for anything: 25 finished mockups in `mockups/ready-made/`, each in a wide and a portrait version. See them all in `overview.png`.

**These are pictures for showing an idea, not print files.** For printing, ask for a print file at the size, bleed and format your printer wants.

---

## For Claude: how to make a mockup

You need no other context than this folder. Work through these steps.

1. **Read** `facts.json` and `guides/brand-context.md`. Look at `overview.png`.
2. **Choose the scene** from the table below. Slots, sizes and options are in `guides/scenes.md`.
3. **Choose what goes on it.** Use a picture Tarun attached, a post from the social media kit, or one of the brand designs in `guides/designs.md`.
4. **Write** `mockups/YYYY-MM-DD-topic/mockup.json`, and copy any attached picture into the same folder. The closest file in `mockups/ready-made/` is a good start.
   ```json
   {
     "scene": "poster",
     "size": ["wide", "portrait"],
     "background": "leaf",
     "art": {
       "left": "attached-poster.png",
       "right": { "design": "poster", "theme": "pink", "headline": "Come and *ask*", "text": "Free for students." }
     }
   }
   ```
   Only `scene` is required. Any slot you leave out gets its brand design.
5. **Check a small version first**, then make the full one:
   ```
   node make/render.mjs mockups/YYYY-MM-DD-topic/mockup.json --draft
   node make/render.mjs mockups/YYYY-MM-DD-topic/mockup.json
   ```
   A draft takes a few seconds and a full picture up to a minute or two. It needs Node 22 or newer and any Chrome or Chromium, with nothing to install and no internet. Delete the draft afterwards.
6. **Open the PNG and look at it.** Check spelling, that nothing important is cropped, and that the design stands out from the background.
7. **Deliver** the PNG. Say which details are still placeholders.

### Which scene

| For | Scenes |
|---|---|
| Office | `visiting-cards`, `stationery`, `letterhead`, `receipt`, `certificate`, `notebook`, `sign` |
| People | `id-card`, `tshirt`, `cap`, `tote-bag`, `mug`, `pins` |
| Print | `brochure`, `report`, `poster` |
| Events | `standee`, `backdrop`, `banner`, `presentation` |
| Screens | `laptop`, `phone`, `phones`, `devices`, `posts` |

`letterhead` takes any A4 page and `receipt` takes any A5 slip.

### Which size

| Size | Pixels | Use |
|---|---|---|
| `wide` | 2000 x 1500 | Default. Presentations, documents, website |
| `portrait` | 1600 x 2000 | Instagram, Facebook and LinkedIn feed |
| `square` | 2000 x 2000 | WhatsApp |
| `story` | 1440 x 2560 | Stories and status |
| `landscape` | 2400 x 1350 | Slides and video |

The camera fits the item to any shape by itself.

### When the renderer stops or prints "Check"

- **The text does not fit.** Cut words.
- **It mentions tax relief, or asks for money.** `facts.json` does not confirm that yet. Change the wording. This check reads the words in the mockup file only, so look at attached pictures yourself.
- **The picture was cropped or padded.** Its shape differs from the slot. Use `{ "image": "x.png", "fit": "contain", "fill": "turmeric" }` to show all of it, with the design's own background colour as the fill. A story or a post on a phone needs this. Or make the design again at the slot size.
- **Telugu is not in the list.** No reader has checked that word. Tell Tarun.
- **No Chrome found.** Run `npx playwright install chromium`, or set `CHROME_PATH`.

### When no scene fits

Add a new one to `make/scenes.js`. `guides/scenes.md` shows how. It then works for every later request.

---

## Rules that always apply

1. **Nothing invented.** No made-up phone numbers, addresses, registration numbers, donors, results or partners. Unconfirmed details print as plain labels such as "Phone number".
2. **A mockup is not a record.** Never present one as a photo of a real event, a real certificate or a real receipt. If one is posted, the caption should say it is a design or a plan.
3. **No tax, 80G, 12A or CSR claims** until the registrations are confirmed.
4. **No photos of people, and no AI pictures of children.** People are drawn as the dot and the arch.
5. **Do not redraw the logo.** It comes from `make/brand.mjs`.
6. **Planned is not done.** No programme or event has started yet.

## What is in the folder

| Folder or file | What it holds |
|---|---|
| `mockups/ready-made/` | 25 finished mockups, each with the file that made it. The small .zip has only the files |
| `designs/` | The 26 brand designs as flat PNGs |
| `samples/` | Website screens and social posts used on the devices |
| `guides/` | Scenes, designs and brand context |
| `brand/` | Logo, icons, fonts and colours |
| `make/` | The code that draws everything |
| `overview.png` | Every mockup at a glance |
| `facts.json` | Confirmed facts. Keep it the same as the one in the social media kit |
| `telugu-words.json` | Telugu words with sound and meaning. No native reader has checked them yet |

After a change to the logo, colours or facts, run `node make/render.mjs --design all`, then render the ready-made mockups again.

Fonts are under the SIL Open Font License (`brand/fonts/`). The 3D engine is three.js, under the MIT licence (`make/vendor/`). The logo has not been checked against registered trademarks.
