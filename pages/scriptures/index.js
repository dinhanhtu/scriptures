function getScripture() {
  const scriptures = [
    {
      name: "Tuần 9 ngày - Ngày thứ nhất",
      content: `<p>
                Lạy Mẹ Hằng Cứu Giúp, / còn gì thỏa lòng con bằng được đến khẩn cầu dưới
                bức chân dung Mẹ hay làm phép lạ?
              </p>
              <p>
                Nhìn lên chân dung khả ái của Mẹ, / linh hồn con thêm hăng hái cậy
                trông, / khác nào con thảo đối với Mẹ hiền vậy. /Con thấy Đức Chúa Giêsu
                là Đấng cứu chuộc loài người / và cũng là Chúa Con đang ngự trên tay Mẹ.
                / Người là Đấng phép tắc vô cùng, / là Chúa tể cầm quyền sinh tử, / là
                Đấng ban phát mọi ơn lành. / Mà Mẹ là Mẹ Người, / hẳn Mẹ có quyền thế mà
                kêu xin Người / và chắc chắn Người sẽ chuẩn y lời Mẹ. / Người đã minh
                chứng, / Người chẳng có thể từ chối Mẹ ơn gì.
              </p>
              <p>
                Vậy, / lạy Mẹ Chúa Giêsu, / vì lời Mẹ cầu bầu rất thần thế, / nên con
                dám nài xin Mẹ, / trong Tuần chín ngày này / ban những ơn con xin cùng
                Mẹ… (<em>kể những ơn muốn xin</em>). / Con hết lòng cầu nguyện và vững
                cậy rằng: / Mẹ sẽ chuyển cầu cho con.
              </p>
              <p>
                <em>Lạy Cha… Kính mừng… Sáng Danh…</em>
              </p>`,
    },
  ];

  return (
    <div>
      <h1>{scriptures[0].name}</h1>
      <div dangerouslySetInnerHTML={{ __html: scriptures[0].content }}></div>
    </div>
  );
}

export default getScripture;
