// Lõi chuyển đổi Dương lịch -> Âm lịch Việt Nam (GMT+7) & Can Chi - Nạp Âm
const PI = Math.PI;
function INT(d) { return Math.floor(d); }

function jdFromDate(dd, mm, yy) {
  let a = INT((14 - mm) / 12);
  let y = yy + 4800 - a;
  let m = mm + 12 * a - 3;
  let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
  if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
  return jd;
}

function getNewMoonDay(k, timeZone) {
  let T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  let M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  let Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  let F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 -= 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 -= 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 += 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  let deltat = (T < -11) ? (0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3) : (-0.000278 + 0.000265 * T + 0.000262 * T2);
  return INT(Jd1 + C1 - deltat + 0.5 + timeZone / 24);
}

function getSunLongitude(jdn, timeZone) {
  let T = (jdn - 2451545.5 - timeZone / 24) / 36525, T2 = T * T, dr = PI / 180;
  let M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  let L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L -= PI * 2 * INT(L / (PI * 2));
  return INT(L / PI * 6);
}

function getLunarMonth11(yy, timeZone) {
  let off = jdFromDate(31, 12, yy) - 2415021;
  let k = INT(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  if (getSunLongitude(nm, timeZone) >= 9) nm = getNewMoonDay(k - 1, timeZone);
  return nm;
}

function getLeapMonthOffset(a11, timeZone) {
  let k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0, i = 1, arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc; i++;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

function doiDuongSangAm(dd, mm, yy, timeZone = 7) {
  let dayNumber = jdFromDate(dd, mm, yy);
  let k = INT((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZone);
  if (monthStart > dayNumber) monthStart = getNewMoonDay(k, timeZone);
  let a11 = getLunarMonth11(yy, timeZone);
  let b11 = a11, lunarYear;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, timeZone);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, timeZone);
  }
  let lunarDay = dayNumber - monthStart + 1;
  let diff = INT((monthStart - a11) / 29);
  let lunarLeap = 0, lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    let leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) lunarLeap = 1;
    }
  }
  if (lunarMonth > 12) lunarMonth -= 12;
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
  return { ngay: lunarDay, thang: lunarMonth, nam: lunarYear, nhuan: lunarLeap === 1, jd: dayNumber };
}

const THIEN_CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const DIA_CHI   = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

const NAP_AM_60 = [
  { ten: "Hải Trung Kim", hanh: "Kim" }, { ten: "Lư Trung Hỏa", hanh: "Hỏa" },
  { ten: "Đại Lâm Mộc", hanh: "Mộc" }, { ten: "Lộ Bàng Thổ", hanh: "Thổ" },
  { ten: "Kiếm Phong Kim", hanh: "Kim" }, { ten: "Sơn Đầu Hỏa", hanh: "Hỏa" },
  { ten: "Giản Hạ Thủy", hanh: "Thủy" }, { ten: "Thành Đầu Thổ", hanh: "Thổ" },
  { ten: "Bạch Lạp Kim", hanh: "Kim" }, { ten: "Dương Liễu Mộc", hanh: "Mộc" },
  { ten: "Tuyền Trung Thủy", hanh: "Thủy" }, { ten: "Ốc Thượng Thổ", hanh: "Thổ" },
  { ten: "Tích Lịch Hỏa", hanh: "Hỏa" }, { ten: "Tùng Bách Mộc", hanh: "Mộc" },
  { ten: "Trường Lưu Thủy", hanh: "Thủy" }, { ten: "Sa Trung Kim", hanh: "Kim" },
  { ten: "Sơn Hạ Hỏa", hanh: "Hỏa" }, { ten: "Bình Địa Mộc", hanh: "Mộc" },
  { ten: "Bích Thượng Thổ", hanh: "Thổ" }, { ten: "Kim Bạch Kim", hanh: "Kim" },
  { ten: "Phú Đăng Hỏa", hanh: "Hỏa" }, { ten: "Thiên Hà Thủy", hanh: "Thủy" },
  { ten: "Đại Trạch Thổ", hanh: "Thổ" }, { ten: "Thoa Xuyến Kim", hanh: "Kim" },
  { ten: "Tang Đố Mộc", hanh: "Mộc" }, { ten: "Đại Khê Thủy", hanh: "Thủy" },
  { ten: "Sa Trung Thổ", hanh: "Thổ" }, { ten: "Thiên Thượng Hỏa", hanh: "Hỏa" },
  { ten: "Thạch Lựu Mộc", hanh: "Mộc" }, { ten: "Đại Hải Thủy", hanh: "Thủy" }
];

function layCanChiNam(namAm) {
  const canIdx = (namAm + 6) % 10;
  const chiIdx = (namAm + 8) % 12;
  let hg = 0;
  for (let i = 0; i < 60; i++) {
    if (i % 10 === canIdx && i % 12 === chiIdx) { hg = i; break; }
  }
  const na = NAP_AM_60[Math.floor(hg / 2)];
  return {
    canIdx, chiIdx,
    ten: `${THIEN_CAN[canIdx]} ${DIA_CHI[chiIdx]}`,
    napAm: na.ten,
    hanhMenh: na.hanh,
    laNamDuong: canIdx % 2 === 0
  };
}

function soSanhNguHanh(h1, h2) {
  const sinh = { "Kim": "Thủy", "Thủy": "Mộc", "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim" };
  const khac = { "Kim": "Mộc", "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim" };
  if (h1 === h2) return { loai: "tyhoa", text: "Tỷ hòa (Bình hòa)" };
  if (sinh[h2] === h1) return { loai: "duocsinh", text: `${h2} sinh ${h1} (Rất tốt)` };
  if (sinh[h1] === h2) return { loai: "sinhnhap", text: `${h1} sinh ${h2} (Tương sinh)` };
  if (khac[h1] === h2) return { loai: "khac", text: `${h1} khắc ${h2} (Chế ngự)` };
  if (khac[h2] === h1) return { loai: "bikhac", text: `${h2} khắc ${h1} (Bị khắc)` };
  return { loai: "binh", text: "Bình hòa" };
}
