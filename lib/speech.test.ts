import test from "node:test";
import assert from "node:assert/strict";
import { splitTextForSpeech, stripHtmlForSpeech } from "./speech";
import { formatPrayerHtml, getRosarySlugForWeekday } from "./liturgy";

test("stripHtmlForSpeech converts slash pauses without doubling terminal punctuation", () => {
  const html =
    '<p>Lạy Mẹ Hằng Cứu Giúp, / còn gì thỏa lòng con.</p><p>Đền Thánh. / Thường được ngắm &amp; cầu nguyện.</p>';
  assert.equal(
    stripHtmlForSpeech(html),
    "Lạy Mẹ Hằng Cứu Giúp, còn gì thỏa lòng con. Đền Thánh. Thường được ngắm & cầu nguyện."
  );
});

test("splitTextForSpeech bounds every chunk to maxLength while preserving all words", () => {
  const prayer = [
    "Lạy Mẹ Hằng Cứu Giúp, còn gì thỏa lòng con bằng được đến khẩn cầu dưới bức chân dung Mẹ hay làm phép lạ?",
    "Nhìn lên chân dung khả ái của Mẹ, linh hồn con thêm hăng hái cậy trông, khác nào con thảo đối với Mẹ hiền vậy.",
    "Con thấy Đức Chúa Giêsu là Đấng cứu chuộc loài người, và cũng là Chúa Con đang ngự trên tay Mẹ, là Đấng phép tắc vô cùng, là Chúa tể cầm quyền sinh tử, là Đấng ban phát mọi ơn lành cho đoàn con cái đang kêu cầu.",
    "Amen.",
  ].join(" ");

  const chunks = splitTextForSpeech(prayer, 120);
  assert.ok(chunks.length >= 4);
  for (const chunk of chunks) {
    assert.ok(chunk.length > 0 && chunk.length <= 120, `chunk exceeded limit: ${chunk.length}`);
  }
  assert.equal(chunks.join(" "), prayer);
});

test("splitTextForSpeech handles empty input and unpunctuated long runs", () => {
  assert.deepEqual(splitTextForSpeech("   "), []);
  const words = Array.from({ length: 40 }, (_, i) => `từ${i + 1}`).join(" ");
  const chunks = splitTextForSpeech(words, 50);
  assert.ok(chunks.every((c) => c.length <= 50));
  assert.equal(chunks.join(" "), words);
});


test("formatPrayerHtml wraps standalone breath slashes without corrupting HTML closing tags", () => {
  const raw = '<p>Lạy Mẹ, / xin thương con. /Con cậy trông <em>Lạy Cha…</em></p>';
  const formatted = formatPrayerHtml(raw);
  assert.ok(formatted.includes("</p>"));
  assert.ok(formatted.includes("</em>"));
  assert.equal((formatted.match(/class="caesura"/g) ?? []).length, 2);
});

test("getRosarySlugForWeekday maps all 7 liturgical days to traditional Rosary mysteries", () => {
  assert.equal(getRosarySlugForWeekday(0), "kinh-man-coi-su-mung");
  assert.equal(getRosarySlugForWeekday(1), "kinh-man-coi-su-vui");
  assert.equal(getRosarySlugForWeekday(2), "kinh-man-coi-su-thuong");
  assert.equal(getRosarySlugForWeekday(3), "kinh-man-coi-su-mung");
  assert.equal(getRosarySlugForWeekday(4), "kinh-man-coi-su-sang");
  assert.equal(getRosarySlugForWeekday(5), "kinh-man-coi-su-thuong");
  assert.equal(getRosarySlugForWeekday(6), "kinh-man-coi-su-vui");
});