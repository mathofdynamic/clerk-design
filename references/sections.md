# Section patterns

All of these work with `assets/chamfer.css` and `assets/chamfer.js`. The full markup of most sections is in the templates: open the file named and copy the block under its ROLE comment. Only patterns that are not in a template have a snippet here.

| Section | Job | Where | Notes |
|---|---|---|---|
| `.announce` | One piece of news | template-home | 40px, dark, notched. Part of the look on homepages: keep it whenever there is one true thing to announce |
| `.top > .nav` | Navigation | all templates | Add `dark` to `<body>` or `.top` on dark pages |
| `.subnav` | Sibling pages of a product family | template-product | Sits under the nav; 4 to 6 links |
| `.hero.home` | Promise plus proof plus showcase | template-home | H1 `.d2` |
| `.hero.product` | Promise over embossed art | template-product | H1 `.d1`; `.medallion` holds one icon; keep the 128px bottom padding (the hero clips) |
| `.hero.split` | Promise beside a picture | below | H1 `.d3`; best for places and people |
| `.proof` | 2 numbers and 6 names | template-home | Two rows of 4; only true names. One row: add `one` |
| `.showcase` | Main parts of the offer | template-home | 3 or 4 tabs; stage 642px high |
| `.bento` dark | Depth on one theme | template-home, template-product | Rows must close flush: see fills |
| `.bento` light | Second theme | template-home | 4 cells: tall, two short, tall |
| `.marquee` + `.feats.n3` | How people use it | template-home | Real phrases, dishes, tasks, routes |
| `.duo` + `.logos` | Breadth in two lists | template-home | Thin outline icons; add `<b>Name</b>` under an icon when it needs a label |
| `.strip` | 4 quick facts | template-product | Ruled columns, no cards; put it right under a product hero |
| `.sidebyside` + `.acc` | Steps next to the product | template-product | `.flip` puts the picture first. Give each step a `.txt` and it opens on click; `data-panel` swaps a picture |
| `.arc` + `.feats.n4` | One idea, many sources | template-product | 10 orbs and one chip in the middle, always with the four facts under it |
| `.rails` | Two sides compared | template-product | Dotted lines with three nodes |
| `.sidebyside.window` + `.picks` | The bigger picture | template-product | `.ui.win.glow` 728px wide; `data-panel` on the rows swaps the window |
| `.voices` | Real quotes | template-home, template-product (dark) | 3 to 4 cards per column |
| `.faq` | Objections | template-home | 5 to 7 `<details>` |
| `.plans` | Prices | template-pricing | One `.hot`; `.switch` changes price and note; 6 to 12 lines per plan with grey `<small>` sub-lines where the facts allow |
| `.ledger` + `.entry` | Extras, included or paid | template-pricing | |
| `.panel` | One special offer, or the closing action on a dark page | template-pricing | Dark sections only (`.ctacard` is its light twin) |
| `.cmp` | Full comparison | template-pricing | Wrap in `.cmpwrap`; centred head with a `.tag`; `th.hot` with the accent button for the recommended plan |
| `.formpage` + `.formcard` | One form | template-contact | |
| `.ctacard` | Closing action | template-contact | Your own mark as the big `.emblem` |

## Bento fills that close flush (3 columns)
Order matters; `tall` spans two rows, `wide` two columns.
- 4 cells: tall, one, tall, one (2 rows)
- 5 cells: wide, one, one, one, one (2 rows)
- 6 cells: one, tall, one, tall, tall, one (3 rows; the product template drops to tall, one, tall, one)
- 9 cells: the 6 above, then a row of three
- 11 cells: the 9 above, then wide, one (the home template)
After building, look at the last row. If there is a hole, make a neighbour `wide`.

## Split hero
```html
<section class="hero split"><div class="traces show" data-traces="contour"></div><div class="wrap">
  <div class="copy"><p class="eyebrow">Orchard Lane, since 1988</p><h1 class="d3" style="margin-top:12px">Bread worth getting up for</h1>
    <p class="lede">Four loaves, two bakes a day and a queue that moves.</p>
    <div class="cta act"><a class="btn accent arrow" href="#">Order for tomorrow</a><a class="btn white" href="#">See the loaves</a></div></div>
  <div class="ui glow" style="overflow:visible"><img src="your-photo.jpg" alt="" style="border-radius:8px;aspect-ratio:4/3;object-fit:cover;width:100%"></div>
</div></section>
```

## Section on white, or dark on dark
Use `<section class="sec white rise">` for a pure white chapter between grey ones, and `<section class="sec dark black dip">` for a deeper black under a dark one. Section heads: `<div class="head center">` for centred, `<div class="head">` for left; add `.eyebrow` for a theme name or `.tag` for a mono label, not both.

## Light pricing
Remove `dark` from `<body>`, replace `sec dark black` by `sec`, drop `.aura`, and keep the plan cards dark: put `dark` on `.plans`.

## Mixing grounds
- Light page with a dark hero: leave `<body>` light and use `<header class="top dark">`.
- Dark page (`<body class="dark">`) with a light section: a direct child `.sec` or `.foot-main` without `dark` turns light by itself.
- Highlight (`.hot`) the plan you want most visitors to take, and only that one.

## Pictures for dark cells
```html
<div class="art"><span class="dial"><svg data-i="leaf"></svg></span></div>                      <!-- one object -->
<div class="art"><div class="slots"><i>4</i><i>0</i><i></i></div></div>                          <!-- codes, seats, days, doses -->
<div class="art"><div class="plate"><div>Oven</div><div>Flour</div><div>Baker</div></div></div>  <!-- a label or record -->
<div class="art"><div class="cone"></div></div>                                                   <!-- attention, range, search -->
```
`.read` is a one-line status, `.trail` a status with a history line (four short labels in its `<ul>`), `.unit` stacked things (shelves, racks, crates), `.node` round items joined with a `.wire` SVG. A `.wire` stretches over the art: its viewBox should match the cell (395 by 170 for short, 395 by 360 for tall) and dials sit at the end of its lines. Give neighbouring cells different kinds of picture, and add `lit` to about a third of the cells for a soft top light.

## Pictures for light cells
`.tiles` (portraits and blanks), `.rings` behind a group, `.chipbtn` (an action), `.segs` (choices), `.dashbox` with a `.ui` card in it, `.wire` with rounded bends between them.

## Product cards
`.ui` is any small interface or paper object: `.hd` header, `.row` lines, `.fld` + `.box` inputs, `.pillt` status, `.foot` footer, `.kpis`, `.bars` (`--v` is the height in percent). Keep text at 9 to 13px and fill it with plausible content for this brand. One `.glow` per section.

## Names row
`.logorow` fades at both ends and wants 5 to 7 names. With 3 or 4 add `few`.

## Code
Only for developer products: `<pre class="code">` with `<k>` for keywords and `<s>` for strings.
