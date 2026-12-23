// Bộ máy tính toán & an sao Tử Vi Đẩu Số (Nam Phái)
function tinhCuc(canMenhIdx, chiMenhIdx) {
  const triCan = Math.floor(canMenhIdx / 2) + 1;
  const nhomChi = [0, 0, 1, 1, 2, 2, 0, 0, 1, 1, 2, 2];
  let tong = triCan + nhomChi[chiMenhIdx];
  if (tong > 5) tong -= 5;
  const bang = {
    1: { ten: "Kim Tứ Cục",  hanh: "Kim",  so: 4, tsIdx: 5 },
    2: { ten: "Thủy Nhị Cục",hanh: "Thủy", so: 2, tsIdx: 8 },
    3: { ten: "Hỏa Lục Cục", hanh: "Hỏa",  so: 6, tsIdx: 2 },
    4: { ten: "Thổ Ngũ Cục", hanh: "Thổ",  so: 5, tsIdx: 8 },
    5: { ten: "Mộc Tam Cục", hanh: "Mộc",  so: 3, tsIdx: 11 }
  };
  return bang[tong];
}

function timViTriTuVi(ngayAm, soCuc) {
  let x = (soCuc - (ngayAm % soCuc)) % soCuc;
  let q = (ngayAm + x) / soCuc;
  if (x === 0) return (2 + q - 1) % 12;
  if (x % 2 === 0) return (2 + q - 1 + x) % 12;
  return (2 + q - 1 - x + 24) % 12;
}

function lapLaSoTuVi(ngayStr, loaiLich, gioChiTen, gioiTinh, namXem = 2026) {
  const [yy, mm, dd] = ngayStr.split('-').map(Number);
  let amLich, duongStr;
  if (loaiLich === "duong") {
    amLich = doiDuongSangAm(dd, mm, yy);
    duongStr = `${String(dd).padStart(2,'0')}/${String(mm).padStart(2,'0')}/${yy}`;
  } else {
    amLich = { ngay: dd, thang: mm, nam: yy, nhuan: false };
    duongStr = "(Nhập theo Âm lịch)";
  }

  const canChiNam = layCanChiNam(amLich.nam);
  const canChiXem = layCanChiNam(namXem);
  const gioIdx = DIA_CHI.indexOf(gioChiTen);

  const menhIdx = (2 + (amLich.thang - 1) - gioIdx + 24) % 12;
  const thanIdx = (2 + (amLich.thang - 1) + gioIdx) % 12;

  const canDanIdx = ((canChiNam.canIdx % 5) * 2 + 2) % 10;
  const canMenhIdx = (canDanIdx + (menhIdx - 2 + 12) % 12) % 10;
  const cuc = tinhCuc(canMenhIdx, menhIdx);

  const laNam = (gioiTinh === "Nam");
  const diThuan = (canChiNam.laNamDuong && laNam) || (!canChiNam.laNamDuong && !laNam);
  const amDuongText = (canChiNam.laNamDuong ? "Dương" : "Âm") + " " + gioiTinh;
  const lyAmDuong = diThuan ? "Âm Dương thuận lý" : "Âm Dương nghịch lý";
  const tuoiMu = namXem - amLich.nam + 1;

  const nhomTV = canChiNam.chiIdx % 4;
  const khoiTVMap = { 0: 10, 1: 7, 2: 4, 3: 1 };
  const tvStart = khoiTVMap[nhomTV];

  const cung12 = [];
  for (let i = 0; i < 12; i++) {
    const canCungIdx = (canDanIdx + (i - 2 + 12) % 12) % 10;
    const vtMenh = (i - menhIdx + 12) % 12;
    const buocDV = diThuan ? vtMenh : (12 - vtMenh) % 12;
    const daiVan = cuc.so + buocDV * 10;
    const offsetTV = laNam ? (i - tvStart + 12) % 12 : (tvStart - i + 12) % 12;
    const chiTV = DIA_CHI[(canChiNam.chiIdx + offsetTV) % 12];

    cung12.push({
      chiIdx: i,
      canChiCung: `${THIEN_CAN[canCungIdx]} ${DIA_CHI[i]}`,
      tenCung: TEN_12_CUNG[vtMenh],
      laCungMenh: i === menhIdx,
      laCungThan: i === thanIdx,
      daiVan,
      tieuVan: chiTV,
      trangSinh: "",
      tuanTriet: [],
      chinhTinh: [],
      phuCat: [],
      phuSat: []
    });
  }

  const viTriSao = {};
  function addChinh(ten, idx) {
    const d = CHINH_TINH_DATA[ten];
    cung12[idx].chinhTinh.push({ ten, hanh: d.hanh, tt: d.tt[idx] });
    viTriSao[ten] = idx;
  }
  function addPhu(ten, idx, hanh, loai, bold = false, luu = false) {
    const obj = { ten, hanh, bold, luu };
    if (loai === "cat") cung12[idx].phuCat.push(obj);
    else cung12[idx].phuSat.push(obj);
    if (!luu) viTriSao[ten] = idx;
  }

  // 14 Chính tinh
  const tvIdx = timViTriTuVi(amLich.ngay, cuc.so);
  addChinh("Tử Vi", tvIdx);
  addChinh("Thiên Cơ",   (tvIdx - 1 + 12) % 12);
  addChinh("Thái Dương", (tvIdx - 3 + 12) % 12);
  addChinh("Vũ Khúc",    (tvIdx - 4 + 12) % 12);
  addChinh("Thiên Đồng", (tvIdx - 5 + 12) % 12);
  addChinh("Liêm Trinh", (tvIdx - 8 + 12) % 12);

  const tpIdx = (4 - tvIdx + 12) % 12;
  addChinh("Thiên Phủ",   tpIdx);
  addChinh("Thái Âm",     (tpIdx + 1) % 12);
  addChinh("Tham Lang",   (tpIdx + 2) % 12);
  addChinh("Cự Môn",      (tpIdx + 3) % 12);
  addChinh("Thiên Tướng", (tpIdx + 4) % 12);
  addChinh("Thiên Lương", (tpIdx + 5) % 12);
  addChinh("Thất Sát",    (tpIdx + 6) % 12);
  addChinh("Phá Quân",    (tpIdx + 10) % 12);

  // Lộc Tồn, Kình Đà, Vòng Bác Sĩ
  const ltIdx = LOC_TON_CAN[canChiNam.canIdx];
  addPhu("Lộc Tồn", ltIdx, "tho", "cat", true);
  addPhu("Kình Dương", (ltIdx + 1) % 12, "kim", "sat", true);
  addPhu("Đà La", (ltIdx - 1 + 12) % 12, "kim", "sat", true);
  addPhu("Quốc Ấn", (ltIdx + 8) % 12, "tho", "cat");
  addPhu("Đường Phù", (ltIdx - 7 + 12) % 12, "moc", "cat");

  VONG_BAC_SI.forEach((s, i) => {
    const idx = diThuan ? (ltIdx + i) % 12 : (ltIdx - i + 12) % 12;
    addPhu(s.ten, idx, s.hanh, s.loai);
  });

  // Lục Cát & Lục Sát
  const taPhuIdx  = (4 + amLich.thang - 1) % 12;
  const huuBatIdx = (10 - (amLich.thang - 1) + 12) % 12;
  const xuongIdx  = (10 - gioIdx + 12) % 12;
  const khucIdx   = (4 + gioIdx) % 12;

  addPhu("Tả Phù", taPhuIdx, "tho", "cat", true);
  addPhu("Hữu Bật", huuBatIdx, "thuy", "cat", true);
  addPhu("Văn Xương", xuongIdx, "kim", "cat", true);
  addPhu("Văn Khúc", khucIdx, "thuy", "cat", true);
  addPhu("Thiên Khôi", THIEN_KHOI_CAN[canChiNam.canIdx], "hoa", "cat", true);
  addPhu("Thiên Việt", THIEN_VIET_CAN[canChiNam.canIdx], "hoa", "cat", true);

  addPhu("Địa Kiếp", (11 + gioIdx) % 12, "hoa", "sat", true);
  addPhu("Địa Không", (11 - gioIdx + 12) % 12, "hoa", "sat", true);

  const hoaStartMap  = { 0: 2, 1: 3, 2: 1, 3: 9 };
  const linhStartMap = { 0: 10, 1: 10, 2: 3, 3: 10 };
  addPhu("Hỏa Tinh", (hoaStartMap[nhomTV] + gioIdx) % 12, "hoa", "sat", true);
  addPhu("Linh Tinh", (linhStartMap[nhomTV] + gioIdx) % 12, "hoa", "sat", true);

  // Tứ Hóa
  const tuHoa = TU_HOA_CAN[canChiNam.canIdx];
  const dsHoa = [
    { ten: "Hóa Lộc",   hanh: "moc",  loai: "cat" },
    { ten: "Hóa Quyền", hanh: "moc",  loai: "cat" },
    { ten: "Hóa Khoa",  hanh: "moc",  loai: "cat" },
    { ten: "Hóa Kỵ",    hanh: "thuy", loai: "sat" }
  ];
  tuHoa.forEach((saoTen, i) => {
    if (viTriSao[saoTen] !== undefined) {
      addPhu(dsHoa[i].ten, viTriSao[saoTen], dsHoa[i].hanh, dsHoa[i].loai, true);
    }
  });

  // Vòng Thái Tuế & Tràng Sinh
  VONG_THAI_TUE.forEach((s, i) => addPhu(s.ten, (canChiNam.chiIdx + i) % 12, s.hanh, s.loai, !!s.bold));
  for (let i = 0; i < 12; i++) {
    const idx = diThuan ? (cuc.tsIdx + i) % 12 : (cuc.tsIdx - i + 12) % 12;
    cung12[idx].trangSinh = VONG_TRANG_SINH[i];
  }

  // Các phụ tinh khác
  const chiN = canChiNam.chiIdx;
  const canN = canChiNam.canIdx;
  const maMap  = { 0: 2, 1: 11, 2: 8, 3: 5 };
  const daoMap = { 0: 9, 1: 6,  2: 3, 3: 0 };
  const ksMap  = { 0: 5, 1: 2,  2: 11, 3: 8 };
  const hcMap  = { 0: 4, 1: 1,  2: 10, 3: 7 };
  addPhu("Thiên Mã", maMap[nhomTV], "hoa", "cat", true);
  addPhu("Đào Hoa", daoMap[nhomTV], "moc", "cat");
  addPhu("Kiếp Sát", ksMap[nhomTV], "hoa", "sat");
  addPhu("Hoa Cái", hcMap[nhomTV], "kim", "cat");

  const hlIdx = (3 - chiN + 12) % 12;
  addPhu("Hồng Loan", hlIdx, "thuy", "cat");
  addPhu("Thiên Hỷ", (hlIdx + 6) % 12, "thuy", "cat");

  let coIdx = 2, quaIdx = 10;
  if ([2,3,4].includes(chiN)) { coIdx = 5; quaIdx = 1; }
  else if ([5,6,7].includes(chiN)) { coIdx = 8; quaIdx = 4; }
  else if ([8,9,10].includes(chiN)) { coIdx = 11; quaIdx = 7; }
  addPhu("Cô Thần", coIdx, "tho", "sat");
  addPhu("Quả Tú", quaIdx, "tho", "sat");

  addPhu("Long Trì", (4 + chiN) % 12, "thuy", "cat");
  const pcIdx = (10 - chiN + 12) % 12;
  addPhu("Phượng Các", pcIdx, "tho", "cat");
  addPhu("Giải Thần", pcIdx, "moc", "cat");
  addPhu("Thiên Khốc", (6 - chiN + 12) % 12, "thuy", "sat");
  addPhu("Thiên Hư", (6 + chiN) % 12, "thuy", "sat");
  addPhu("Thiên Không", (chiN + 1) % 12, "hoa", "sat");

  addPhu("Thiên Hình", (9 + amLich.thang - 1) % 12, "hoa", "sat");
  addPhu("Thiên Riêu", (1 + amLich.thang - 1) % 12, "thuy", "sat");
  addPhu("Thiên Y", (1 + amLich.thang - 1) % 12, "thuy", "cat");
  addPhu("Thiên Giải", (8 + amLich.thang - 1) % 12, "hoa", "cat");
  addPhu("Địa Giải", (7 + amLich.thang - 1) % 12, "tho", "cat");

  addPhu("Tam Thai", (taPhuIdx + amLich.ngay - 1) % 12, "tho", "cat");
  addPhu("Bát Tọa", (huuBatIdx - (amLich.ngay - 1) + 36) % 12, "moc", "cat");
  addPhu("Ân Quang", (xuongIdx + amLich.ngay - 2 + 36) % 12, "moc", "cat");
  addPhu("Thiên Quý", (khucIdx - (amLich.ngay - 2) + 36) % 12, "tho", "cat");
  addPhu("Thai Phụ", (6 + gioIdx) % 12, "kim", "cat");
  addPhu("Phong Cáo", (2 + gioIdx) % 12, "tho", "cat");

  addPhu("Thiên Quan", THIEN_QUAN_CAN[canN], "hoa", "cat");
  addPhu("Thiên Phúc", THIEN_PHUC_CAN[canN], "tho", "cat");
  addPhu("Lưu Hà", LUU_HA_CAN[canN], "thuy", "sat");
  addPhu("Thiên Trù", THIEN_TRU_CAN[canN], "tho", "cat");
  addPhu("Thiên Tài", (menhIdx + chiN) % 12, "tho", "cat");
  addPhu("Thiên Thọ", (thanIdx + chiN) % 12, "tho", "cat");
  addPhu("Thiên La", 4, "kim", "sat");
  addPhu("Địa Võng", 10, "kim", "sat");
  addPhu("Thiên Thương", (menhIdx + 5) % 12, "tho", "sat");
  addPhu("Thiên Sứ", (menhIdx + 7) % 12, "thuy", "sat");
  addPhu("Đẩu Quân", (chiN - (amLich.thang - 1) + gioIdx + 24) % 12, "hoa", "sat");

  // Sao Lưu năm xem hạn
  const cX = canChiXem.chiIdx;
  const ltX = LOC_TON_CAN[canChiXem.canIdx];
  addPhu("L.Thái Tuế", cX, "hoa", "sat", false, true);
  addPhu("L.Tang Môn", (cX + 2) % 12, "moc", "sat", false, true);
  addPhu("L.Bạch Hổ",  (cX + 8) % 12, "kim", "sat", false, true);
  addPhu("L.Lộc Tồn",  ltX, "tho", "cat", false, true);
  addPhu("L.Kình Dương", (ltX + 1) % 12, "kim", "sat", false, true);
  addPhu("L.Đà La",      (ltX - 1 + 12) % 12, "kim", "sat", false, true);
  addPhu("L.Thiên Mã",   maMap[cX % 4], "hoa", "cat", false, true);
  addPhu("L.Thiên Khốc", (6 - cX + 12) % 12, "thuy", "sat", false, true);
  addPhu("L.Thiên Hư",   (6 + cX) % 12, "thuy", "sat", false, true);

  // Tuần & Triệt
  const trietPairs = [[8,9],[6,7],[4,5],[2,3],[0,1]];
  const tP = trietPairs[canN % 5];
  cung12[tP[0]].tuanTriet.push("TRIỆT");
  cung12[tP[1]].tuanTriet.push("TRIỆT");

  const tuanStart = (chiN - canN + 12) % 12;
  cung12[(tuanStart - 2 + 12) % 12].tuanTriet.push("TUẦN");
  cung12[(tuanStart - 1 + 12) % 12].tuanTriet.push("TUẦN");

  const sh = soSanhNguHanh(canChiNam.hanhMenh, cuc.hanh);

  return {
    duongStr, amLich, canChiNam, canChiXem, namXem, tuoiMu,
    gioChiTen, gioiTinh, amDuongText, lyAmDuong, cuc,
    sinhKhac: sh.text,
    chuMenh: CHU_MENH_CHI[menhIdx],
    chuThan: CHU_THAN_CHI[chiN],
    menhIdx, thanIdx, viTriSao,
    cung12
  };
}
