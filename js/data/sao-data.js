// Dữ liệu bảng tra an sao Tử Vi
const TEN_12_CUNG = [
  "MỆNH", "PHỤ MẪU", "PHÚC ĐỨC", "ĐIỀN TRẠCH",
  "QUAN LỘC", "NÔ BỘC", "THIÊN DI", "TẬT ÁCH",
  "TÀI BẠCH", "TỬ TỨC", "PHU THÊ", "HUYNH ĐỆ"
];

const CHINH_TINH_DATA = {
  "Tử Vi":      { hanh: "tho",  tt: ["B","Đ","M","B","V","M","M","Đ","M","B","V","B"] },
  "Thiên Cơ":   { hanh: "moc",  tt: ["Đ","H","V","M","M","B","Đ","H","V","M","M","B"] },
  "Thái Dương": { hanh: "hoa",  tt: ["H","H","V","M","V","V","M","Đ","B","H","H","H"] },
  "Vũ Khúc":    { hanh: "kim",  tt: ["V","M","V","Đ","M","B","V","M","V","Đ","M","B"] },
  "Thiên Đồng": { hanh: "thuy", tt: ["V","H","M","Đ","H","Đ","H","H","M","H","H","Đ"] },
  "Liêm Trinh": { hanh: "hoa",  tt: ["V","Đ","V","H","M","H","V","Đ","V","H","M","H"] },
  "Thiên Phủ":  { hanh: "tho",  tt: ["M","B","M","B","V","Đ","M","Đ","M","B","V","Đ"] },
  "Thái Âm":    { hanh: "thuy", tt: ["M","M","H","H","H","H","H","Đ","V","M","M","M"] },
  "Tham Lang":  { hanh: "thuy", tt: ["V","M","B","H","M","H","V","M","B","H","M","H"] },
  "Cự Môn":     { hanh: "thuy", tt: ["V","H","M","M","H","H","V","H","M","M","H","V"] },
  "Thiên Tướng":{ hanh: "thuy", tt: ["V","Đ","M","H","V","Đ","V","Đ","M","H","V","Đ"] },
  "Thiên Lương":{ hanh: "moc",  tt: ["V","Đ","V","V","M","H","M","Đ","V","H","M","H"] },
  "Thất Sát":   { hanh: "kim",  tt: ["M","Đ","M","H","H","V","M","Đ","M","H","H","V"] },
  "Phá Quân":   { hanh: "thuy", tt: ["M","V","H","H","Đ","H","M","V","H","H","Đ","H"] }
};

const VONG_THAI_TUE = [
  { ten: "Thái Tuế",    hanh: "hoa",  loai: "sat", bold: true },
  { ten: "Thiếu Dương", hanh: "hoa",  loai: "cat" },
  { ten: "Tang Môn",    hanh: "moc",  loai: "sat" },
  { ten: "Thiếu Âm",    hanh: "thuy", loai: "cat" },
  { ten: "Quan Phù",    hanh: "hoa",  loai: "sat" },
  { ten: "Tử Phù",      hanh: "hoa",  loai: "sat" },
  { ten: "Tuế Phá",     hanh: "hoa",  loai: "sat" },
  { ten: "Long Đức",    hanh: "thuy", loai: "cat" },
  { ten: "Bạch Hổ",     hanh: "kim",  loai: "sat" },
  { ten: "Phúc Đức",    hanh: "tho",  loai: "cat" },
  { ten: "Điếu Khách",  hanh: "hoa",  loai: "sat" },
  { ten: "Trực Phù",    hanh: "kim",  loai: "sat" }
];

const VONG_BAC_SI = [
  { ten: "Bác Sĩ",     hanh: "thuy", loai: "cat" },
  { ten: "Lực Sĩ",     hanh: "hoa",  loai: "cat" },
  { ten: "Thanh Long", hanh: "thuy", loai: "cat" },
  { ten: "Tiểu Hao",   hanh: "hoa",  loai: "sat" },
  { ten: "Tướng Quân", hanh: "moc",  loai: "cat" },
  { ten: "Tấu Thư",    hanh: "kim",  loai: "cat" },
  { ten: "Phi Liêm",   hanh: "hoa",  loai: "sat" },
  { ten: "Hỷ Thần",    hanh: "hoa",  loai: "cat" },
  { ten: "Bệnh Phù",   hanh: "tho",  loai: "sat" },
  { ten: "Đại Hao",    hanh: "hoa",  loai: "sat" },
  { ten: "Phục Binh",  hanh: "hoa",  loai: "sat" },
  { ten: "Quan Phủ",   hanh: "hoa",  loai: "sat" }
];

const VONG_TRANG_SINH = [
  "Tràng Sinh", "Mộc Dục", "Quan Đới", "Lâm Quan",
  "Đế Vượng", "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"
];

const LOC_TON_CAN    = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
const THIEN_KHOI_CAN = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
const THIEN_VIET_CAN = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
const THIEN_QUAN_CAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
const THIEN_PHUC_CAN = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];
const LUU_HA_CAN     = [9, 10, 7, 8, 5, 6, 8, 3, 11, 2];
const THIEN_TRU_CAN  = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10];

const TU_HOA_CAN = [
  ["Liêm Trinh", "Phá Quân",   "Vũ Khúc",    "Thái Dương"],
  ["Thiên Cơ",   "Thiên Lương","Tử Vi",      "Thái Âm"],
  ["Thiên Đồng", "Thiên Cơ",   "Văn Xương",  "Liêm Trinh"],
  ["Thái Âm",    "Thiên Đồng", "Thiên Cơ",   "Cự Môn"],
  ["Tham Lang",  "Thái Âm",    "Hữu Bật",    "Thiên Cơ"],
  ["Vũ Khúc",    "Tham Lang",  "Thiên Lương","Văn Khúc"],
  ["Thái Dương", "Vũ Khúc",    "Thái Âm",    "Thiên Đồng"],
  ["Cự Môn",     "Thái Dương", "Văn Khúc",   "Văn Xương"],
  ["Thiên Lương","Tử Vi",      "Tả Phù",     "Vũ Khúc"],
  ["Phá Quân",   "Cự Môn",     "Thái Âm",    "Tham Lang"]
];

const CHU_MENH_CHI = ["Tham Lang","Cự Môn","Lộc Tồn","Văn Khúc","Liêm Trinh","Vũ Khúc","Phá Quân","Vũ Khúc","Liêm Trinh","Văn Khúc","Lộc Tồn","Cự Môn"];
const CHU_THAN_CHI = ["Linh Tinh","Thiên Tướng","Thiên Lương","Thiên Đồng","Văn Xương","Thiên Cơ","Hỏa Tinh","Thiên Tướng","Thiên Lương","Thiên Đồng","Văn Xương","Thiên Cơ"];
