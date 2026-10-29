# EVIDENCE.md

| Claim | Source | Status | Allowed wording |
| --- | --- | --- | --- |
| 9 days of Novena to Our Mother of Perpetual Help (*Tuần 9 ngày*) | Convex `scriptures` table & `scriptures.js` (`tuan-9-ngay-1`..`9`) | verified | `Tuần Cửu Nhật — 9 ngày cầu nguyện cùng Mẹ Hằng Cứu Giúp` |
| 4 Rosary mystery cycles (*Năm Sự Vui, Sáng, Thương, Mừng*) | Convex `scriptures` table & `scriptures.js` (`kinh-man-coi-*`) | verified | `Kinh Mân Côi — Năm Sự Vui, Sáng, Thương, Mừng` |
| Rosary weekday schedule (Mon/Sat Vui, Tue/Fri Thương, Wed/Sun Mừng, Thu Sáng) | Verbatim opening rubrics in `scriptures.js:122,138,154,170` | verified | Exact weekday labels per mystery cycle |
| Browser speech playback (`Nghe kinh`) | `hooks/useVietnameseSpeech.ts` (`window.speechSynthesis`) | verified | `Nghe kinh`, `Tạm dừng`, `Tiếp tục`, `Dừng đọc` |
| Footer attribution `DAT` | Existing `components/footer.tsx:25` | verified | `DAT` |
| Lottie praying-hands asset (`public/lottie/praying-hands.json`) | Bundled local file added from LottieFiles free public catalog | verified | Decorative `aria-hidden="true"` prayer emblem |
| Vietnamese Order of Mass Ordinary (*Nghi Thức Thánh Lễ: Sám Hối, Thương Xót, Vinh Danh, Tin Kính, Thánh Thánh Thánh, Lạy Cha, Chiên Thiên Chúa*) | *Sách Lễ Rôma 2002* Vietnamese translation approved 2005 (`hdgmvietnam.com` / UB Phụng Tự HĐGMVN) | verified | Exact liturgical responses (`Lm:` / `Cđ:`) |
| Sample Mass Lectionary readings (*Chúa Nhật XX Thường Niên Năm A*: `Is 56,1.6-7`, `Tv 66`, `Rm 11,13-15.29-32`, `Mt 4,23`, `Mt 15,21-28`) | HĐGMVN Lectionary (`hdgmvietnam.com`, Bản dịch CGKPV) | verified | Labelled sample Mass set editable in `/worship/editor` |
| Privacy Policy / Terms URLs, user counts, parish endorsements | none | blocked | omit |
