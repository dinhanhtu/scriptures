import { buildDefaultMassSections } from "./worship-ordinary";
import { WorshipSection, WorshipSectionKind } from "./worship-types";

export const SAMPLE_WORSHIP_SLUG = "chua-nhat-20-thuong-nien-a";

const SAMPLE_OVERRIDES: Partial<Record<WorshipSectionKind, Partial<WorshipSection>>> = {
  "ca-nhap-le": {
    reference: "Thánh Vịnh 121 · Hân Hoan Tiến Lên",
    refrain: "Cùng nhau đi lên đền thánh Chúa Trời, lòng con vui sướng biết bao hỡi người.",
    body: [
      "1. Tôi vui mừng khi người ta nói với tôi: Nào chúng ta tiến về nhà Chúa! Giêrusalem hỡi, chân chúng tôi đã dừng lại trước cửa ngươi rồi.",
      "2. Nơi đây các chi tộc của Chúa trẩy lên, theo luật dạy dân người ca tụng danh Chúa. Xin cầu chúc bình an cho thành thánh muôn đời.",
    ].join("\n\n"),
  },
  "bai-doc-1": {
    reference: "Is 56, 1.6-7 · Bài trích sách ngôn sứ I-sai-a",
    body: [
      "Đức Chúa phán như sau: “Hãy tuân giữ điều chính trực, thực hành điều công minh, vì ơn cứu độ của Ta đã gần tới, và đức công chính của Ta sắp được biểu lộ.",
      "Người ngoại bang nào gắn bó cùng Đức Chúa để phụng sự Người và yêu mến Thánh Danh, cùng trở nên tôi tớ của Người, hết những ai giữ ngày sa-bát mà không vi phạm, cùng những ai tuân thủ giao ước của Ta,",
      "đều được Ta dẫn lên núi thánh và cho hoan hỷ nơi nhà cầu nguyện của Ta. Trên bàn thờ của Ta, Ta sẽ ưng nhận những lễ toàn thiêu và hy lễ chúng dâng, vì nhà của Ta sẽ được gọi là nhà cầu nguyện của muôn dân.”",
    ].join("\n\n"),
  },
  "dap-ca": {
    reference: "Tv 66, 2-3.5.6 và 8 (Đ. c.4)",
    refrain: "Ước gì chư dân cảm tạ Ngài, lạy Thiên Chúa, chư dân phải đồng thanh cảm tạ Ngài!",
    body: [
      "1. Nguyện Chúa Trời dủ thương và chúc phúc, xin tỏa ánh Tôn Nhan rạng ngời trên chúng con, cho cả hoàn cầu biết đường lối Chúa, và muôn nước biết ơn cứu độ của Ngài.",
      "2. Ước gì muôn nước reo hò mừng rỡ, vì Chúa cai trị cả hoàn cầu theo lẽ công minh, Người cai trị muôn nước theo đường chính trực và lãnh đạo muôn dân trên mặt đất này.",
      "3. Ước gì chư dân cảm tạ Ngài, lạy Thiên Chúa, chư dân phải đồng thanh cảm tạ Ngài. Nguyện Chúa Trời ban phúc lộc cho ta! Ước chi toàn cõi đất kính sợ Người!",
    ].join("\n\n"),
  },
  "bai-doc-2": {
    reference: "Rm 11, 13-15.29-32 · Thư thánh Phao-lô gửi tín hữu Rô-ma",
    body: [
      "Thưa anh em, tôi xin ngỏ lời với anh em là những người gốc dân ngoại. Với tư cách là Tông Đồ các dân ngoại, tôi coi trọng chức vụ của tôi, mong sao nhờ vậy mà tôi cứu được một số anh em đồng bào tôi.",
      "Thật vậy, nếu vì họ bị gạt ra một bên mà thế giới được hòa giải với Thiên Chúa, thì việc họ được thâu nhận lại là gì, nếu không phải là từ cõi chết bước vào cõi sống? Quả thế, khi Thiên Chúa đã ban ơn và kêu gọi, thì Người không hề đổi ý.",
      "Trước kia anh em đã không vâng phục Thiên Chúa, nhưng nay anh em đã được thương xót; Thiên Chúa đã giam hãm mọi người trong tội không vâng phục, để thương xót mọi người.",
    ].join("\n\n"),
  },
  "tung-ho-tin-mung": {
    reference: "Mt 4, 23",
    refrain: "Ha-lê-lui-a. Ha-lê-lui-a.",
    body: "Đức Giê-su rao giảng Tin Mừng Nước Trời, và chữa hết mọi kẻ bệnh hoạn tật nguyền trong dân.",
  },
  "tin-mung": {
    reference: "Mt 15, 21-28",
    acclamation: "Tin Mừng Chúa Giê-su Ki-tô theo thánh Mát-thêu.",
    body: [
      "Khi ấy, Đức Giê-su lui về miền Tia và Xi-đôn, thì này có một người đàn bà Ca-na-an, ở vùng ấy đi ra, kêu lên rằng: “Lạy Ngài là Con vua Đa-vít, xin dủ lòng thương tôi! Đứa con gái tôi bị quỷ ám khổ sở lắm!” Nhưng Người không đáp lại một lời.",
      "Các môn đệ lại gần xin với Người rằng: “Xin Thầy bảo bà ấy về đi, vì bà ấy cứ theo sau chúng ta mà kêu mãi!” Người đáp: “Thầy chỉ được sai đến với những con chiên lạc của nhà Ít-ra-en mà thôi.”",
      "Nhưng bà ấy đến bái lạy mà thưa Người rằng: “Lạy Ngài, xin cứu giúp tôi!” Người đáp: “Không được lấy bánh dành cho con cái mà ném cho lũ chó con.” Bà ấy nói: “Thưa Ngài, đúng thế, nhưng mà lũ chó con cũng được ăn những mảnh vụn trên bàn chủ rơi xuống.”",
      "Bấy giờ Đức Giê-su đáp: “Này bà, lòng tin của bà mạnh thật! Bà muốn thế nào, sẽ được như vậy.” Từ giờ đó, con gái bà được khỏi bệnh.",
    ].join("\n\n"),
  },
  "loi-nguyen-tin-huu": {
    reference: "Cầu Cho Mọi Người",
    refrain: "Xin Chúa nhậm lời chúng con.",
    body: [
      "1. Cầu cho Hội Thánh luôn rộng mở đón nhận muôn dân vào nhà cầu nguyện của Chúa. Chúng ta cùng cầu xin Chúa.",
      "2. Cầu cho các gia đình đang gặp thử thách bệnh tật luôn kiên vững đức tin như người phụ nữ Ca-na-an. Chúng ta cùng cầu xin Chúa.",
      "3. Cầu cho cộng đoàn giáo xứ chúng ta biết sống yêu thương và hiệp nhất quanh bàn tiệc Thánh Thể. Chúng ta cùng cầu xin Chúa.",
    ].join("\n\n"),
  },
  "ca-dang-le": {
    reference: "Lễ Vật Dâng Tiến",
    refrain: "Tựa làn trầm hương bay lên trước tòa, xin Chúa thương nhận lễ vật con dâng.",
    body: "1. Bánh thơm tinh tuyền cùng rượu nho khiết trong, kết từ mồ hôi và lao công tháng ngày, đoàn con thành tâm kính tiến lên Cha lành.",
  },
  "ca-hiep-le": {
    reference: "Tv 33 · Hãy Nếm Thử",
    refrain: "Hãy nếm thử và nhìn coi cho biết Chúa thiện hảo dường bao, phúc thay người ẩn náu bên Ngài.",
    body: [
      "1. Tôi hằng chúc tụng Chúa trong mọi lúc, miệng tôi liên lỉ ngợi khen Người. Trong Chúa mà linh hồn tôi hãnh diện, bạn nghèo hèn hãy lắng nghe và hãy vui mừng.",
      "2. Hãy cùng tôi ngợi khen danh thánh Chúa, ta đồng thanh tán tụng danh Người. Tôi tìm kiếm Chúa và Người đã đáp lại, giải thoát tôi khỏi mọi nỗi kinh hoàng.",
    ].join("\n\n"),
  },
  "ca-ket-le": {
    reference: "Kính Đức Mẹ Hằng Cứu Giúp",
    refrain: "Lạy Mẹ Hằng Cứu Giúp, xin che chở đoàn con trên bước đường trần gian.",
    body: "1. Mẹ nhìn đoàn con thiết tha khấn cầu dưới chân dung Mẹ dịu hiền, xin dẫn đưa chúng con luôn trung thành sống Lời Chúa truyền ban.",
  },
};

export function buildSampleSundayMass() {
  const sections = buildDefaultMassSections("chua-nhat").map((sec) => ({
    ...sec,
    ...(SAMPLE_OVERRIDES[sec.kind] ?? {}),
  }));
  return {
    slug: SAMPLE_WORSHIP_SLUG,
    title: "Chúa Nhật XX Thường Niên — Năm A",
    dateLabel: "Bộ mẫu đầy đủ · HĐGMVN (Bản dịch CGKPV)",
    liturgicalColor: "green" as const,
    pin: "1234",
    sections,
  };
}
