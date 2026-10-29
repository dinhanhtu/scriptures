# PRODUCT.md

## Product
Vietnamese Catholic devotional prayer web application (*Sách Kinh*) serving two traditional Marian prayer collections from Convex: *Tuần 9 ngày* (Novena to Our Mother of Perpetual Help, 9 days) and *Kinh Mân Côi* (Holy Rosary, 4 mystery cycles).

## Primary Audience & Task
Vietnamese-speaking Catholic worshippers reading or listening to daily novena prayers and Rosary mysteries on mobile or desktop.

## Supplied Brand & Content Facts
- Brand/credit present in repo: `Scriptures` / Vietnamese молитва corpus, footer credit `DAT`.
- Convex database (`scriptures` table) holds 13 verified entries:
  - 9 sequential novena prayers (`tuan-9-ngay-1` … `tuan-9-ngay-9`, `name: "Tuần 9 ngày"`, `Ngày thứ nhất` … `Ngày thứ chín`).
  - 4 Rosary mystery cycles (`kinh-man-coi-su-vui`, `kinh-man-coi-su-sang`, `kinh-man-coi-su-thuong`, `kinh-man-coi-su-mung`, `name: "Kinh Mân Côi"`), each containing its traditional liturgical weekday assignment in the prayer text.
- Browser-native Vietnamese text-to-speech (`window.speechSynthesis`, `vi-VN`) with play, pause, resume, and stop controls.

## Allowed Capability Claims
- Read the 9 days of *Tuần 9 ngày Kính Đức Mẹ Hằng Cứu Giúp*.
- Read the 4 mystery cycles of *Kinh Mân Côi* and view which mystery corresponds to the current weekday.
- Listen to prayers read aloud in browser speech synthesis (`Nghe kinh` / `Tạm dừng` / `Tiếp tục` / `Dừng đọc`).
- Adjust prayer reading text size (`A-` / `A` / `A+`) in the browser.

## Explicit Constraints & Non-Goals
- No user accounts, notifications, forms, donations, or external policy pages.
- Dead `href="#"` links and non-functional notification icon must be removed.
- Preserve existing Convex queries, routes (`/`, `/scriptures/[...slug]`, `/404`), and dependencies without adding new npm packages.

## Missing Facts
- Privacy policy / terms URLs (none supplied; omitted rather than linking to `#`).
- Parish or diocese affiliation (none supplied; omitted).

## Working Design Assumptions
- Direction selected by user: **Sách Kinh Giấy Kem** (warm rag-cream missal paper, Marian ultramarine & liturgical rubric crimson accents, Vietnamese serif typography).
