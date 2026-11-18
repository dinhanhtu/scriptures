# DESIGN.md

Source of truth: `Scriptures.fig` (desktop frames 00, 03–05 plus six compact-mobile frames). The committed `docs/input/design/scriptures.fig` holds identical desktop frames but the superseded phone frames 01, 02, 06, 07. Reference exports live in `.figlens/exports/` (git-ignored).

## Design Read
> A printed Vietnamese prayer book on cream paper: light surfaces for reading, a dark night surface for projecting and remote control. Signature moment: the 1920×1080 projector slide with 112px congregation text.

## Color
Light (`Sách Kinh · Màu`): `paper #FAF6EE`, `sheet #FFFDF9`, `sunken #F2EBDD`, `ink #1F1C18`, `muted #5C5347`, `marian #19345E` (hover `#122747`), `rubric #8F2429` (tint `#F7ECEA`), `rule #D8CEBC`.

Night (`Projector dark`): `night #0B1220`, `night-text #FAF6EE` (17.4:1), `gold #F5C451` (11.6:1), `night-muted #94A3B8` (7.1:1).

Seasons (`Mùa phụng vụ`): Xanh `#356444`, Trắng/Vàng `#F5C451`, Đỏ `#8F2429`, Tím `#704579`. Used only as dots next to a text label; colour is never the only signal.

## Type
Inter 400–800 only, line-height 145% for UI. Reading: 22/36 default with A− / A / A+ (19, 22, 26px). Projector: kicker 32, leader 64, sung text 80, congregation 112/156, inside a 96px safe area.

## Geometry
1px `rule` borders. Phones (< 768px): buttons 40px high, 14px text, radius 8, padding 8/12; outline rows 40px; bottom nav 64px. This is deliberately smaller than the compact frames' 44px (owner decision); the frame notes below keep the Figma values. Tablet/desktop: buttons 52px, radius 12, padding 12/20; outline rows 52px. Cards radius 12, panels and remote cards 16. Desktop frames 1440 wide with 64px gutters; phone frames 430 wide with 24px gutters. Board 00 still lists 88/64px remote buttons and is out of date on that point.

## Screens
| Frame | Route | Notes |
|---|---|---|
| Sách kinh · Compact mobile (16:109) | `/` | 82px header (Sách Kinh + kicker), 3×3 novena grid of 56px cells (row gap 16, column gap 12), 4 mystery rows 84px, fixed 68px bottom nav with two 44px buttons. Desktop: two columns. |
| Kinh Mân Côi · Compact mobile (14:122) | `/scriptures/[slug]` | 68px header with 44px back tile, kicker, title, lead, 160×52 A−/A/A+ control, prose 22/36, 94px listening panel (Nghe kinh / Tạm dừng / Dừng), 68px nav with edge-aligned Mầu nhiệm / Tiếp. |
| 03 Thánh Lễ / Danh sách + Mobile (16:110) | `/worship` | Phone: 68px header with inline Sách kinh / Thánh Lễ links, no bottom nav. Hero + full-width "Soạn bộ lễ mới", "Bản minh họa" beside the list heading, set card, "Một bộ lễ, ba màn hình" panel, four Mass parts in a 2×2 grid. |
| 04 Thánh Lễ / Soạn lễ + Mobile (16:111) | `/worship/editor` | Desktop: breadcrumb header with save, outline · info + section editor · preview aside. Phone: breadcrumb stacked under the logo; order info → 15-part outline → section editor → preview; sticky 76px save bar. |
| 05 Máy chiếu / 16:9 | `/worship/[slug]/present` | Night slide: kicker top-left, badge top-right, centred congregation text, reference / response bottom-left, slide count bottom-right. Auto-hiding dock. Blanked state uses plain `night`. |
| Điều khiển / Nhập PIN · Compact mobile (16:112) | `/worship/[slug]/control` | Night, 80px header, centred heading, four 64px PIN boxes, 44px gold connect button. |
| Điều khiển / Trực tiếp · Compact mobile (16:113) | `/worship/[slug]/control` | Status row + title header, gold-bordered "Đang chiếu" card, "Tiếp theo" card, collapsible extra controls, 44px next/previous pinned to the bottom. |

## Motion
150ms colour/border transitions only; Lottie praying hands on loading and 404, static under `prefers-reduced-motion`.
