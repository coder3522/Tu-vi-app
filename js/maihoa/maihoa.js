// MODULE MAI HOA DỊCH SỐ (64 QUẺ + CHỦ/HỔ/BIẾN + THỂ/DỤNG)
const BAT_QUAI = {
  1: { ten: "Càn",  tuong: "Thiên", hanh: "Kim",  hao: [1,1,1] },
  2: { ten: "Đoài", tuong: "Trạch", hanh: "Kim",  hao: [1,1,0] },
  3: { ten: "Ly",   tuong: "Hỏa",   hanh: "Hỏa",  hao: [1,0,1] },
  4: { ten: "Chấn", tuong: "Lôi",   hanh: "Mộc",  hao: [1,0,0] },
  5: { ten: "Tốn",  tuong: "Phong", hanh: "Mộc",  hao: [0,1,1] },
  6: { ten: "Khảm", tuong: "Thủy",  hanh: "Thủy", hao: [0,1,0] },
  7: { ten: "Cấn",  tuong: "Sơn",   hanh: "Thổ",  hao: [0,0,1] },
  8: { ten: "Khôn", tuong: "Địa",   hanh: "Thổ",  hao: [0,0,0] }
};

const QUE_64 = {
  1: { 1:"Thuần Càn", 2:"Thiên Trạch Lý", 3:"Thiên Hỏa Đồng Nhân", 4:"Thiên Lôi Vô Vọng", 5:"Thiên Phong Cấu", 6:"Thiên Thủy Tụng", 7:"Thiên Sơn Độn", 8:"Thiên Địa Bĩ" },
  2: { 1:"Trạch Thiên Quải", 2:"Thuần Đoài", 3:"Trạch Hỏa Cách", 4:"Trạch Lôi Tùy", 5:"Trạch Phong Đại Quá", 6:"Trạch Thủy Khốn", 7:"Trạch Sơn Hàm", 8:"Trạch Địa Tụy" },
  3: { 1:"Hỏa Thiên Đại Hữu", 2:"Hỏa Trạch Khuê", 3:"Thuần Ly", 4:"Hỏa Lôi Phệ Hạp", 5:"Hỏa Phong Đỉnh", 6:"Hỏa Thủy Vị Tế", 7:"Hỏa Sơn Lữ", 8:"Hỏa Địa Tấn" },
  4: { 1:"Lôi Thiên Đại Tráng", 2:"Lôi Trạch Quy Muội", 3:"Lôi Hỏa Phong", 4:"Thuần Chấn", 5:"Lôi Phong Hằng", 6:"Lôi Thủy Giải", 7:"Lôi Sơn Tiểu Quá", 8:"Lôi Địa Dự" },
  5: { 1:"Phong Thiên Tiểu Súc", 2:"Phong Trạch Trung Phu", 3:"Phong Hỏa Gia Nhân", 4:"Phong Lôi Ích", 5:"Thuần Tốn", 6:"Phong Thủy Hoán", 7:"Phong Sơn Tiệm", 8:"Phong Địa Quán" },
  6: { 1:"Thủy Thiên Nhu", 2:"Thủy Trạch Tiết", 3:"Thủy Hỏa Ký Tế", 4:"Thủy Lôi Truân", 5:"Thủy Phong Tỉnh", 6:"Thuần Khảm", 7:"Thủy Sơn Kiển", 8:"Thủy Địa Tỷ" },
  7: { 1:"Sơn Thiên Đại Súc", 2:"Sơn Trạch Tổn", 3:"Sơn Hỏa Bí", 4:"Sơn Lôi Di", 5:"Sơn Phong Cổ", 6:"Sơn Thủy Mông", 7:"Thuần Cấn", 8:"Sơn Địa Bác" },
  8: { 1:"Địa Thiên Thái", 2:"Địa Trạch Lâm", 3:"Địa Hỏa Minh Di", 4:"Địa Lôi Phục", 5:"Địa Phong Thăng", 6:"Địa Thủy Sư", 7:"Địa Sơn Khiêm", 8:"Thuần Khôn" }
};

function timSoQuaiTu3Hao(arr3) {
  for (let k = 1; k <= 8; k++) {
    const h = BAT_QUAI[k].hao;
    if (h[0] === arr3[0] && h[1] === arr3[1] && h[2] === arr3[2]) return k;
  }
  return 1;
}

function ve6HaoHTML(hao6, haoDongIdx) {
  let html = '<div class="hao-stack">';
  for (let i = 5; i >= 0; i--) {
    const isDong = (i + 1 === haoDongIdx);
    const bar = hao6[i] === 1
      ? `<div class="hao-duong"></div>`
      : `<div class="hao-am-part"></div><div class="hao-am-part"></div>`;
    html += `
      <div class="hao-row ${isDong ? 'hao-dong' : ''}">
        <span style="width:16px;text-align:right;">H${i+1}</span>
        <div class="hao-bar-wrap">${bar}</div>
        <span style="width:14px;color:#c92a2a;font-weight:bold;">${isDong ? '●' : ''}</span>
      </div>`;
  }
  return html + '</div>';
}

function hienThiMaiHoa(thuong, ha, haoDong, moTaNguon) {
  const qThuong = BAT_QUAI[thuong];
  const qHa = BAT_QUAI[ha];
  const haoChu = [...qHa.hao, ...qThuong.hao];

  const hoHa = timSoQuaiTu3Hao([haoChu[1], haoChu[2], haoChu[3]]);
  const hoThuong = timSoQuaiTu3Hao([haoChu[2], haoChu[3], haoChu[4]]);
  const haoHo = [...BAT_QUAI[hoHa].hao, ...BAT_QUAI[hoThuong].hao];

  const haoBien = [...haoChu];
  haoBien[haoDong - 1] = haoBien[haoDong - 1] === 1 ? 0 : 1;
  const bienHa = timSoQuaiTu3Hao(haoBien.slice(0, 3));
  const bienThuong = timSoQuaiTu3Hao(haoBien.slice(3, 6));

  const theLaThuong = (haoDong <= 3);
  const queThe = theLaThuong ? qThuong : qHa;
  const queDung = theLaThuong ? qHa : qThuong;
  const bienDung = theLaThuong ? BAT_QUAI[bienHa] : BAT_QUAI[bienThuong];

  const sinh = { "Kim": "Thủy", "Thủy": "Mộc", "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim" };
  const khac = { "Kim": "Mộc", "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim" };

  function danhGiaTheDung(hThe, hDung) {
    if (hThe === hDung) return `<b style="color:#2b8a3e;">Tỷ Hòa (Cát)</b> — Thuận lợi, có người đồng hành hỗ trợ.`;
    if (sinh[hDung] === hThe) return `<b style="color:#2b8a3e;">Dụng sinh Thể (Đại Cát)</b> — Rất tốt, việc tự thành, dễ có lộc và quý nhân.`;
    if (khac[hThe] === hDung) return `<b style="color:#2b8a3e;">Thể khắc Dụng (Tiểu Cát)</b> — Làm chủ được tình thế, cần bỏ công sức nhưng sẽ thành công.`;
    if (sinh[hThe] === hDung) return `<b style="color:#b8860b;">Thể sinh Dụng (Hao tổn)</b> — Tốn công sức, tiền bạc hoặc tâm trí cho việc này.`;
    if (khac[hDung] === hThe) return `<b style="color:#c92a2a;">Dụng khắc Thể (Hung)</b> — Gặp trở ngại, áp lực, nên thận trọng chờ thời.`;
    return "";
  }

  document.getElementById('mhThongTinGio').innerHTML = moTaNguon + ` · <b>Hào động: Hào ${haoDong}</b>`;
  document.getElementById('mhBaQue').innerHTML = `
    <div class="que-card">
      <h4>QUẺ CHỦ: ${QUE_64[thuong][ha]}</h4>
      <div class="que-sub">Thượng ${qThuong.ten} (${qThuong.hanh}) · Hạ ${qHa.ten} (${qHa.hanh})</div>
      ${ve6HaoHTML(haoChu, haoDong)}
      <div style="font-size:12px;"><b>Thể:</b> ${queThe.ten} (${queThe.hanh}) | <b>Dụng:</b> ${queDung.ten} (${queDung.hanh})</div>
    </div>
    <div class="que-card">
      <h4>QUẺ HỔ: ${QUE_64[hoThuong][hoHa]}</h4>
      <div class="que-sub">Thượng ${BAT_QUAI[hoThuong].ten} (${BAT_QUAI[hoThuong].hanh}) · Hạ ${BAT_QUAI[hoHa].ten} (${BAT_QUAI[hoHa].hanh})</div>
      ${ve6HaoHTML(haoHo, 0)}
      <div style="font-size:12px;">Quá trình diễn biến ở giữa</div>
    </div>
    <div class="que-card">
      <h4>QUẺ BIẾN: ${QUE_64[bienThuong][bienHa]}</h4>
      <div class="que-sub">Thượng ${BAT_QUAI[bienThuong].ten} (${BAT_QUAI[bienThuong].hanh}) · Hạ ${BAT_QUAI[bienHa].ten} (${BAT_QUAI[bienHa].hanh})</div>
      ${ve6HaoHTML(haoBien, 0)}
      <div style="font-size:12px;">Kết cục cuối cùng</div>
    </div>
  `;

  document.getElementById('mhLuanGiai').innerHTML = `
    <p><b>1. Hiện tại (Quẻ Chủ):</b> Quẻ Thể hành <b>${queThe.hanh}</b>, Quẻ Dụng hành <b>${queDung.hanh}</b> ➔ ${danhGiaTheDung(queThe.hanh, queDung.hanh)}</p>
    <p style="margin-top:6px;"><b>2. Kết cục (Quẻ Biến):</b> Quẻ Thể (<b>${queThe.hanh}</b>) gặp Biến Dụng (<b>${bienDung.ten} - ${bienDung.hanh}</b>) ➔ ${danhGiaTheDung(queThe.hanh, bienDung.hanh)}</p>
  `;
  document.getElementById('mhKetQua').style.display = 'block';
}

function lapQueTheoSo() {
  const s1 = parseInt(document.getElementById('mhSo1').value);
  const s2 = parseInt(document.getElementById('mhSo2').value);
  const s3 = parseInt(document.getElementById('mhSo3').value);
  if (!s1 || !s2 || s1 < 1 || s2 < 1) { alert("Vui lòng nhập Số thứ 1 và Số thứ 2!"); return; }
  const thuong = (s1 % 8 === 0) ? 8 : (s1 % 8);
  const ha = (s2 % 8 === 0) ? 8 : (s2 % 8);
  const tong = s3 ? s3 : (s1 + s2);
  const haoDong = (tong % 6 === 0) ? 6 : (tong % 6);
  hienThiMaiHoa(thuong, ha, haoDong, `Lập quẻ theo số (${s1}, ${s2}${s3 ? ', ' + s3 : ''})`);
}

function gieoQueNgauNhien() {
  const s1 = Math.floor(Math.random() * 99) + 1;
  const s2 = Math.floor(Math.random() * 99) + 1;
  document.getElementById('mhSo1').value = s1;
  document.getElementById('mhSo2').value = s2;
  document.getElementById('mhSo3').value = "";
  lapQueTheoSo();
}

function lapQueTheoGio() {
  const now = new Date();
  const am = doiDuongSangAm(now.getDate(), now.getMonth() + 1, now.getFullYear());
  const cc = layCanChiNam(am.nam);
  const soNam = cc.chiIdx + 1;
  const gioIdx = Math.floor(((now.getHours() + 1) % 24) / 2);
  const soGio = gioIdx + 1;

  const tongThuong = soNam + am.thang + am.ngay;
  const tongHa = tongThuong + soGio;
  const thuong = (tongThuong % 8 === 0) ? 8 : (tongThuong % 8);
  const ha = (tongHa % 8 === 0) ? 8 : (tongHa % 8);
  const haoDong = (tongHa % 6 === 0) ? 6 : (tongHa % 6);

  hienThiMaiHoa(thuong, ha, haoDong,
    `Lập theo giờ hiện tại: Ngày ${am.ngay}/${am.thang}/${am.nam} ÂL (${cc.ten}), Giờ ${DIA_CHI[gioIdx]}`);
}
