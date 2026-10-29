# DESIGN.md

## Design Read
> Reading this as: devotional prayer book & reader for Vietnamese Catholic worshippers, **editorial/handcraft-warm missal (*Sách Kinh Giấy Kem*)** language, signature moment: **Interactive Liturgical Rosary Lectern ("Suy Niệm Hôm Nay") with figurative SVG Rosary medallion**.

What makes it unforgettable: instead of a SaaS card template, the app opens like a cream-paper Vietnamese Catholic *Sách Kinh* printed in charcoal and red liturgical rubrics, anchored by a live weekday Rosary mystery lectern with an SVG Marian cross-and-beads medallion.

### Candidate Directions Considered
1. **Safe — Clean Marian Alabaster:** crisp white cards with Marian blue sans-serif; clear, but still reads like a generic web app.
2. **Winner — Sách Kinh Giấy Kem (chosen by user):** warm rag-cream paper (`#FAF6EE`), Marian ultramarine (`#19345E`), and traditional Catholic red rubrics (`#8F2429`) with Vietnamese serif prayer prose; honors printed Vietnamese prayer books while maximizing daytime and mobile legibility.
3. **Unexpected — Candlelit Vigil Dark:** deep sanctuary charcoal with candle gold; atmospheric at night, heavier for daytime parish reading.

### Ambition Dials
- `VARIANCE`: 6 — asymmetric `7/5` hero split, numbered Roman-numeral novena ledger vs `2×2` Rosary folio, full-bleed Marian antiphon pause.
- `MOTION`: 3 — contemplative devotional restraint: Lottie prayer hands on loading/404, smooth CSS state transitions (`180ms`), static under `prefers-reduced-motion: reduce`.
- `DENSITY`: 4 — airy prayer-book margins and `65ch` reading measure so long prayers breathe.

## Color
Source: user-approved *Sách Kinh Giấy Kem* direction (custom material derivation from printed Vietnamese Catholic missals; contrast ratios measured via WCAG 2.2 relative luminance):
- `--color-paper` / `--color-ink`: `#FAF6EE` / `#1F1C18` (**15.74:1** AAA)
- `--color-sheet` / `--color-ink`: `#FFFDF9` / `#1F1C18` (**16.70:1** AAA)
- `--color-sunken` / `--color-muted`: `#F2EBDD` / `#5C5347` (**6.36:1** AA, **7.00:1** on `#FAF6EE`)
- `--color-marian` / `--color-marian-fg` (primary action): `#19345E` / `#FFFDF9` (**12.20:1** AAA; `#19345E` on `#FAF6EE` is **11.50:1**)
- `--color-rubric` / `--color-rubric-tint` (liturgical red accent): `#8F2429` (**7.94:1** on `#FAF6EE`, **8.43:1** on `#FFFDF9`, **7.40:1** on `#F7ECEA`)
- `--color-rule` / `--color-focus`: `#D8CEBC` / `#19345E`
- **Big-Screen Projector Dark (`sanctuary-dark` on `/worship/[slug]/present`):** canvas `#0B1220`, primary lyric/reading text `#FAF6EE` (**17.4:1** AAA), liturgical gold rubric `#F5C451` (**11.6:1** AAA), muted priest prompt `#94A3B8` (**7.1:1** AAA) — eliminates projector glare in church sanctuaries while keeping an instant toggle to *Sách Kinh Giấy Kem* (`#FAF6EE`).
## Type
Source: user preference — preserved established `Inter` typeface (Google Fonts SIL OFL, full Vietnamese glyph coverage):
- **Display & Headings:** `Inter` (700, 800) — hero `clamp(2.25rem, 4.5vw, 3.5rem)`, line-height `1.08`, tracking `-0.025em`.
- **Prayer Prose (Body):** `Inter` (400, 500, 600, italic) — reader sizes `1rem` / `1.125rem` / `1.25rem`, line-height `1.8`, max measure `65ch`.
- **UI Controls & Rubrics:** `Inter` (500, 600) — `0.75rem–0.875rem`, spaced uppercase rubrics (`0.14em` tracking).
## Geometry
- Container: `max-w-5xl` (`1024px`) on index, `max-w-3xl` (`768px`) on prayer reader.
- Borders & Radii: crisp `1px solid var(--color-rule)` missal frames with restrained `4px–10px` corners; double-ruled prayer folio sheet; zero glassmorphism or heavy drop shadows.

## Components
- **Masthead (`Navbar`):** sticky warm-paper bar with Marian cross mark, *Sách Kinh* title, and direct links (*Trang chủ*, *Tuần 9 Ngày*, *Kinh Mân Côi*).
- **Today's Lectern (Hero Anchor):** figurative SVG Rosary medallion + weekday-aware 4-mystery selector previewing real DB mysteries.
- **Novena Ledger:** 9-row Roman-numeral (`I–IX`) ordered index with rubric numerals, serif day heading, and prayer opening line.
- **Prayer Folio (`Card` + `TtsButton`):** sibling day/mystery switcher, audio lectern bar (`Nghe kinh` / `Tạm dừng` / `Dừng`) + `A- / A / A+` font scale, rubric-colored `<em>` responses, styled `/` breath-pause marks.
- **Worship Slide Projector & Remote (`/worship`, `/worship/editor`, `/worship/[slug]/present`, `/worship/[slug]/control`):** full-bleed `100vw × 100vh` big-screen slide stage with liturgical vestment color indicator (`Xanh`, `Trắng`, `Đỏ`, `Tím`), bold congregation (`Cđ:`) responses, auto-interleaved *Đáp Ca* & hymn refrains, auto-hiding presenter dock, and PIN-synced mobile controller with current + next slide preview.

## Composition
- Home (`/`): `masthead → 7/5 missal hero + Rosary lectern → parish worship projector banner → 9-day Novena ledger → Marian invocation band → 2×2 Rosary mystery folio → colophon footer`
- Worship Projector (`/worship/[slug]/present`): `full-bleed liturgical slide stage (kicker + citation → large reading/lyric body → bold congregation response) + auto-hiding bottom control dock`
## Motion
- `160–220ms` opacity/color/border transitions on interactive controls; SVG bead highlight on mystery tab switch; Lottie praying-hands emblem on loading & `/404` (paused under `prefers-reduced-motion: reduce`).

## Responsive Behavior
- `< 768px` (`375px` phone): hero stacks single-column with Today's Lectern directly below intro; Novena ledger condenses numeral + title cleanly; reader toolbar wraps audio and `A-/A/A+` controls with `>= 44px` tap targets; sibling strip scrolls horizontally with native snap.
- `>= 1024px` (`1280px` desktop): `7/5` asymmetric hero split, wide editorial ledger rows with excerpt column, `2×2` Rosary folio.
