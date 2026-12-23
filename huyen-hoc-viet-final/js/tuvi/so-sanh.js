// BỘ MÁY SO SÁNH 2 LÁ SỐ: CÁT - HUNG - LỢI - HẠI (3 Tầng Phân Tích)

function capNhatDropdownHoSo() {
  const ds = layDanhSachHoSo();
  const opts = `<option value="">-- Chọn từ hồ sơ đã lưu --</option>` +
    ds.map(x => `<option value="${x.id}">${x.hoTen} (${x.ngaySinh} - ${x.gioiTinh})</option>`).join('');
  const elA = document.getElementById('ssLoadA');
  const elB = document.getElementById('ssLoadB');
  if (elA) elA.innerHTML = opts;
  if (elB) elB.innerHTML = opts;
}

function napHoSoVaoSoSanh(ben, idStr) {
  if (!idStr) return;
  const item = layDanhSachHoSo().find(x => String(x.id) === String(idStr));
  if (!item) return;
  document.getElementById('ssTen' + ben).value = item.hoTen;
  document.getElementById('ssGt' + ben).value = item.gioiTinh;
  document.getElementById('ssNgay' + ben).value = item.ngaySinh;
  document.getElementById('ssGio' + ben).value = item.gioSinh;
}

function xemNhanhLaSo(ben) {
  document.getElementById('tvHoTen').value = document.getElementById('ssTen' + ben).value;
  document.getElementById('tvGioiTinh').value = document.getElementById('ssGt' + ben).value;
  document.getElementById('tvLoaiLich').value = "duong";
  document.getElementById('tvNgaySinh').value = document.getElementById('ssNgay' + ben).value;
  document.getElementById('tvGioSinh').value = document.getElementById('ssGio' + ben).value;
  veLaSoTuVi();
  const btnTuVi = document.querySelector('.tab-btn');
  chuyenTab('tuvi', btnTuVi);
}

// Kiểm tra Tứ Hóa của canIdx (Người X) bay vào cung nào trên lá số Người Y
function xetTuHoaPhiCung(tenX, canX, tenY, lsY) {
  const dsTuHoa = TU_HOA_CAN[canX]; // [Lộc, Quyền, Khoa, Kỵ]
  const tenHoa = ["Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ"];
  const ketQua = [];
  dsTuHoa.forEach((saoTen, i) => {
    const idx = lsY.viTriSao[saoTen];
    if (idx !== undefined) {
      const cungY = lsY.cung12[idx];
      ketQua.push({ hoa: tenHoa[i], sao: saoTen, cung: cungY.tenCung, isKy: i === 3 });
    }
  });
  return ketQua;
}

function chaySoSanhHaiNguoi() {
  const mucDich = document.getElementById('ssMucDich').value;
  const tenA = document.getElementById('ssTenA').value.trim() || "Người A";
  const gtA  = document.getElementById('ssGtA').value;
  const ngA  = document.getElementById('ssNgayA').value;
  const gioA = document.getElementById('ssGioA').value;

  const tenB = document.getElementById('ssTenB').value.trim() || "Người B";
  const gtB  = document.getElementById('ssGtB').value;
  const ngB  = document.getElementById('ssNgayB').value;
  const gioB = document.getElementById('ssGioB').value;

  if (!ngA || !ngB) { alert("Vui lòng nhập đủ ngày sinh của cả 2 người!"); return; }

  const lsA = lapLaSoTuVi(ngA, "duong", gioA, gtA);
  const lsB = lapLaSoTuVi(ngB, "duong", gioB, gtB);

  let diem = 35; // Điểm nền
  const diemLoi = [];
  const diemHai = [];

  // ================= TẦNG 1: NẠP ÂM & CAN CHI =================
  const nh = soSanhNguHanh(lsA.canChiNam.hanhMenh, lsB.canChiNam.hanhMenh);
  let textNH = "";
  if (nh.loai === "duocsinh" || nh.loai === "sinhnhap") {
    diem += 18;
    textNH = `<b>Tương Sinh (${nh.text})</b> — Năng lượng bản mệnh bồi đắp, nâng đỡ nhau rất tốt.`;
    diemLoi.push(`Ngũ hành Bản Mệnh tương sinh (${lsA.canChiNam.hanhMenh} – ${lsB.canChiNam.hanhMenh}), dễ mang lại may mắn và sự đồng cảm.`);
  } else if (nh.loai === "tyhoa") {
    diem += 13;
    textNH = `<b>Tỷ Hòa (${lsA.canChiNam.hanhMenh} – ${lsB.canChiNam.hanhMenh})</b> — Cùng tần số, dễ hòa hợp và bình đẳng.`;
    diemLoi.push(`Bản Mệnh cùng hành ${lsA.canChiNam.hanhMenh}, tư duy và nhịp sống tương đồng.`);
  } else {
    diem -= 6;
    textNH = `<b>Tương Khắc (${nh.text})</b> — Có sự đối lập về cá tính hoặc cách giải quyết vấn đề.`;
    diemHai.push(`Ngũ hành Bản Mệnh tương khắc (${lsA.canChiNam.hanhMenh} – ${lsB.canChiNam.hanhMenh}), dễ xảy ra bất đồng nếu cả hai cùng cố chấp.`);
  }

  const canHop = xetThienCanHop(lsA.canChiNam.canIdx, lsB.canChiNam.canIdx);
  const chiHop = xetDiaChiHop(lsA.canChiNam.chiIdx, lsB.canChiNam.chiIdx);
  diem += canHop.diem + chiHop.diem;
  if (canHop.loai === "cat") diemLoi.push(canHop.text);
  if (canHop.loai === "hung") diemHai.push(canHop.text);
  if (chiHop.loai === "cat") diemLoi.push(chiHop.text);
  if (chiHop.loai === "hung") diemHai.push(chiHop.text);

  // ================= TẦNG 2: CUNG PHI BÁT TRẠCH =================
  const phiA = tinhCungPhi(lsA.amLich.nam, gtA);
  const phiB = tinhCungPhi(lsB.amLich.nam, gtB);
  const saoGhep = GHEP_CUNG_PHI[phiA.quaiSo][phiB.quaiSo];
  const infoGhep = LUAN_CUNG_PHI_HOP[saoGhep];
  diem += infoGhep.diem;

  const luanPhiText = (mucDich === "cuoihoi") ? infoGhep.cuoihoi : infoGhep.giaoluu;
  if (infoGhep.cat) {
    diemLoi.push(`Cung Phi ghép được <b>${saoGhep}</b>: ${luanPhiText}`);
  } else {
    diemHai.push(`Cung Phi ghép gặp <b>${saoGhep}</b>: ${luanPhiText}`);
  }

  // ================= TẦNG 3: ĐỐI CHIẾU LÁ SỐ TỬ VI =================
  // Xét tương quan Cung Mệnh của A và B
  const menhHop = xetDiaChiHop(lsA.menhIdx, lsB.menhIdx);
  let textMenhTuVi = "";
  if (menhHop.loai === "cat") {
    diem += 10;
    textMenhTuVi = `Cung Mệnh của ${tenA} (${DIA_CHI[lsA.menhIdx]}) và ${tenB} (${DIA_CHI[lsB.menhIdx]}) ở thế <b>Hợp</b> — Tư chất và mục tiêu sống rất dễ đồng hành.`;
    diemLoi.push(`Vị trí Cung Mệnh hai lá số hợp nhau (${DIA_CHI[lsA.menhIdx]} – ${DIA_CHI[lsB.menhIdx]}), dễ thấu hiểu nội tâm.`);
  } else if (menhHop.loai === "hung") {
    diem -= 5;
    textMenhTuVi = `Cung Mệnh của ${tenA} (${DIA_CHI[lsA.menhIdx]}) và ${tenB} (${DIA_CHI[lsB.menhIdx]}) ở thế <b>Xung/Hại</b> — Cách hành xử khác biệt, cần tôn trọng cá tính của nhau.`;
    diemHai.push(`Vị trí Cung Mệnh hai lá số xung/hại (${DIA_CHI[lsA.menhIdx]} – ${DIA_CHI[lsB.menhIdx]}), cần tránh áp đặt ý kiến.`);
  } else {
    diem += 4;
    textMenhTuVi = `Cung Mệnh của ${tenA} (${DIA_CHI[lsA.menhIdx]}) và ${tenB} (${DIA_CHI[lsB.menhIdx]}) ở thế <b>Bình hòa</b>.`;
  }

  // Xét cung mục tiêu (Phu Thê cho Cưới hỏi; Nô Bộc / Tài Bạch cho Giao lưu)
  const cungMucTieu = (mucDich === "cuoihoi") ? "PHU THÊ" : "NÔ BỘC";
  const cA = lsA.cung12.find(c => c.tenCung === cungMucTieu);
  const cB = lsB.cung12.find(c => c.tenCung === cungMucTieu);
  const ctA = cA.chinhTinh.map(s => `${s.ten}(${s.tt})`).join(', ') || "Vô Chính Diệu";
  const ctB = cB.chinhTinh.map(s => `${s.ten}(${s.tt})`).join(', ') || "Vô Chính Diệu";

  // Xét Tứ Hóa Phi Cung (Can năm A chiếu sang lá số B và ngược lại)
  const phiAB = xetTuHoaPhiCung(tenA, lsA.canChiNam.canIdx, tenB, lsB);
  const phiBA = xetTuHoaPhiCung(tenB, lsB.canChiNam.canIdx, tenA, lsA);

  const cungTrongTam = (mucDich === "cuoihoi")
    ? ["MỆNH", "PHU THÊ", "PHÚC ĐỨC", "ĐIỀN TRẠCH", "TÀI BẠCH"]
    : ["MỆNH", "TÀI BẠCH", "QUAN LỘC", "NÔ BỘC", "THIÊN DI"];

  phiAB.forEach(item => {
    if (cungTrongTam.includes(item.cung)) {
      if (!item.isKy) {
        diem += 3;
        diemLoi.push(`<b>${tenA}</b> mang <b>${item.hoa}</b> vào cung <b>${item.cung}</b> của ${tenB} (lợi về hỗ trợ/tài lộc/uy tín).`);
      } else {
        diem -= 3;
        diemHai.push(`<b>${tenA}</b> mang <b>Hóa Kỵ</b> vào cung <b>${item.cung}</b> của ${tenB} (dễ gây áp lực hoặc lo nghĩ ở mảng ${item.cung}).`);
      }
    }
  });

  phiBA.forEach(item => {
    if (cungTrongTam.includes(item.cung)) {
      if (!item.isKy) {
        diem += 3;
        diemLoi.push(`<b>${tenB}</b> mang <b>${item.hoa}</b> vào cung <b>${item.cung}</b> của ${tenA} (mang lại duyên lành và trợ lực).`);
      } else {
        diem -= 3;
        diemHai.push(`<b>${tenB}</b> mang <b>Hóa Kỵ</b> vào cung <b>${item.cung}</b> của ${tenA} (cần khéo léo tránh hiểu lầm ở mảng ${item.cung}).`);
      }
    }
  });

  // Giới hạn điểm 0..100
  diem = Math.max(10, Math.min(98, diem));

  let xepLoai = "", mauScore = "#2b8a3e";
  if (diem >= 80) { xepLoai = "ĐẠI CÁT — Rất Hợp & Nhiều Điểm Lợi"; mauScore = "#2b8a3e"; }
  else if (diem >= 65) { xepLoai = "KHÁ TỐT — Thuận Lợi Để Đồng Hành"; mauScore = "#2b8a3e"; }
  else if (diem >= 48) { xepLoai = "TRUNG BÌNH — Cát Hung Đan Xen, Cần Dung Hòa"; mauScore = "#b8860b"; }
  else { xepLoai = "NHIỀU THỬ THÁCH — Cần Khéo Léo Hóa Giải"; mauScore = "#c92a2a"; }

  const tieuDeMucDich = (mucDich === "cuoihoi") ? "Cưới Hỏi / Tình Duyên" : "Giao Lưu / Hợp Tác Làm Ăn";

  const out = document.getElementById('ssKetQua');
  out.style.display = 'block';
  out.innerHTML = `
    <div class="card-title">Báo Cáo So Sánh: ${tenA} & ${tenB} (${tieuDeMucDich})</div>

    <div class="score-banner">
      <div class="score-num" style="color:${mauScore};">${diem}/100</div>
      <div class="score-label" style="color:${mauScore};">${xepLoai}</div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${diem}%; background:${mauScore};"></div>
      </div>
      <div style="font-size:12.5px; color:var(--text-muted); margin-top:6px;">
        <b>${tenA}:</b> ${lsA.canChiNam.ten} (${lsA.canChiNam.napAm}) · Cung ${phiA.info.ten} &nbsp;|&nbsp;
        <b>${tenB}:</b> ${lsB.canChiNam.ten} (${lsB.canChiNam.napAm}) · Cung ${phiB.info.ten}
      </div>
      <div class="btn-row" style="max-width:420px; margin:12px auto 0;">
        <button class="btn btn-outline" style="padding:7px;" onclick="xemNhanhLaSo('A')">🔍 Xem Lá Số ${tenA}</button>
        <button class="btn btn-outline" style="padding:7px;" onclick="xemNhanhLaSo('B')">🔍 Xem Lá Số ${tenB}</button>
      </div>
    </div>

    <div class="tier-card">
      <h4>Tầng 1: Nạp Âm Bản Mệnh & Thiên Can – Địa Chi</h4>
      <p>• <b>Ngũ Hành:</b> ${textNH}</p>
      <p>• <b>Thiên Can:</b> ${canHop.text}</p>
      <p>• <b>Địa Chi:</b> ${chiHop.text}</p>
    </div>

    <div class="tier-card">
      <h4>Tầng 2: Cung Phi Bát Trạch</h4>
      <p>• <b>${tenA}</b> mệnh <b>${phiA.info.ten}</b> (${phiA.info.nhom}) ghép với <b>${tenB}</b> mệnh <b>${phiB.info.ten}</b> (${phiB.info.nhom}) ➔ Được cung <b class="${infoGhep.cat ? 'cat-tag' : 'hung-tag'}">${saoGhep}</b>.</p>
      <p>• <b>Nhận định:</b> ${luanPhiText}</p>
    </div>

    <div class="tier-card">
      <h4>Tầng 3: Đối Chiếu Lá Số Tử Vi & Tứ Hóa Tương Tác</h4>
      <p>• <b>Tương quan Cung Mệnh:</b> ${textMenhTuVi}</p>
      <p>• <b>Cung ${cungMucTieu} của ${tenA}:</b> ${ctA} | <b>Của ${tenB}:</b> ${ctB}</p>
      <p>• <b>Tứ Hóa năm sinh ${tenA} chiếu sang ${tenB}:</b> ${phiAB.map(x => `${x.hoa} ➔ ${x.cung}`).join(' · ')}</p>
      <p>• <b>Tứ Hóa năm sinh ${tenB} chiếu sang ${tenA}:</b> ${phiBA.map(x => `${x.hoa} ➔ ${x.cung}`).join(' · ')}</p>
    </div>

    <div class="pros-cons-grid">
      <div class="box-cat">
        <h4>✅ ĐIỂM LỢI (CÁT) NÊN PHÁT HUY</h4>
        <ul>${diemLoi.length ? diemLoi.map(x => `<li>${x}</li>`).join('') : '<li>Hai bên ở trạng thái bình hòa, tự chủ xây dựng mối quan hệ.</li>'}</ul>
      </div>
      <div class="box-hung">
        <h4>⚠️ ĐIỂM HẠI (HUNG) CẦN LƯU Ý</h4>
        <ul>${diemHai.length ? diemHai.map(x => `<li>${x}</li>`).join('') : '<li>Không phát hiện xung khắc lớn; chỉ cần duy trì sự tôn trọng và minh bạch.</li>'}</ul>
      </div>
    </div>
  `;
  out.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
