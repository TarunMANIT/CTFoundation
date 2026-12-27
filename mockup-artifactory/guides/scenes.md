# Scenes

Each scene is a small 3D set. A slot is a place where a design goes. Draw or export designs at the slot size for the sharpest result.

| Scene | What it shows | Slots, in pixels | Options (default) |
|---|---|---|---|
| `visiting-cards` | Visiting cards | `front` 1050 x 600<br>`back` 1050 x 600 |  |
| `stationery` | Stationery set | `letter` 1240 x 1754<br>`envelope` 1320 x 660<br>`front` 1050 x 600<br>`back` 1050 x 600<br>`notebook` 1000 x 1450 |  |
| `letterhead` | Letterhead or any A4 page | `page` 1240 x 1754 |  |
| `receipt` | Receipt or any A5 slip | `slip` 1488 x 1050 |  |
| `certificate` | Certificate in a frame | `certificate` 1754 x 1240 | `frame` (night) |
| `notebook` | Notebook | `cover` 1000 x 1450<br>`second` 1000 x 1450 | `strap` (white) |
| `id-card` | ID card on a lanyard | `front` 640 x 1010<br>`back` 640 x 1010 | `strap` (ink) |
| `tshirt` | T-shirt, front and back | `front` 1200 x 1500 clear<br>`back` 1200 x 1500 clear | `colour` (ink), `show` (both) |
| `cap` | Cap | `badge` 900 x 900 clear | `colour` (night), `brim` (turmeric) |
| `tote-bag` | Tote bag | `print` 1400 x 1500 clear | `colour` (white), `handles` (night) |
| `mug` | Mug | `wrap` 2400 x 928 | `colour` (white) |
| `pins` | Badges | `a` 900 x 900<br>`b` 900 x 900<br>`c` 900 x 900<br>`d` 900 x 900<br>`e` 900 x 900 |  |
| `brochure` | Three-fold brochure | `outside` 2376 x 1680<br>`cover` 792 x 1680 |  |
| `report` | Annual report or booklet | `cover` 1240 x 1754<br>`spread` 2480 x 1754 |  |
| `poster` | Posters on a wall | `left` 1400 x 1980<br>`right` 1400 x 1980 | `frame` (white) |
| `sign` | Raised logo on a wall | `logo` 2400 x 600 clear | `depth` (1) |
| `standee` | Roll-up standee | `left` 850 x 2000<br>`right` 850 x 2000 | `count` (2) |
| `backdrop` | Event stage and backdrop | `backdrop` 2400 x 1200<br>`podium` 700 x 900 | `audience` (true) |
| `banner` | Hanging cloth banner | `banner` 2400 x 960 |  |
| `laptop` | Laptop | `screen` 1920 x 1200 |  |
| `phone` | One phone | `screen` 1080 x 2324 | `colour` (night) |
| `phones` | Three phones | `left` 1080 x 2324<br>`middle` 1080 x 2324<br>`right` 1080 x 2324 | `colour` (night) |
| `devices` | Laptop, tablet and phone | `laptop` 1920 x 1200<br>`tablet` 1660 x 2360<br>`phone` 1080 x 2324 |  |
| `presentation` | Slides on a big screen | `slide` 1920 x 1080 | `audience` (true) |
| `posts` | Social media posts | `a` 1080 x 1350<br>`b` 1080 x 1350<br>`c` 1080 x 1350<br>`d` 1080 x 1350<br>`e` 1080 x 1350<br>`f` 1080 x 1350 |  |

**Clear** slots are prints on fabric or raised letters. Use a PNG with a transparent background there, or the fabric will show a box.

## Fields in mockup.json

| Field | Meaning |
|---|---|
| `scene` | One from the table |
| `size` | One size or a list: `wide`, `portrait`, `square`, `story`, `landscape` |
| `background` | A brand colour, or `[floor, wall]` for two. `"clear"` gives a transparent background without a ground shadow |
| `art` | One entry for each slot you want to change |
| `options` | Those in the table, plus `turn` (camera left or right, in degrees), `height` (camera height, 0 to 90) and `zoom` (1 is normal) |
| `name` | File name. Left out, the folder name is used |
| `samples` | Quality, 64 by default. Use 128 if shadows look streaky |

Colours are `ink`, `pink`, `turmeric`, `leaf`, `night`, `mist` and `white`. A hex value also works, for example to match a T-shirt supplier.

## What a slot takes

- A picture: `"screen": "my-screen.png"`. The path is from the mockup file, or from this kit's main folder.
- A picture with settings: `{ "image": "photo.png", "fit": "contain", "fill": "mist", "focus": "50% 20%" }`. `cover` crops to fill, `contain` shows everything.
- A brand design: `{ "design": "poster", "headline": "..." }`. See `designs.md`.

Prints on the T-shirt, cap and tote pick a readable logo and text colour from the fabric colour.

## Good choices

- Pick a background that the design does not use as its own main colour.
- Use `mist` when the design is busy. Use a strong colour when the item is white.
- `tshirt` with `"show": "front"` or `"back"` shows one shirt, larger.
- `standee` with `"count": 1` shows one stand.
- `sign` works with any transparent logo, such as a joint sign with a partner who has agreed to it.

## Adding a scene

Add an entry to `make/scenes.js`, copying the one closest to it. `build(k)` gets a kit with everything needed:

| Call | Makes |
|---|---|
| `k.card(w, h, depth, radius, k.art("slot"))` | A board or card with artwork on the front |
| `k.sheet(w, h, k.art("slot"), { bend })` | Paper or cloth that bends |
| `k.fabric(w, h, { outline, paint, height })` | Soft fabric cut to a shape, with folds |
| `k.slab`, `k.cyl`, `k.ball`, `k.tube`, `k.strap`, `k.lathe` | Plain solids |
| `k.raised(w, h, depth, "slot")` | Raised letters |
| `k.arch`, `k.quarter`, `k.halfDisc`, `k.person`, `k.pencil` | Brand props |
| `k.lay(thing, x, z, degrees, lift)` | Lays it on the table |
| `k.stand(thing, x, z, degrees)` | Stands it on the floor |
| `k.add(thing)` / `k.prop(thing)` | Puts it in the scene. The camera frames what was added, and ignores props |

Measure everything in centimetres, with real sizes. y is up. Give the scene a `view` (`table`, `room` or `wall`) and a `camera` of [turn, height] in degrees. Check it with `--draft` in both `wide` and `portrait`, then add it to the tables here and in the README.
