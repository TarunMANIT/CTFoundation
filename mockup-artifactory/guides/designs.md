# Brand designs

Each one is drawn flat, then placed on an item. All 26 are in `designs/` as PNGs.

In a headline, put `*stars*` around words to highlight them, and use `\n` for a line break. Text shrinks to fit, and the renderer stops if it cannot. Change `seed` (any word or number) to shuffle the tiles.

| Design | Pixels | Fields (default) |
|---|---|---|
| `card-front` | 1050 x 600 | `name` (Full name), `role` (Role), `word` (empty) |
| `card-back` | 1050 x 600 | `theme` (ink), `word` (disha) |
| `letterhead` | 1240 x 1754 | `date` (Date), `to` (Recipient name / Organisation / Address), `greeting` (Dear recipient,), `body` (Letters are set in Figtree at 10 to 11 points, aligned left, with generous margins. /  / Keep one idea to a paragraph, and say what you are asking for in the first two sentences. /  / Sign off with a name, a role and a direct way to reply.), `sign` (Name / Role, CT Foundation) |
| `envelope` | 1320 x 660 | `to` (Recipient name / Address line / City and PIN code) |
| `receipt` | 1488 x 1050 | `headline` (Donation receipt), `rows` (a list, see below), `note` (Sample layout. Registration details go here once they are confirmed.) |
| `certificate` | 1754 x 1240 | `headline` (Certificate of completion), `intro` (This is to confirm that), `name` (Student name), `text` (completed the programme name, held at the venue on the date.), `signs` (a list, see below) |
| `notebook` | 1000 x 1450 | `theme` (ink), `headline` (Notes for *what comes next*), `text` (empty) |
| `id-front` | 640 x 1010 | `name` (Full name), `role` (Role), `label` (Volunteer), `figure` (0), `number` (ID number), `valid` (Valid until) |
| `id-back` | 640 x 1010 | `theme` (pink), `headline` (If you find this card, please return it.), `text` (Return address), `emergency` (Emergency contact) |
| `tee-front` | 1200 x 1500, clear | `on` (ink), `art` (mark) |
| `tee-back` | 1200 x 1500, clear | `on` (ink), `headline` (Every child deserves *a turn.*), `label` (Volunteer) |
| `badge` | 900 x 900, clear | `on` (night) |
| `tote` | 1400 x 1500, clear | `on` (white), `headline` (Talent is everywhere. *Opportunity* is not.) |
| `mug` | 2400 x 928 | `theme` (white), `headline` (Every child deserves *a turn.*) |
| `pin` | 900 x 900 | `theme` (ink), `art` (mark) |
| `brochure` | 2376 x 1680 | `panels` (a list, see below), `note` (Programmes we are planning) |
| `brochure-cover` | 792 x 1680 | `theme` (white), `headline` (Every child deserves *a turn.*), `text` (Free education, scholarships and mentors. Starting in Andhra Pradesh and Telangana.) |
| `report-cover` | 1240 x 1754 | `theme` (leaf), `headline` (What we did, and what we learned), `text` (Annual report, year) |
| `report-spread` | 2480 x 1754 | `theme` (turmeric), `headline` (Where the money goes), `text` (Income and spending, set out by programme.), `icon` (give), `title` (What each page will answer), `points` (a list, see below) |
| `poster` | 1400 x 1980 | `theme` (ink), `headline` (Every child deserves *a turn.*), `text` (Free education, scholarships and mentors. Starting in Andhra Pradesh and Telangana.), `word` (chaduvu), `icon` (empty) |
| `sign` | 2400 x 600, clear | `on` (ink) |
| `standee` | 850 x 2000 | `theme` (pink), `headline` (Ask what comes *after school*), `text` (Career guidance for students and their parents. Free to attend.), `icon` (career-guidance) |
| `backdrop` | 2400 x 1200 | `theme` (ink), `headline` (Every child deserves *a turn.*), `text` (empty) |
| `podium` | 700 x 900 | `theme` (white) |
| `banner` | 2400 x 960 | `theme` (ink), `headline` (Come and ask about *what comes next*), `text` (Free for students and their parents), `word` (randi) |
| `slide` | 1920 x 1080 | `theme` (white), `headline` (One clear statement for each slide), `text` (Support it with one piece of evidence, one picture or one short list.) |

- `theme` is `ink`, `pink`, `turmeric`, `leaf`, `night`, `mist` or `white`.
- `word` takes a key from `telugu-words.json`, such as `disha`.
- `icon` is one of `learning-support`, `scholarships`, `mentorship`, `career-guidance`, `event`, `volunteer`, `partner`, `promise`, `story`, `question`, `safety`, `give`, `place`, `time`.
- `art` on `tee-front` is `mark` (small, on the chest), `logo` or `line` (large tiles). On `pin` it is `mark`, `person` or `muggu`, and an `icon` or `word` replaces it.
- `figure` on `id-front` is 0, 1 or 2. It stands in for a portrait.
- `on` is the fabric colour. The renderer sets it for you.
- Cards and letterheads also take `phone`, `email` and `website`. Better still, fill them in once in `facts.json`.

Lists, with an example of each:

```json
{ "design": "receipt", "rows": [["Receipt number", ""], ["Received from", "Donor name"]] }
{ "design": "certificate", "signs": ["Programme lead", "Trustee"] }
{ "design": "brochure", "panels": [{ "theme": "ink", "headline": "Mentorship", "text": "One short line.", "icon": "mentorship" }] }
{ "design": "report-spread", "points": [["What came in", "Every source of income."]] }
```

A brochure has three panels.

To save one flat design: `node make/render.mjs --design poster`. To add a design, add an entry to `make/designs.mjs`.
