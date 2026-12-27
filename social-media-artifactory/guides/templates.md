# Templates

See them all in `template-gallery.png`. Each has a file to copy in `examples/`.

## Fields every template takes

| Field | Meaning |
|---|---|
| `template` | One of the twelve below |
| `theme` | `ink`, `pink`, `turmeric`, `leaf`, `night`, `mist` or `white` |
| `size` or `sizes` | `portrait` (default), `square`, `story`, `reel`, `landscape`, `thumbnail` |
| `headline` | Put `*stars*` around words to highlight them. `\n` forces a line break |
| `text` | One or two short sentences |
| `kicker` | A small line at the top, such as a programme name |
| `seed` | Any word or number. Change it to shuffle the tiles |
| `name` | File name. Left out, the folder name is used |

Highlighted words change colour on `ink`, `night`, `turmeric`, `mist` and `white`. On `pink` and `leaf` they stay the same, because no other colour reads well there.

## The twelve

| Template | Extra fields | Keep it to |
|---|---|---|
| `tiles` | `word`, `cta` | Headline of 8 words |
| `statement` | | 10 words |
| `word` | `word` (needed) | Headline of 9 words |
| `event` | `date`, `time`, `venue`, `for`, `icon`, `cta` | Headline of 4 words. An empty date prints "To be announced" |
| `list` | `items` (up to 5, each `name` and `text`), `numbered` | 4 items read best |
| `quote` | `quote`, `by` (both needed) | 25 words |
| `programme` | `icon` (needed), `word` | Headline of 3 words |
| `number` | `number`, `source` (both needed) | The source says where the figure comes from |
| `person` | `figure` (0, 1 or 2), `word` | Name, then role in `text` |
| `photo` | `photo`, `alt`, `consent`, `focus` | Set `consent` to `true` only when it is on file. `focus` such as `"50% 20%"` moves the crop |
| `muggu` | | 5 words |
| `cta` | `cta` (needed), `word` | Prints the account name from `facts.json` once there is one |

`word` takes a key from `telugu-words.json`, such as `chaduvu`.

`icon` is one of: `learning-support`, `scholarships`, `mentorship`, `career-guidance`, `event`, `volunteer`, `partner`, `promise`, `story`, `question`, `safety`, `give`, `place`, `time`.

## Carousels

Use `slides`. Fields outside it apply to every slide, and each slide can change them. Page numbers are added for you.

```json
{
  "name": "exam-tips",
  "template": "programme",
  "slides": [
    { "template": "tiles", "theme": "turmeric", "headline": "Three things to do the week before an exam" },
    { "theme": "ink", "icon": "time", "headline": "Plan", "text": "Write down what is left, then give each topic a day." },
    { "template": "cta", "theme": "pink", "headline": "Send this to a friend", "cta": "Share it" }
  ]
}
```

Open with the promise, put one point on each slide, and end with one action. Five to seven slides is enough.

## Commands

```
node make/render.mjs posts/my-post/post.json                 # make it
node make/render.mjs posts/my-post/post.json --size story    # one other size
node make/render.mjs posts/my-post/post.json --pdf           # also a PDF, for LinkedIn
node make/render.mjs posts/*/post.json                       # make many
```
