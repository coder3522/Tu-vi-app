// KHO DỮ LIỆU LUẬN GIẢI SO SÁNH 2 LÁ SỐ (Cưới hỏi & Giao lưu / Làm ăn)

// Thiên Can ngũ hợp: Giáp-Kỷ(0-5), Ất-Canh(1-6), Bính-Tân(2-7), Đinh-Nhâm(3-8), Mậu-Quý(4-9)
function xetThienCanHop(canA, canB) {
  if (Math.abs(canA - canB) === 5) {
    return { diem: 10, loai: "cat", text: `${THIEN_CAN[canA]} hợp ${THIEN_CAN[canB]} (Thiên Can Ngũ Hợp) — Dễ đồng điệu tư tưởng, hỗ trợ nhau tốt.` };
  }
  const pha = [[0,6],[1,7],[2,8],[3,9]]; // Giáp-Canh, Ất-Tân, Bính-Nhâm, Đinh-Quý
  const laPha = pha.some(p => (p[0] === canA && p[1] === canB) || (p[1] === canA && p[0] === canB));
  if (laPha) {
    return { diem: -5, loai: "hung", text: `${THIEN_CAN[canA]} phá ${THIEN_CAN[canB]} (Thiên Can tương phá) — Đôi khi bất đồng quan điểm, cần nhường nhịn khi bàn việc lớn.` };
  }
  return { diem: 3, loai: "binh", text: `${THIEN_CAN[canA]} – ${THIEN_CAN[canB]} bình hòa, không xung khắc.` };
}

function xetDiaChiHop(chiA, chiB) {
  if (chiA === chiB) {
    return { diem: 5, loai: "binh", text: `Đồng tuổi (${DIA_CHI[chiA]}) — Dễ hiểu tâm lý nhau, nhưng khi nóng nảy dễ cùng cứng đầu.` };
  }
  // Tam hợp: cùng chia dư 4
  if (chiA % 4 === chiB % 4) {
    return { diem: 12, loai: "cat", text: `${DIA_CHI[chiA]} – ${DIA_CHI[chiB]} thuộc Tam Hợp — Rất ăn ý, dễ phối hợp và nâng đỡ nhau phát triển.` };
  }
  // Nhị hợp
  const nhiHop = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
  if (nhiHop[chiA] === chiB) {
    return { diem: 12, loai: "cat", text: `${DIA_CHI[chiA]} – ${DIA_CHI[chiB]} thuộc Lục Hợp (Nhị Hợp) — Gắn kết bền chặt, có duyên tương trợ sâu sắc.` };
  }
  // Lục xung (cách nhau 6)
  if (Math.abs(chiA - chiB) === 6) {
    return { diem: -10, loai: "hung", text: `${DIA_CHI[chiA]} – ${DIA_CHI[chiB]} thuộc Lục Xung (Tứ Hành Xung) — Dễ khắc khẩu hoặc khác nhịp sống, cần tôn trọng không gian riêng.` };
  }
  // Lục hại: Tý-Mùi(0-7), Sửu-Ngọ(1-6), Dần-Tỵ(2-5), Mão-Thìn(3-4), Thân-Hợi(8-11), Dậu-Tuất(9-10)
  const lucHai = [[0,7],[1,6],[2,5],[3,4],[8,11],[9,10]];
  const laHai = lucHai.some(p => (p[0] === chiA && p[1] === chiB) || (p[1] === chiA && p[0] === chiB));
  if (laHai) {
    return { diem: -7, loai: "hung", text: `${DIA_CHI[chiA]} – ${DIA_CHI[chiB]} phạm Lục Hại — Dễ nảy sinh hiểu lầm nhỏ nếu thiếu minh bạch trong giao tiếp.` };
  }
  return { diem: 4, loai: "binh", text: `${DIA_CHI[chiA]} – ${DIA_CHI[chiB]} bình hòa, ổn định.` };
}

// Bảng ghép Cung Phi Bát Trạch giữa 2 người (quaiA, quaiB thuộc {1,2,3,4,6,7,8,9})
const GHEP_CUNG_PHI = {
  1: { 1:"Phục Vị", 2:"Tuyệt Mệnh", 3:"Thiên Y", 4:"Sinh Khí", 6:"Lục Sát", 7:"Họa Hại", 8:"Ngũ Quỷ", 9:"Diên Niên" },
  2: { 1:"Tuyệt Mệnh", 2:"Phục Vị", 3:"Họa Hại", 4:"Ngũ Quỷ", 6:"Diên Niên", 7:"Thiên Y", 8:"Sinh Khí", 9:"Lục Sát" },
  3: { 1:"Thiên Y", 2:"Họa Hại", 3:"Phục Vị", 4:"Diên Niên", 6:"Ngũ Quỷ", 7:"Tuyệt Mệnh", 8:"Lục Sát", 9:"Sinh Khí" },
  4: { 1:"Sinh Khí", 2:"Ngũ Quỷ", 3:"Diên Niên", 4:"Phục Vị", 6:"Họa Hại", 7:"Lục Sát", 8:"Tuyệt Mệnh", 9:"Thiên Y" },
  6: { 1:"Lục Sát", 2:"Diên Niên", 3:"Ngũ Quỷ", 4:"Họa Hại", 6:"Phục Vị", 7:"Sinh Khí", 8:"Thiên Y", 9:"Tuyệt Mệnh" },
  7: { 1:"Họa Hại", 2:"Thiên Y", 3:"Tuyệt Mệnh", 4:"Lục Sát", 6:"Sinh Khí", 7:"Phục Vị", 8:"Diên Niên", 9:"Ngũ Quỷ" },
  8: { 1:"Ngũ Quỷ", 2:"Sinh Khí", 3:"Lục Sát", 4:"Tuyệt Mệnh", 6:"Thiên Y", 7:"Diên Niên", 8:"Phục Vị", 9:"Họa Hại" },
  9: { 1:"Diên Niên", 2:"Lục Sát", 3:"Sinh Khí", 4:"Thiên Y", 6:"Tuyệt Mệnh", 7:"Ngũ Quỷ", 8:"Họa Hại", 9:"Phục Vị" }
};

const LUAN_CUNG_PHI_HOP = {
  "Sinh Khí":   { diem: 22, cat: true,  cuoihoi: "Đại Cát: Vượng tài lộc, con cái tốt, vợ chồng đồng lòng làm ăn phát đạt.", giaoluu: "Đại Cát: Hợp tác sinh lợi mạnh, mang lại cơ hội mở rộng và tài lộc." },
  "Diên Niên":  { diem: 20, cat: true,  cuoihoi: "Rất Tốt: Gia đạo hòa thuận, tình cảm bền lâu, càng ở lâu càng gắn bó.", giaoluu: "Rất Tốt: Đối tác tin cậy lâu dài, phối hợp nhịp nhàng ít mâu thuẫn." },
  "Thiên Y":    { diem: 18, cat: true,  cuoihoi: "Tốt: Gặp nhiều may mắn, có quý nhân giúp đỡ, gia đình bình an khỏe mạnh.", giaoluu: "Tốt: Hỗ trợ nhau vượt khó tốt, hợp làm các lĩnh vực dịch vụ/chăm sóc/tư vấn." },
  "Phục Vị":    { diem: 15, cat: true,  cuoihoi: "Khá Tốt: Cuộc sống bình yên, ổn định, hai người dễ đồng cảm về tinh thần.", giaoluu: "Khá Tốt: Làm việc ổn định, an toàn, thích hợp đồng hành lâu dài." },
  "Họa Hại":    { diem: 5,  cat: false, cuoihoi: "Hơi Xấu: Dễ xảy ra tranh cãi vặt hoặc hiểu lầm; cần chia sẻ thẳng thắn.", giaoluu: "Lưu ý: Dễ có trục trặc nhỏ về giao tiếp, nên ghi rõ thỏa thuận bằng văn bản." },
  "Lục Sát":    { diem: 3,  cat: false, cuoihoi: "Xấu: Dễ bị người ngoài tác động hoặc bất hòa tình cảm; cần giữ niềm tin vững.", giaoluu: "Lưu ý: Dễ có thị phi hoặc thay đổi kế hoạch bất ngờ, tránh góp vốn cảm tính." },
  "Ngũ Quỷ":    { diem: 0,  cat: false, cuoihoi: "Hung: Dễ nóng tính, bất đồng quan điểm tài chính; nên nhường nhịn và phân vai rõ ràng.", giaoluu: "Cẩn trọng: Dễ phát sinh mâu thuẫn lợi ích; nếu hợp tác cần minh bạch sổ sách 100%." },
  "Tuyệt Mệnh": { diem: -4, cat: false, cuoihoi: "Đại Hung theo Bát Trạch: Dễ khắc khẩu mạnh hoặc áp lực gia đạo; cần hóa giải bằng phong thủy nhà ở và sự bao dung.", giaoluu: "Cẩn trọng cao: Dễ bất đồng hướng đi lớn; nên hợp tác ngắn hạn hoặc giữ quan hệ xã giao." }
};
