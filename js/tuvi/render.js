// Vẽ Lá Số 12 Cung + Popup Luận Giải Chi Tiết + Lưu Hồ Sơ
const VI_TRI_LUOI = [
  { chiIdx: 5,  row: 1, col: 1 }, { chiIdx: 6,  row: 1, col: 2 },
  { chiIdx: 7,  row: 1, col: 3 }, { chiIdx: 8,  row: 1, col: 4 },
  { chiIdx: 4,  row: 2, col: 1 }, { chiIdx: 9,  row: 2, col: 4 },
  { chiIdx: 3,  row: 3, col: 1 }, { chiIdx: 10, row: 3, col: 4 },
  { chiIdx: 2,  row: 4, col: 1 }, { chiIdx: 1,  row: 4, col: 2 },
  { chiIdx: 0,  row: 4, col: 3 }, { chiIdx: 11, row: 4, col: 4 }
];

const NHI_HOP_MAP = [1, 0, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2];

let LA_SO_HIEN_TAI = null;
let CUNG_DANG_MO_TEXT = "";

function chonCung(chiIdx) {
  document.querySelectorAll('.cung').forEach(el => {
    el.classList.remove('hl-chon', 'hl-tamhop', 'hl-xung', 'hl-nhihop');
  });
  const th1 = (chiIdx + 4) % 12;
  const th2 = (chiIdx + 8) % 12;
  const xung = (chiIdx + 6) % 12;
  const nh = NHI_HOP_MAP[chiIdx];

  document.getElementById('cung-' + chiIdx)?.classList.add('hl-chon');
  document.getElementById('cung-' + th1)?.classList.add('hl-tamhop');
  document.getElementById('cung-' + th2)?.classList.add('hl-tamhop');
  document.getElementById('cung-' + xung)?.classList.add('hl-xung');
  document.getElementById('cung-' + nh)?.classList.add('hl-nhihop');

  moModalLuanGiai(chiIdx);
}

function moModalLuanGiai(chiIdx) {
  if (!LA_SO_HIEN_TAI) return;
  const kq = LA_SO_HIEN_TAI;
  const c = kq.cung12[chiIdx];
  const th1 = kq.cung12[(chiIdx + 4) % 12];
  const th2 = kq.cung12[(chiIdx + 8) % 12];
  const xung = kq.cung12[(chiIdx + 6) % 12];

  document.getElementById('modalCungTitle').innerText =
    `CUNG ${c.tenCung}${c.laCungThan ? ' (CƯ THÂN)' : ''} — ${c.canChiCung}`;
  document.getElementById('modalCungSub').innerText =
    `Đại vận: ${c.daiVan} tuổi · Tiểu vận: ${c.tieuVan} · Tràng Sinh: ${c.trangSinh}` +
    (c.tuanTriet.length ? ` · Gặp ${c.tuanTriet.join(' - ')}` : '');

  let html = "";

  // 1. Ý nghĩa cung
  html += `
    <div class="luan-section">
      <h4>1. Ý nghĩa bản cung</h4>
      <p>${LUAN_12_CUNG[c.tenCung] || ""}</p>
    </div>`;

  // 2. Luận Chính Tinh
  html += `<div class="luan-section"><h4>2. Chính Tinh tọa thủ</h4>`;
  if (c.chinhTinh.length > 0) {
    html += `<ul>`;
    c.chinhTinh.forEach(s => {
      const info = LUAN_CHINH_TINH[s.ten];
      const laSang = ["M", "V", "Đ"].includes(s.tt);
      const giai = info ? (laSang ? info.sang : info.toi) : "";
      html += `<li><b>${s.ten} (${s.tt}):</b> ${giai}</li>`;
    });
    html += `</ul>`;
  } else {
    const saoMuon = xung.chinhTinh.map(s => `${s.ten} (${s.tt})`).join(', ') || "Không có";
    html += `<p><b>Vô Chính Diệu:</b> Cung này không có chính tinh tọa thủ, tính chất linh hoạt và chịu ảnh hưởng mạnh từ cung xung chiếu (<b>${xung.tenCung}</b> với bộ sao: <b>${saoMuon}</b>).</p>`;
    if (c.tuanTriet.length > 0) {
      html += `<p style="margin-top:4px;color:var(--moc);"><b>Điểm sáng:</b> Vô Chính Diệu gặp <b>${c.tuanTriet.join('/')}</b> giúp tụ khí, làm giảm sự bấp bênh và tăng độ vững chắc.</p>`;
    }
  }
  html += `</div>`;

  // 3. Cát tinh trợ lực
  const catNoiBat = c.phuCat.filter(s => !s.luu && LUAN_PHU_TINH[s.ten]);
  html += `<div class="luan-section"><h4>3. Cát Tinh trợ lực</h4>`;
  if (catNoiBat.length > 0) {
    html += `<ul>` + catNoiBat.map(s => `<li><b>${s.ten}:</b> ${LUAN_PHU_TINH[s.ten]}</li>`).join('') + `</ul>`;
  } else {
    html += `<p>Các cát tinh nòng cốt không đóng trực tiếp tại cung này; cần xem thêm sự trợ lực từ Tam Hợp và Xung Chiếu.</p>`;
  }
  html += `</div>`;

  // 4. Sát tinh & Tuần/Triệt
  const satNoiBat = c.phuSat.filter(s => !s.luu && LUAN_PHU_TINH[s.ten]);
  html += `<div class="luan-section"><h4>4. Sát Tinh & Lưu ý</h4>`;
  if (satNoiBat.length > 0) {
    html += `<ul>` + satNoiBat.map(s => `<li><b>${s.ten}:</b> ${LUAN_PHU_TINH[s.ten]}</li>`).join('') + `</ul>`;
  } else {
    html += `<p>Không có sát tinh nặng đóng trực tiếp tại cung, nền tảng tương đối êm ả.</p>`;
  }
  if (c.tuanTriet.length > 0 && c.chinhTinh.length > 0) {
    html += `<p style="margin-top:6px;"><b>Ảnh hưởng ${c.tuanTriet.join(' / ')}:</b> Làm giảm bớt cường độ của cả sao tốt lẫn sao xấu tại cung; nếu sao đang Hãm thì có tác dụng kìm hãm cái xấu (phản vi kỳ), nếu sao đang sáng thì thành quả đến chậm hơn nhưng chắc chắn hơn.</p>`;
  }
  html += `</div>`;

  // 5. Tam Hợp & Xung Chiếu
  const fmtCT = cg => cg.chinhTinh.length ? cg.chinhTinh.map(s => `${s.ten}(${s.tt})`).join(', ') : "Vô Chính Diệu";
  html += `
    <div class="luan-section">
      <h4>5. Cục diện Tam Hợp & Xung Chiếu</h4>
      <ul>
        <li><b>Xung chiếu (${xung.tenCung} - ${xung.canChiCung}):</b> ${fmtCT(xung)}</li>
        <li><b>Tam hợp 1 (${th1.tenCung} - ${th1.canChiCung}):</b> ${fmtCT(th1)}</li>
        <li><b>Tam hợp 2 (${th2.tenCung} - ${th2.canChiCung}):</b> ${fmtCT(th2)}</li>
      </ul>
    </div>`;

  document.getElementById('modalCungBody').innerHTML = html;
  document.getElementById('cungModal').classList.add('open');

  // Chuẩn bị text copy hỏi AI
  const hoTen = document.getElementById('tvHoTen').value.trim() || "Đương số";
  CUNG_DANG_MO_TEXT =
    `Luận giải chuyên sâu cung ${c.tenCung} (${c.canChiCung}) của ${hoTen} (${kq.amDuongText}, ${kq.canChiNam.napAm}, ${kq.cuc.ten}):
` +
    `- Chính tinh: ${fmtCT(c)}
` +
    `- Phụ tinh cát: ${c.phuCat.map(s => s.ten).join(', ') || 'Không'}
` +
    `- Phụ tinh sát: ${c.phuSat.map(s => s.ten).join(', ') || 'Không'}
` +
    `- Tuần/Triệt: ${c.tuanTriet.join(', ') || 'Không'} | Đại vận: ${c.daiVan} tuổi | Tràng sinh: ${c.trangSinh}
` +
    `- Xung chiếu (${xung.tenCung}): ${fmtCT(xung)}
` +
    `- Tam hợp (${th1.tenCung}, ${th2.tenCung}): ${fmtCT(th1)} | ${fmtCT(th2)}`;
}

function dongModalCung(e) {
  if (!e || e.target.id === 'cungModal') {
    document.getElementById('cungModal').classList.remove('open');
  }
}

function copyDuLieuCung() {
  if (!CUNG_DANG_MO_TEXT) return;
  navigator.clipboard.writeText(CUNG_DANG_MO_TEXT).then(() => {
    alert("Đã copy toàn bộ dữ liệu cung! Bạn có thể dán thẳng vào Gemini để hỏi luận chuyên sâu.");
  }).catch(() => {
    prompt("Copy đoạn dữ liệu dưới đây:", CUNG_DANG_MO_TEXT);
  });
}

function veLaSoTuVi() {
  const hoTen = document.getElementById('tvHoTen').value.trim() || "Chưa nhập tên";
  const gioiTinh = document.getElementById('tvGioiTinh').value;
  const loaiLich = document.getElementById('tvLoaiLich').value;
  const ngaySinh = document.getElementById('tvNgaySinh').value;
  const gioSinh = document.getElementById('tvGioSinh').value;
  const namXem = parseInt(document.getElementById('tvNamXem').value) || 2026;

  if (!ngaySinh) { alert("Vui lòng chọn ngày sinh!"); return; }

  const kq = lapLaSoTuVi(ngaySinh, loaiLich, gioSinh, gioiTinh, namXem);
  LA_SO_HIEN_TAI = kq;

  const grid = document.getElementById('laso-grid');
  grid.innerHTML = "";

  VI_TRI_LUOI.forEach(vt => {
    const c = kq.cung12[vt.chiIdx];
    const div = document.createElement('div');
    div.className = 'cung' + (c.laCungMenh ? ' cung-menh' : '');
    div.id = 'cung-' + c.chiIdx;
    div.style.gridRow = vt.row;
    div.style.gridColumn = vt.col;
    div.onclick = () => chonCung(c.chiIdx);

    const nhanThan = c.laCungThan ? `<span class="badge-than">THÂN</span>` : "";
    const htmlChinh = c.chinhTinh.length > 0
      ? c.chinhTinh.map(s => `<div class="sao-chinh hanh-${s.hanh}">${s.ten} (${s.tt})</div>`).join('')
      : `<div class="vcd">Vô Chính Diệu</div>`;

    const fmtSao = s => `<div class="hanh-${s.hanh}${s.bold ? ' sao-bold' : ''}${s.luu ? ' sao-luu' : ''}">${s.ten}</div>`;
    const htmlCat = c.phuCat.map(fmtSao).join('');
    const htmlSat = c.phuSat.map(fmtSao).join('');
    const htmlTT = c.tuanTriet.length > 0 ? `<span class="badge-tt">${c.tuanTriet.join(' · ')}</span>` : `<span></span>`;

    div.innerHTML = `
      <div class="cung-header">
        <span class="dia-chi">${c.canChiCung}</span>
        <span class="ten-cung">${c.tenCung}${nhanThan}</span>
        <span class="dai-van">${c.daiVan}</span>
      </div>
      <div class="chinh-tinh-box">${htmlChinh}</div>
      <div class="phu-tinh-grid">
        <div class="phu-cat">${htmlCat}</div>
        <div class="phu-sat">${htmlSat}</div>
      </div>
      <div class="cung-footer">
        <span>${c.tieuVan}</span>
        ${htmlTT}
        <span>${c.trangSinh}</span>
      </div>
    `;
    grid.appendChild(div);
  });

  const tb = document.createElement('div');
  tb.className = 'thien-ban';
  const nhuanTxt = kq.amLich.nhuan ? " (Nhuận)" : "";
  tb.innerHTML = `
    <h3>LÁ SỐ TỬ VI</h3>
    <div class="sub-brand">Huyền Học Việt · Nam Phái</div>
    <table class="tb-table">
      <tr><td>Họ và tên:</td><td><b>${hoTen}</b> (${kq.amDuongText})</td></tr>
      <tr><td>Dương lịch:</td><td>${kq.duongStr}</td></tr>
      <tr><td>Âm lịch:</td><td>${kq.amLich.ngay}/${kq.amLich.thang}${nhuanTxt}/${kq.amLich.nam} (<b>${kq.canChiNam.ten}</b>)</td></tr>
      <tr><td>Giờ sinh:</td><td>Giờ ${kq.gioChiTen}</td></tr>
      <tr><td>Năm xem:</td><td>${kq.namXem} (${kq.canChiXem.ten}) — <b>${kq.tuoiMu} tuổi</b></td></tr>
    </table>
    <hr class="tb-divider">
    <table class="tb-table">
      <tr><td>Bản Mệnh:</td><td class="tb-highlight">${kq.canChiNam.napAm}</td></tr>
      <tr><td>Cục:</td><td class="tb-highlight">${kq.cuc.ten}</td></tr>
      <tr><td>Mệnh - Cục:</td><td>${kq.sinhKhac}</td></tr>
      <tr><td>Âm Dương:</td><td>${kq.lyAmDuong}</td></tr>
      <tr><td>Chủ Mệnh:</td><td>${kq.chuMenh} · <b>Chủ Thân:</b> ${kq.chuThan}</td></tr>
    </table>
  `;
  grid.appendChild(tb);
}

/* LƯU HỒ SƠ */
function layDanhSachHoSo() {
  try { return JSON.parse(localStorage.getItem('hhv_tuvi_profiles') || '[]'); }
  catch { return []; }
}

function luuHoSoTuVi() {
  const hoSo = {
    id: Date.now(),
    hoTen: document.getElementById('tvHoTen').value.trim() || "Không tên",
    gioiTinh: document.getElementById('tvGioiTinh').value,
    loaiLich: document.getElementById('tvLoaiLich').value,
    ngaySinh: document.getElementById('tvNgaySinh').value,
    gioSinh: document.getElementById('tvGioSinh').value,
    namXem: document.getElementById('tvNamXem').value
  };
  const ds = layDanhSachHoSo();
  ds.unshift(hoSo);
  localStorage.setItem('hhv_tuvi_profiles', JSON.stringify(ds.slice(0, 25)));
  hienThiHoSoDaLuu();
  capNhatDropdownHoSo();
  alert("Đã lưu lá số của " + hoSo.hoTen + " vào máy!");
}

function xoaHoSo(id, e) {
  e.stopPropagation();
  const ds = layDanhSachHoSo().filter(item => item.id !== id);
  localStorage.setItem('hhv_tuvi_profiles', JSON.stringify(ds));
  hienThiHoSoDaLuu();
  capNhatDropdownHoSo();
}

function moHoSo(id) {
  const item = layDanhSachHoSo().find(x => x.id === id);
  if (!item) return;
  document.getElementById('tvHoTen').value = item.hoTen;
  document.getElementById('tvGioiTinh').value = item.gioiTinh;
  document.getElementById('tvLoaiLich').value = item.loaiLich || "duong";
  document.getElementById('tvNgaySinh').value = item.ngaySinh;
  document.getElementById('tvGioSinh').value = item.gioSinh;
  document.getElementById('tvNamXem').value = item.namXem || 2026;
  veLaSoTuVi();
}

function hienThiHoSoDaLuu() {
  const bar = document.getElementById('savedProfilesBar');
  const ds = layDanhSachHoSo();
  if (ds.length === 0) { bar.style.display = 'none'; return; }
  bar.style.display = 'flex';
  bar.innerHTML = `<span style="font-size:12px;font-weight:700;color:var(--text-muted);">Đã lưu:</span>` +
    ds.map(x => `<span class="saved-chip" onclick="moHoSo(${x.id})">${x.hoTen} (${x.ngaySinh.slice(0,4)}) <span class="del-x" onclick="xoaHoSo(${x.id}, event)">×</span></span>`).join('');
}
