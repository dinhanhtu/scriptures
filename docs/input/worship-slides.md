# Trình Chiếu Phụng Vụ Thánh Lễ (Big-Screen Worship Slides)

## Problem
Parish choirs and sacristans need to project the complete Vietnamese Catholic Order of Mass (*Nghi Thức Thánh Lễ*) on large sanctuary screens/TVs without rebuilding PowerPoint files every week.

## Goal
Support authoring, projecting, and wirelessly controlling full Catholic Mass slide decks (*Đầu Lễ, Phụng Vụ Lời Chúa, Phụng Vụ Thánh Thể incl. Hiệp Lễ, Kết Lễ*) directly in the web app.

## Scope
- **Full Catholic Order of Mass (13 liturgical sections across 4 parts):**
  - *Đầu Lễ:* Ca Nhập Lễ, Nghi Thức Sám Hối & Kinh Thương Xót, Kinh Vinh Danh.
  - *Phụng Vụ Lời Chúa:* Bài Đọc I, Thánh Vịnh Đáp Ca (auto-interleaved refrain), Bài Đọc II, Tung Hô Tin Mừng, Tin Mừng, Kinh Tin Kính, Lời Nguyện Tín Hữu.
  - *Phụng Vụ Thánh Thể:* Ca Dâng Lễ (Tiến Lễ), Kinh Thánh Thánh Thánh & Tung Hô Đức Tin, Kinh Lạy Cha & Chiên Thiên Chúa, Ca Hiệp Lễ & Kinh Rước Lễ Thiêng Liêng.
  - *Kết Lễ:* Phép Lành & Ca Kết Lễ.
- **Web Editor (`/worship/editor`):** Pre-filled official *Sách Lễ Rôma* Ordinary prayers, 1-click presets (*Chúa Nhật / Lễ Trọng*, *Ngày Thường*, *Mùa Chay / Vọng*), Proper readings/hymns input, liturgical vestment color, and 4-digit presenter PIN.
- **Big-Screen Projector (`/worship/[slug]/present`):** Full-viewport `100vw × 100vh` sanctuary canvas (Sanctuary Dark `#0B1220` default + Giấy Kem `#FAF6EE` option), Fullscreen (`F`), Blank screen for Homily (`B`), keyboard arrows/Space, font scale, and auto-hiding section jump dock.
- **Live Phone Remote (`/worship/[slug]/control`):** PIN-verified mobile controller synced in real time via Convex WebSockets with current/next slide preview, black-screen toggle, and 1-tap liturgical section jump.
