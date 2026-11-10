# DESIGN.md

Source of truth: `docs/input/design/scriptures.fig` (frames 00–07). Reference exports live in `.figlens/exports/` (git-ignored).

## Design Read
> A printed Vietnamese prayer book on cream paper: light surfaces for reading, a dark night surface for projecting and remote control. Signature moment: the 1920×1080 projector slide with 112px congregation text.

## Color
Light (`Sách Kinh · Màu`): `paper #FAF6EE`, `sheet #FFFDF9`, `sunken #F2EBDD`, `ink #1F1C18`, `muted #5C5347`, `marian #19345E` (hover `#122747`), `rubric #8F2429` (tint `#F7ECEA`), `rule #D8CEBC`.

Night (`Projector dark`): `night #0B1220`, `night-text #FAF6EE` (17.4:1), `gold #F5C451` (11.6:1), `night-muted #94A3B8` (7.1:1).

Seasons (`Mùa phụng vụ`): Xanh `#356444`, Trắng/Vàng `#F5C451`, Đỏ `#8F2429`, Tím `#704579`. Used only as dots next to a text label; colour is never the only signal.

## Type
Inter 400–800 only, line-height 145% for UI. Reading: 22/36 default with A− / A / A+ (19, 22, 26px). Projector: kicker 32, leader 64, sung text 80, congregation 112/156, inside a 96px safe area.

## Geometry
1px `rule` borders, radius 8 (rows), 12 (buttons, cards), 16 (panels, remote). Touch targets ≥ 52px; remote "Trang tiếp" 88px, "Trang trước" 64px. Desktop frames 1440 wide with 64px gutters; phone frames 430 wide with 24px gutters.

## Screens
| Frame | Route | Notes |
|---|---|---|
| 01 Sách kinh / Điện thoại | `/` | Header (Sách Kinh + section kicker), 3×3 Roman-numeral novena grid, 4 mystery rows, fixed bottom nav (Sách kinh / Thánh Lễ). Desktop: two columns. |
| 02 Kinh Mân Côi / Đang nghe | `/scriptures/[slug]` | Back tile + book name, kicker, title, lead, A−/A/A+ segmented control, prose, sticky listening panel (Nghe kinh / Tạm dừng / Dừng), Mầu nhiệm / Tiếp nav. |
| 03 Thánh Lễ / Danh sách | `/worship` | Hero + "Soạn bộ lễ mới", set card (season dot, demo label for the sample), "Một bộ lễ, ba màn hình" aside, four Mass parts. |
| 04 Thánh Lễ / Soạn lễ | `/worship/editor` | Breadcrumb header with save, 15-part outline, Mass info card (season radios, PIN), one selected section editor, projector preview + PIN aside. |
| 05 Máy chiếu / 16:9 | `/worship/[slug]/present` | Night slide: kicker top-left, badge top-right, centred congregation text, reference / response bottom-left, slide count bottom-right. Auto-hiding dock. |
| 06 Điều khiển / Nhập PIN | `/worship/[slug]/control` | Night PIN boxes, gold connect button. |
| 07 Điều khiển / Trực tiếp | `/worship/[slug]/control` | Gold-bordered "Đang chiếu" card, "Tiếp theo" card, collapsible extra controls, large next/previous buttons. |

## Motion
150ms colour/border transitions only; Lottie praying hands on loading and 404, static under `prefers-reduced-motion`.
