# PRODUCT.md

## Product
Vietnamese Catholic devotional prayer book and parish Mass projection web application (*Sách Kinh & Trình Chiếu Thánh Lễ*) serving Marian prayer collections (*Tuần 9 ngày*, *Kinh Mân Côi*) and full Catholic Mass big-screen worship slides from Convex.

## Primary Audience & Task
- Individual worshippers reading or listening to daily novena prayers and Rosary mysteries on mobile or desktop.
- Parish choirs, lectors, and sacristans preparing and projecting the complete Vietnamese Order of Mass (*Đầu Lễ, Lời Chúa, Thánh Thể / Hiệp Lễ, Kết Lễ*) on church big screens with real-time mobile remote control.
## Supplied Brand & Content Facts
- Brand/credit present in repo: `Scriptures` / Vietnamese молитва corpus, footer credit `DAT`.
- Convex database (`scriptures` table) holds 13 verified entries:
  - 9 sequential novena prayers (`tuan-9-ngay-1` … `tuan-9-ngay-9`, `name: "Tuần 9 ngày"`, `Ngày thứ nhất` … `Ngày thứ chín`).
  - 4 Rosary mystery cycles (`kinh-man-coi-su-vui`, `kinh-man-coi-su-sang`, `kinh-man-coi-su-thuong`, `kinh-man-coi-su-mung`, `name: "Kinh Mân Côi"`), each containing its traditional liturgical weekday assignment in the prayer text.
- Browser-native Vietnamese text-to-speech (`window.speechSynthesis`, `vi-VN`) with play, pause, resume, and stop controls.

## Allowed Capability Claims
- Read the 9 days of *Tuần 9 ngày Kính Đức Mẹ Hằng Cứu Giúp*.
- Read the 4 mystery cycles of *Kinh Mân Côi* and view which mystery corresponds to the current weekday.
- Listen to prayers read aloud in browser speech synthesis (`Nghe kinh` / `Tạm dừng` / `Tiếp tục` / `Dừng`).
- Adjust reading text size (`A-` / `A` / `A+`) in the browser.
- Create, edit, and project full Catholic Mass slide decks (`/worship`, `/worship/editor`, `/worship/[slug]/present`) covering *Ca Nhập Lễ, Sám Hối & Thương Xót, Kinh Vinh Danh, Bài Đọc I, Đáp Ca, Bài Đọc II, Tung Hô Tin Mừng, Tin Mừng, Kinh Tin Kính, Lời Nguyện Tín Hữu, Ca Dâng Lễ, Thánh Thánh Thánh, Kinh Lạy Cha & Chiên Thiên Chúa, Ca Hiệp Lễ, Ca Kết Lễ*.
- Control big-screen slides wirelessly from a phone (`/worship/[slug]/control`) via PIN-verified Convex real-time sync, or locally via keyboard/fullscreen controls.

## Explicit Constraints & Non-Goals
- No user accounts, email notifications, donations, or external policy pages; Mass remote/edit access uses a per-set presenter PIN checked server-side in Convex.
- Dead `href="#"` links and non-functional notification icon remain removed.
- Preserve existing routes and dependencies without adding new npm packages.
## Missing Facts
- Privacy policy / terms URLs (none supplied; omitted rather than linking to `#`).
- Parish or diocese affiliation (none supplied; omitted).

## Working Design Assumptions
- Direction selected by user: **Sách Kinh Giấy Kem** (warm rag-cream missal paper, Marian ultramarine & liturgical rubric crimson accents, Vietnamese serif typography).
