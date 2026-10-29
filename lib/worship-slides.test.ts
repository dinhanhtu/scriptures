import test from "node:test";
import assert from "node:assert/strict";
import { applyMassPreset } from "./worship-ordinary";
import { buildSampleSundayMass } from "./worship-sample";
import { compileWorshipSlides } from "./worship-slides";

test("compileWorshipSlides compiles full Sunday Mass including Hiệp Lễ, Đáp Ca refrains, and Gospel dialogues", () => {
  const sample = buildSampleSundayMass();
  const slides = compileWorshipSlides(sample);

  assert.equal(slides[0].sectionKind, "cover");
  const kinds = new Set(slides.map((s) => s.sectionKind));
  assert.ok(kinds.has("ca-nhap-le"));
  assert.ok(kinds.has("kinh-vinh-danh"));
  assert.ok(kinds.has("bai-doc-1"));
  assert.ok(kinds.has("dap-ca"));
  assert.ok(kinds.has("bai-doc-2"));
  assert.ok(kinds.has("tung-ho-tin-mung"));
  assert.ok(kinds.has("tin-mung"));
  assert.ok(kinds.has("kinh-tin-kinh"));
  assert.ok(kinds.has("loi-nguyen-tin-huu"));
  assert.ok(kinds.has("ca-dang-le"));
  assert.ok(kinds.has("kinh-thanh-thanh"));
  assert.ok(kinds.has("kinh-lay-cha"));
  assert.ok(kinds.has("ca-hiep-le"));
  assert.ok(kinds.has("ca-ket-le"));

  // Đáp Ca with 3 verses interleaves: Refrain -> V1 -> Refrain -> V2 -> Refrain -> V3 -> Refrain (7 slides)
  const dapCaSlides = slides.filter((s) => s.sectionKind === "dap-ca");
  assert.equal(dapCaSlides.length, 7);
  assert.equal(dapCaSlides[0].isRefrain, true);
  assert.equal(dapCaSlides[1].isRefrain, undefined);
  assert.equal(dapCaSlides[2].isRefrain, true);

  // Ca Hiệp Lễ includes verses, interleaved refrain, and Spiritual Communion prayer
  const hiepLeSlides = slides.filter((s) => s.sectionKind === "ca-hiep-le");
  assert.ok(hiepLeSlides.some((s) => s.isRefrain));
  assert.ok(hiepLeSlides.some((s) => s.sectionLabel === "Kinh Rước Lễ Thiêng Liêng"));

  // Gospel includes opening liturgical greeting and closing "Lạy Chúa Kitô, ngợi khen Chúa."
  const gospelSlides = slides.filter((s) => s.sectionKind === "tin-mung");
  assert.equal(gospelSlides[0].badge, "Khởi đầu Tin Mừng");
  assert.ok(
    gospelSlides[gospelSlides.length - 1].footerResponse?.includes(
      "Lạy Chúa Kitô, ngợi khen Chúa"
    )
  );
});

test("applyMassPreset switches Weekday and Lenten liturgical rules cleanly", () => {
  const sample = buildSampleSundayMass();

  const weekdaySections = applyMassPreset(sample.sections, "ngay-thuong");
  const weekdaySlides = compileWorshipSlides({ ...sample, sections: weekdaySections });
  const weekdayKinds = new Set(weekdaySlides.map((s) => s.sectionKind));
  assert.equal(weekdayKinds.has("kinh-vinh-danh"), false);
  assert.equal(weekdayKinds.has("bai-doc-2"), false);
  assert.equal(weekdayKinds.has("kinh-tin-kinh"), false);
  assert.equal(weekdayKinds.has("ca-hiep-le"), true);

  const lentSections = applyMassPreset(sample.sections, "mua-chay");
  const lentSlides = compileWorshipSlides({ ...sample, sections: lentSections });
  const acclamation = lentSlides.find((s) => s.sectionKind === "tung-ho-tin-mung");
  assert.equal(lentSlides.some((s) => s.sectionKind === "kinh-vinh-danh"), false);
  assert.ok(
    acclamation?.lines.some((l) => l.text.includes("Lạy Chúa Kitô, Vua vinh hiển muôn đời"))
  );
});
