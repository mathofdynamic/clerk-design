# Dashboard mode: product screens, admin, settings

For any logged-in product: a clinic desk, a shop back office, a fleet tool, a school admin. The look is light only and measured from 25 real screens. **The style is the constant. Navigation, pages, columns and words come from the product.**

Use `assets/dash.css` + `assets/dash.js` and never `chamfer.css` with them. Marketing chapters, glass pills, cut corners and engraved art do not belong here.

## 1. Plan before you copy a template
Write down:
1. **Who opens this, and what do they decide?** Name the job ("release today's orders"), not the page type.
2. **The records.** Three to six nouns the product really has, and the main one.
3. **The navigation**, grouped by how people work. A small product needs one flat panel. A large one gets inner panels with a back arrow. Never keep the template's groups.
4. **The screen mix.** Pick what the job needs:

| Screen | Use when | Start from |
|---|---|---|
| Record list | people search, compare, open | `template-dashboard.html`, view `groups` |
| Overview | people check what needs attention | `template-dashboard.html`, view `today` |
| Record detail | people read and change one thing | `template-detail.html` |
| Settings or a long form | rules and preferences | `template-settings.html` |
| Log with inspector | many small events, one opened beside the list | snippet A |
| Start page for a new account | nothing exists yet | shortcut cards (snippet B) above an empty table |

Delete the view, menu, dialog or side card you do not need. A control that does nothing is worse than none.

## 2. The idea that makes it recognisable
**White page, pale tray, white panel.** Every block is a `.d-tray` (#fafafb, 16px radius, 4px padding) with its title on the grey, and a white `.d-panel` (12px radius, hairline ring, 2px shadow) inside it. Table headings and pagers also sit on the grey; only rows are white. Notes and actions about the block go in `.d-tray-foot`. Panels never float alone on the page and trays never nest.

## 3. Rules with numbers
- **Shell:** sidebar 241px in tray grey, top bar 52px white, both with a #ececee hairline. Content up to 1152px wide with 24px gutters.
- **Sidebar:** switcher, find field (name what it finds, such as "Find a van..."), links 32px high with 16px line icons in #90909d, 12px group labels. The current link is a #e4e4e6 block with dark text, **never the accent**. At most one card above the account row.
- **Type:** Geist only. Page title 20/28, tray title 16/22, everything else 14/20 or 12/16. Two weights: 420 and 550. Geist Mono for codes and IDs only. No size above 28px, and that one only for a headline number.
- **Colour:** ink #2b2b34, secondary #5f5f6f, faint #adadb7. The accent appears in the main button, links, switches, checks, avatars, the notification count and charts. Green, orange and red mean state and nothing else.
- **Top bar:** left, the one scope that changes every page (season, site, month) with a dot and up-down arrows; right, the notification button and one small global action. Use them when the product has them; an empty top bar looks unfinished. The account row can carry a small grey `.d-plan` pill for a role or plan.
- **Page head:** title at the left, hairline 24px under it, content 32px below. With tabs, the tab line replaces the hairline (use `.d-head` without `line`). No description under the page title unless it changes what people do.
- **Buttons:** 32px high, 24px for small, radius 6px. White ones carry a faint grey fade at the bottom; the main one has a light top and a darker lower edge. One `.primary` per region: one in the top bar at most, one in the page. Extra actions inside trays are `.d-act` text in the accent.
- **Chips:** `.d-chip` (dashed outline) is a filter people can press. Show plain counts as grey 12px text. In a table, tag the exceptions and leave the normal state as text when most rows share it.
- **Lists:** toolbar first (280px search, white buttons, main action at the far right), then the table. Rows are 77px with a 40px avatar and two lines of text, 53px with one line, 40px with `.compact` for logs. Row actions show on hover at the far right. An empty value is a hyphen in the text colour.
- **Avatars:** round for people (`data-face="1..n"`), square with 8px radius for things. Give only the main record an avatar.
- **Status:** `.d-tag` 18px high, tinted 4% with a thin ring. One tag per row, words not colours alone.
- **Detail:** crumb, 48px avatar with title and one line of state, white button plus main button, tabs, then an 896px column and a 217px column of facts. Trays are 24px apart. Inside a panel, group with space first; use a hairline row only between separate subjects. Page buttons, uploads included, are the 32px size.
- **Year grid:** grey cells by default, accent only on days when something happened. If most days would be coloured, use a line chart or leave it out.
- **Forms:** label 14px, help text 12px **above** the field, field 32px, rows separated by hairlines inside one panel. A switch goes left of its label. A master switch sits in the tray head and hides its panel. Read-only values are grey fields with a copy button.
- **Danger:** last on the page, `.d-tray.danger`, one row per action, and a dialog that says what will happen.
- **Dialogs:** 576px (440px with `.sm`), white body on a grey foot, over a blurred scrim. Menus are 8px radius with 28px items; destructive items are red after a rule.
- **Phones:** the sidebar becomes a drawer, facts move above the content, `.hide-s` cells drop out. Mark every column that is not essential with `hide-s`.

### Derived, not measured
The reference had no data in its charts and no dirty form, so these are our extension of its empty frames: the line over a dot texture (`.d-chart`), bar charts, filled tick meters (`.d-ticks`), filled year grids (`.d-heat`), the timeline (`.d-steps`), toasts, drawers, the loading rows and the save bar. Keep them as quiet as the rest: one accent, no gridlines, labels only at the ends.

## 4. Behaviour (all in `dash.js`)
| Want | Write |
|---|---|
| Icon | `<svg data-i="box"></svg>`; names are in the `I` list at the top of `dash.js`; `class="duo"` for the 32px two-tone version |
| Inner menu | `<nav data-nav="orders" hidden>` opened by `data-open-nav="orders"` |
| Several views in one file | `<section data-view="x">` opened by `data-go="x"`; exactly one without `hidden` |
| Tabs | `role="tablist"`, buttons `role="tab" data-panel="id"` |
| Menu, dialog | `data-menu="id"`, `data-dialog="id"`, `data-close` |
| Table search, sorting, paging, columns, filter | `data-table` on the table and `data-for="tableId"` on the controls; give rows `data-status="…"` for filters |
| Reload with loading rows | `<button class="d-btn icon" data-reload data-for="tableId">` |
| Loading button | `aria-busy="true"`; disabled is `disabled` |
| Form with save bar | `<form data-save>` with a `.d-save` inside |
| Line or bar chart | `<div class="d-chart" data-points="3,5,4" data-labels="1 May,31 May" data-type="bar">`; no points gives the empty dotted frame |
| Year grid | `<div class="d-heat" data-year="2026" data-days="2026-03-02:3,…">`; `data-sample="7"` makes sample values, `data-weekdays="135"` limits the days |

The table's no-match state is built in. For a table with no records at all use an `.d-empty` in a panel: icon tile, 17px title, one sentence, one white button.

## 5. Snippets (made-up content, replace it)
**A. Log with inspector** (use `<main class="d-page wide">`)
```html
<div class="d-toolbar"><div class="d-chips"><button class="d-chip" type="button" aria-pressed="false" data-filter="kind" data-value="Door" data-for="log"><svg data-i="addc"></svg>Doors</button></div>
  <div class="right"><span class="d-pick sm"><select aria-label="Period"><option>Last day</option></select></span><button class="d-btn icon sm" type="button" data-reload data-for="log" aria-label="Refresh"><svg data-i="refresh"></svg></button></div></div>
<div class="d-split">
  <div class="d-tray"><div class="d-table-wrap"><div class="d-scroll"><table class="d-table compact" id="log" data-table><thead><tr><th>Event</th><th>Place</th><th>Time</th></tr></thead><tbody>
    <tr data-kind="Door" aria-selected="true"><td><b class="mono">door.opened</b>&ensp;Side door opened</td><td>Hall B</td><td class="num">14:02</td></tr></tbody></table></div></div></div>
  <div class="d-tray"><div class="d-tray-head" style="min-height:39px;padding-block:8px"><span class="d-sub" style="margin:0">Event</span></div><div class="d-panel" style="padding:16px"><h3 class="d-sub">Details</h3><dl class="d-kv"><div><dt>Place</dt><dd>Hall B</dd></div><div><dt>Opened by</dt><dd>Night guard</dd></div></dl></div></div>
</div>
```
**B. Shortcut cards** (two to four, only for real first steps)
```html
<div class="d-cards" style="--n:3"><article class="d-card lead"><div><svg data-i="truck" class="duo"></svg><h3>Add your first van</h3><p>Plate, size and driver. Routes need at least one.</p><button class="d-btn sm" type="button"><svg data-i="plus"></svg>Add van</button></div></article> … </div>
```
**C. Setting rows as a table:** first cell `<b>Name</b><div class="d-desc">What it does</div><div class="d-tags"><span class="d-tag bad">Blocks</span><hr><span class="d-tag">Orders</span></div>`, then a `.d-spark`, a `.d-tag`, and a gear button in `td.act.show`.

**D. Choices:** `.d-opt` with `.d-check` (checkbox or radio) or `.d-switch`, a `<b>` label and one 12px line. Put dependent fields in `.more` below the line.

**E. Option folds:** `<details class="d-fold"><summary>Advanced<svg data-i="down"></svg></summary><div>…</div></details>`.

## 6. Do not
- No accent-coloured sidebar, header band, card or row; no gradient beyond buttons, avatars and the plan tag.
- No row of four KPI cards with big numbers by default. Use one chart panel beside one meter panel, or no numbers at all.
- No panel straight on the page, no borders around trays, no drop shadow on anything except menus and dialogs.
- No uppercase labels, no bold 700, no emoji, no coloured icon tiles.
- No copy of the reference's pages: no identity, login or API vocabulary unless the product is about that.

## 7. Checklist
- [ ] Navigation, columns and tray order come from this product; nothing from Lanewise or the pool remains.
- [ ] Every block is tray plus panel; table heads and pagers sit on grey.
- [ ] One accent set in BRAND; the current link is grey.
- [ ] One primary button in the page. Every menu, dialog and tab opens something real.
- [ ] Empty, no-match, loading and disabled states make sense for this product.
- [ ] Tab key reaches everything with a visible ring; Escape closes menus and dialogs.
- [ ] Screenshots at 1440 and 390: no sideways scroll, no clipped text, first column readable on a phone.
