// MODULE PHONG THỦY BÁT TRẠCH & LA BÀN SVG
const QUAI_BAT_TRACH = {
  1: { ten: "Khảm", hanh: "Thủy", nhom: "Đông Tứ Mệnh", huong: { "Đông Nam":"Sinh Khí", "Đông":"Thiên Y", "Nam":"Diên Niên", "Bắc":"Phục Vị", "Tây":"Họa Hại", "Tây Bắc":"Lục Sát", "Đông Bắc":"Ngũ Quỷ", "Tây Nam":"Tuyệt Mệnh" } },
  2: { ten: "Khôn", hanh: "Thổ",  nhom: "Tây Tứ Mệnh",  huong: { "Đông Bắc":"Sinh Khí", "Tây":"Thiên Y", "Tây Bắc":"Diên Niên", "Tây Nam":"Phục Vị", "Đông":"Họa Hại", "Nam":"Lục Sát", "Đông Nam":"Ngũ Quỷ", "Bắc":"Tuyệt Mệnh" } },
  3: { ten: "Chấn", hanh: "Mộc",  nhom: "Đông Tứ Mệnh", huong: { "Nam":"Sinh Khí", "Bắc":"Thiên Y", "Đông Nam":"Diên Niên", "Đông":"Phục Vị", "Tây Nam":"Họa Hại", "Đông Bắc":"Lục Sát", "Tây Bắc":"Ngũ Quỷ", "Tây":"Tuyệt Mệnh" } },
  4: { ten: "Tốn",  hanh: "Mộc",  nhom: "Đông Tứ Mệnh", huong: { "Bắc":"Sinh Khí", "Nam":"Thiên Y", "Đông":"Diên Niên", "Đông Nam":"Phục Vị", "Tây Bắc":"Họa Hại", "Tây":"Lục Sát", "Tây Nam":"Ngũ Quỷ", "Đông Bắc":"Tuyệt Mệnh" } },
  6: { ten: "Càn",  hanh: "Kim",  nhom: "Tây Tứ Mệnh",  huong: { "Tây":"Sinh Khí", "Đông Bắc":"Thiên Y", "Tây Nam":"Diên Niên", "Tây Bắc":"Phục Vị", "Đông Nam":"Họa Hại", "Bắc":"Lục Sát", "Đông":"Ngũ Quỷ", "Nam":"Tuyệt Mệnh" } },
  7: { ten: "Đoài", hanh: "Kim",  nhom: "Tây Tứ Mệnh",  huong: { "Tây Bắc":"Sinh Khí", "Tây Nam":"Thiên Y", "Đông Bắc":"Diên Niên", "Tây":"Phục Vị", "Bắc":"Họa Hại", "Đông Nam":"Lục Sát", "Nam":"Ngũ Quỷ", "Đông":"Tuyệt Mệnh" } },
  8: { ten: "Cấn",  hanh: "Thổ",  nhom: "Tây Tứ Mệnh",  huong: { "Tây Nam":"Sinh Khí", "Tây Bắc":"Thiên Y", "Tây":"Diên Niên", "Đông Bắc":"Phục Vị", "Nam":"Họa Hại", "Đông":"Lục Sát", "Bắc":"Ngũ Quỷ", "Đông Nam":"Tuyệt Mệnh" } },
  9: { ten: "Ly",   hanh: "Hỏa",  nhom: "Đông Tứ Mệnh", huong: { "Đông":"Sinh Khí", "Đông Nam":"Thiên Y", "Bắc":"Diên Niên", "Nam":"Phục Vị", "Đông Bắc":"Họa Hại", "Tây Nam":"Lục Sát", "Tây":"Ngũ Quỷ", "Tây Bắc":"Tuyệt Mệnh" } }
};

const SAO_BT_INFO = {
  "Sinh Khí":   { cat: true,  ung: "Tốt nhất cho Cửa chính, Phòng làm việc (Tài lộc, danh tiếng)" },
  "Thiên Y":    { cat: true,  ung: "Tốt cho Phòng ngủ, Cửa chính (Sức khỏe, quý nhân)" },
  "Diên Niên":  { cat: true,  ung: "Tốt cho Phòng khách, Phòng ngủ (Hòa thuận, bền vững)" },
  "Phục Vị":    { cat: true,  ung: "Tốt cho Bàn thờ, Bàn học (Bình an, tinh thần vững)" },
  "Họa Hại":    { cat: false, ung: "Nên đặt Kho, Nhà vệ sinh (Tránh cửa chính)" },
  "Lục Sát":    { cat: false, ung: "Nên đặt Nhà vệ sinh, Bếp tọa hung hướng cát" },
  "Ngũ Quỷ":    { cat: false, ung: "Rất hợp đặt Bếp (Tọa Ngũ Quỷ trấn hung) hoặc WC" },
  "Tuyệt Mệnh": { cat: false, ung: "Đại hung — Tránh cửa chính, giường ngủ; đặt WC/Kho" }
};

// Hàm dùng chung cho cả Bát Trạch và So Sánh 2 Lá Số
function tinhCungPhi(namAm, gt) {
  let tong = String(namAm).split('').reduce((a, b) => a + Number(b), 0);
  while (tong > 9) tong = String(tong).split('').reduce((a, b) => a + Number(b), 0);
  let quaiSo;
  if (gt === "Nam") {
    quaiSo = (11 - tong) % 9;
    if (quaiSo === 0) quaiSo = 9;
    if (quaiSo === 5) quaiSo = 2;
  } else {
    quaiSo = (tong + 4) % 9;
    if (quaiSo === 0) quaiSo = 9;
    if (quaiSo === 5) quaiSo = 8;
  }
  return { quaiSo, info: QUAI_BAT_TRACH[quaiSo] };
}

function tinhBatTrach() {
  const nam = parseInt(document.getElementById('btNamSinh').value);
  const gt = document.getElementById('btGioiTinh').value;
  if (!nam || nam < 1900) { alert("Vui lòng nhập năm sinh hợp lệ!"); return; }

  const { info } = tinhCungPhi(nam, gt);
  const cc = layCanChiNam(nam);

  document.getElementById('btTongQuan').innerHTML = `
    <p><b>Gia chủ:</b> ${gt} sinh năm ${nam} (${cc.ten}) — Bản Mệnh: <b>${cc.napAm}</b></p>
    <p style="margin-top:4px;"><b>Cung Phi (Quái Mệnh):</b> <span style="color:var(--primary);font-weight:800;">${info.ten} (Hành ${info.hanh})</span> — Thuộc <b>${info.nhom}</b></p>
  `;

  const dsHuong = ["Bắc", "Đông Bắc", "Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc"];
  document.getElementById('btTableBody').innerHTML = dsHuong.map(h => {
    const sao = info.huong[h];
    const sInfo = SAO_BT_INFO[sao];
    return `
      <tr>
        <td><b>${h}</b></td>
        <td>${sao}</td>
        <td><span class="${sInfo.cat ? 'cat-tag' : 'hung-tag'}">${sInfo.cat ? 'Tốt (Cát)' : 'Xấu (Hung)'}</span></td>
        <td style="font-size:12px;">${sInfo.ung}</td>
      </tr>`;
  }).join('');

  const cx = 150, cy = 150, rOut = 132, rIn = 46;
  let slices = "";
  dsHuong.forEach((h, i) => {
    const a1 = (i * 45 - 90 - 22.5) * Math.PI / 180;
    const a2 = (i * 45 - 90 + 22.5) * Math.PI / 180;
    const aMid = (i * 45 - 90) * Math.PI / 180;
    const x1 = cx + rOut * Math.cos(a1), y1 = cy + rOut * Math.sin(a1);
    const x2 = cx + rOut * Math.cos(a2), y2 = cy + rOut * Math.sin(a2);
    const sao = info.huong[h];
    const isCat = SAO_BT_INFO[sao].cat;
    const fill = isCat ? "#e6f4ea" : "#fbe9e7";
    const stroke = isCat ? "#2b8a3e" : "#c92a2a";
    const tx = cx + 92 * Math.cos(aMid), ty = cy + 92 * Math.sin(aMid);
    const tx2 = cx + 114 * Math.cos(aMid), ty2 = cy + 114 * Math.sin(aMid);

    slices += `
      <path d="M ${cx} ${cy} L ${x1} ${y1} A ${rOut} ${rOut} 0 0 1 ${x2} ${y2} Z" fill="${fill}" stroke="#bfa98a" stroke-width="1"/>
      <text x="${tx2}" y="${ty2}" text-anchor="middle" dominant-baseline="middle" font-size="10" font-weight="bold" fill="#2c241b">${h}</text>
      <text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" font-size="9.5" font-weight="bold" fill="${stroke}">${sao}</text>
    `;
  });

  document.getElementById('btCompass').innerHTML = `
    <svg width="300" height="300" viewBox="0 0 300 300">
      ${slices}
      <circle cx="${cx}" cy="${cy}" r="${rIn}" fill="#7a1c1c" stroke="#d5c5aa" stroke-width="2"/>
      <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="14" font-weight="bold" fill="#fff">${info.ten.toUpperCase()}</text>
      <text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="10" fill="#fae3e3">${info.nhom}</text>
    </svg>
  `;
  document.getElementById('btKetQua').style.display = 'block';
}
