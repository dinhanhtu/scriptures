import { MassPreset, WorshipSection } from "./worship-types";

export function buildDefaultMassSections(preset: MassPreset = "chua-nhat"): WorshipSection[] {
  const isSunday = preset === "chua-nhat";
  const isLent = preset === "mua-chay";

  return [
    {
      kind: "ca-nhap-le",
      group: "dau-le",
      label: "Ca Nhập Lễ",
      reference: "",
      refrain: "",
      body: "",
      enabled: true,
    },
    {
      kind: "sam-hoi-thuong-xot",
      group: "dau-le",
      label: "Nghi Thức Sám Hối & Kinh Thương Xót",
      reference: "Nghi Thức Thánh Lễ",
      body: [
        "Lm: Nhân danh Cha và Con và Thánh Thần.\nCđ: Amen.\nLm: Chúa ở cùng anh chị em.\nCđ: Và ở cùng cha.",
        "Cđ: Tôi thú nhận cùng Thiên Chúa toàn năng, và cùng anh chị em: tôi đã phạm tội nhiều trong tư tưởng, lời nói, việc làm, và những điều thiếu sót: Lỗi tại tôi, lỗi tại tôi, lỗi tại tôi mọi đàng.",
        "Cđ: Vì vậy tôi xin Đức Bà Maria trọn đời đồng trinh, các Thiên Thần, các Thánh và anh chị em, khẩn cầu cho tôi trước tòa Thiên Chúa, Chúa chúng ta.\nLm: Xin Thiên Chúa toàn năng thương xót, tha tội, và dẫn đưa chúng ta đến sự sống muôn đời.\nCđ: Amen.",
        "X: Xin Chúa thương xót chúng con.\nĐ: Xin Chúa thương xót chúng con.\nX: Xin Chúa Kitô thương xót chúng con.\nĐ: Xin Chúa Kitô thương xót chúng con.\nX: Xin Chúa thương xót chúng con.\nĐ: Xin Chúa thương xót chúng con.",
      ].join("\n\n"),
      enabled: true,
    },
    {
      kind: "kinh-vinh-danh",
      group: "dau-le",
      label: "Kinh Vinh Danh",
      reference: "Chúa Nhật & Lễ Trọng",
      body: [
        "Vinh danh Thiên Chúa trên các tầng trời, và bình an dưới thế cho người thiện tâm. Chúng con ca ngợi Chúa, chúng con chúc tụng Chúa, chúng con thờ lạy Chúa, chúng con tôn vinh Chúa, chúng con cảm tạ Chúa vì vinh quang cao cả Chúa.",
        "Lạy Chúa là Thiên Chúa, là Vua trên trời, là Chúa Cha toàn năng. Lạy Con Một Thiên Chúa, Chúa Giêsu Kitô, Lạy Chúa là Thiên Chúa, là Chiên Thiên Chúa, là Con Đức Chúa Cha.",
        "Chúa xóa tội trần gian, xin thương xót chúng con; Chúa xóa tội trần gian, xin nhậm lời chúng con cầu khẩn; Chúa ngự bên hữu Đức Chúa Cha, xin thương xót chúng con.",
        "Vì lạy Chúa Giêsu Kitô, chỉ có Chúa là Đấng Thánh, chỉ có Chúa là Chúa, chỉ có Chúa là Đấng Tối Cao, cùng Đức Chúa Thánh Thần trong vinh quang Đức Chúa Cha. Amen.",
      ].join("\n\n"),
      enabled: isSunday,
    },
    {
      kind: "bai-doc-1",
      group: "loi-chua",
      label: "Bài Đọc I",
      reference: "",
      acclamation: "Đó là Lời Chúa. — Cđ: Tạ ơn Chúa.",
      body: "",
      enabled: true,
    },
    {
      kind: "dap-ca",
      group: "loi-chua",
      label: "Thánh Vịnh Đáp Ca",
      reference: "",
      refrain: "",
      body: "",
      enabled: true,
    },
    {
      kind: "bai-doc-2",
      group: "loi-chua",
      label: "Bài Đọc II",
      reference: "",
      acclamation: "Đó là Lời Chúa. — Cđ: Tạ ơn Chúa.",
      body: "",
      enabled: isSunday || isLent,
    },
    {
      kind: "tung-ho-tin-mung",
      group: "loi-chua",
      label: "Tung Hô Tin Mừng",
      reference: "",
      refrain: isLent ? "Lạy Chúa Kitô, Vua vinh hiển muôn đời." : "Ha-lê-lui-a. Ha-lê-lui-a.",
      body: "",
      enabled: true,
    },
    {
      kind: "tin-mung",
      group: "loi-chua",
      label: "Tin Mừng",
      reference: "",
      acclamation: "Tin Mừng Chúa Giêsu Kitô theo thánh…",
      body: "",
      enabled: true,
    },
    {
      kind: "kinh-tin-kinh",
      group: "loi-chua",
      label: "Kinh Tin Kính",
      reference: "Tin Kính Nicea-Constantinopoli",
      body: [
        "Tôi tin kính một Thiên Chúa là Cha toàn năng, Đấng tạo thành trời đất, muôn vật hữu hình và vô hình. Tôi tin kính một Chúa Giêsu Kitô, Con Một Thiên Chúa, sinh bởi Đức Chúa Cha từ trước muôn đời.",
        "Người là Thiên Chúa bởi Thiên Chúa, Ánh Sáng bởi Ánh Sáng, Thiên Chúa thật bởi Thiên Chúa thật, được sinh ra mà không phải được tạo thành, đồng bản thể với Đức Chúa Cha: nhờ Người mà muôn vật được tạo thành.",
        "(Cúi mình)\nVì loài người chúng ta và để cứu độ chúng ta, Người đã từ trời xuống thế. Bởi phép Đức Chúa Thánh Thần, Người đã nhập thể trong lòng Trinh Nữ Maria, và đã làm người.",
        "Người chịu đóng đinh vào thập giá vì chúng ta, thời quan Phongxiô Philatô; Người chịu khổ hình và mai táng, ngày thứ ba Người sống lại như lời Thánh Kinh. Người lên trời, ngự bên hữu Đức Chúa Cha, và Người sẽ lại đến trong vinh quang để phán xét kẻ sống và kẻ chết, Nước Người sẽ không bao giờ cùng.",
        "Tôi tin kính Đức Chúa Thánh Thần là Thiên Chúa và là Đấng ban sự sống, Người bởi Đức Chúa Cha và Đức Chúa Con mà ra, Người được phụng thờ và tôn vinh cùng với Đức Chúa Cha và Đức Chúa Con: Người đã dùng các tiên tri mà phán dạy.",
        "Tôi tin Hội Thánh duy nhất, thánh thiện, công giáo và tông truyền. Tôi tuyên xưng có một Phép Rửa để tha tội. Tôi trông đợi kẻ chết sống lại và sự sống đời sau. Amen.",
      ].join("\n\n"),
      enabled: isSunday || isLent,
    },
    {
      kind: "loi-nguyen-tin-huu",
      group: "loi-chua",
      label: "Lời Nguyện Tín Hữu",
      reference: "Lời Nguyện Chung",
      refrain: "Xin Chúa nhậm lời chúng con.",
      body: "",
      enabled: true,
    },
    {
      kind: "ca-dang-le",
      group: "thanh-the",
      label: "Ca Dâng Lễ",
      reference: "",
      refrain: "",
      acclamation: "Cđ: Xin Chúa nhận hy lễ bởi tay cha, để ca tụng tôn vinh danh Chúa, và mưu ích cho chúng ta cùng toàn thể Hội Thánh Người.",
      body: "",
      enabled: true,
    },
    {
      kind: "kinh-thanh-thanh",
      group: "thanh-the",
      label: "Thánh Thánh Thánh & Tung Hô Đức Tin",
      reference: "Kinh Nguyện Thánh Thể",
      body: [
        "Lm: Chúa ở cùng anh chị em.\nCđ: Và ở cùng cha.\nLm: Hãy nâng tâm hồn lên.\nCđ: Chúng con đang hướng về Chúa.\nLm: Hãy tạ ơn Chúa là Thiên Chúa chúng ta.\nCđ: Thật là chính đáng.",
        "Cđ: Thánh! Thánh! Thánh! Chúa là Thiên Chúa các đạo binh. Trời đất đầy vinh quang Chúa. Hoan hô Chúa trên các tầng trời. Chúc tụng Đấng ngự đến nhân danh Chúa. Hoan hô Chúa trên các tầng trời.",
        "Lm: Đây là mầu nhiệm đức tin.\nCđ: Lạy Chúa, chúng con loan truyền Chúa chịu chết, và tuyên xưng Chúa sống lại, cho tới khi Chúa đến.",
      ].join("\n\n"),
      enabled: true,
    },
    {
      kind: "kinh-lay-cha",
      group: "thanh-the",
      label: "Kinh Lạy Cha & Chiên Thiên Chúa",
      reference: "Nghi Thức Hiệp Lễ",
      body: [
        "Lạy Cha chúng con ở trên trời, chúng con nguyện danh Cha cả sáng, Nước Cha trị đến, Ý Cha thể hiện dưới đất cũng như trên trời. Xin Cha cho chúng con hôm nay lương thực hằng ngày, và tha nợ chúng con như chúng con cũng tha kẻ có nợ chúng con; xin chớ để chúng con sa chước cám dỗ, nhưng cứu chúng con cho khỏi sự dữ.",
        "Cđ: Vì vương quyền, uy lực và vinh quang là của Chúa đến muôn đời.",
        "Cđ: Lạy Chiên Thiên Chúa, Đấng xóa tội trần gian: xin thương xót chúng con.\nCđ: Lạy Chiên Thiên Chúa, Đấng xóa tội trần gian: xin thương xót chúng con.\nCđ: Lạy Chiên Thiên Chúa, Đấng xóa tội trần gian: xin ban bình an cho chúng con.",
        "Lm: Đây Chiên Thiên Chúa, đây Đấng xóa tội trần gian, phúc cho ai được mời đến dự tiệc Chiên Thiên Chúa.\nCđ: Lạy Chúa, con chẳng đáng Chúa ngự vào nhà con, nhưng xin Chúa phán một lời, thì linh hồn con sẽ lành mạnh.",
      ].join("\n\n"),
      enabled: true,
    },
    {
      kind: "ca-hiep-le",
      group: "thanh-the",
      label: "Ca Hiệp Lễ",
      reference: "",
      refrain: "",
      acclamation: "Lạy Đức Chúa Giêsu, con tin thật Chúa ngự trong Bí tích Mình Thánh. Con kính mến Chúa trên hết mọi sự, cùng ước ao chịu lấy Chúa trong linh hồn con. Xin Chúa hãy ngự vào lòng con cách thiêng liêng, đừng để con lìa bỏ Chúa bao giờ. Amen.",
      body: "",
      enabled: true,
    },
    {
      kind: "ca-ket-le",
      group: "ket-le",
      label: "Phép Lành & Ca Kết Lễ",
      reference: "",
      refrain: "",
      acclamation: "Lm: Lễ xong, chúc anh chị em đi bình an.\nCđ: Tạ ơn Chúa.",
      body: "",
      enabled: true,
    },
  ];
}

export function applyMassPreset(sections: WorshipSection[], preset: MassPreset): WorshipSection[] {
  const isSunday = preset === "chua-nhat";
  const isLent = preset === "mua-chay";
  return sections.map((sec) => {
    if (sec.kind === "kinh-vinh-danh") return { ...sec, enabled: isSunday };
    if (sec.kind === "bai-doc-2" || sec.kind === "kinh-tin-kinh") {
      return { ...sec, enabled: isSunday || isLent };
    }
    if (sec.kind === "tung-ho-tin-mung") {
      return {
        ...sec,
        refrain: isLent
          ? "Lạy Chúa Kitô, Vua vinh hiển muôn đời."
          : "Ha-lê-lui-a. Ha-lê-lui-a.",
      };
    }
    return sec;
  });
}
