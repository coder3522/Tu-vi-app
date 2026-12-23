# Huyền Học Việt — Ứng Dụng Tử Vi · Hợp Lá Số · Mai Hoa · Bát Trạch

Phiên bản hoàn chỉnh, kiến trúc module hóa (tách riêng giao diện, thuật toán và kho dữ liệu luận giải), hỗ trợ cài như ứng dụng (PWA) trên điện thoại.

## Cấu trúc thư mục
- `index.html`: Khung web chính 4 Tab + Popup luận giải cung
- `manifest.json` & `sw.js`: Cấu hình cài đặt PWA lên màn hình chính điện thoại
- `css/style.css`: Giao diện cổ phong (Sáng/Tối), lưới 4x4, Popup trượt, Bảng so sánh
- `js/core/amlich.js`: Lõi Âm lịch Việt Nam (GMT+7), Can Chi, 60 Hoa Giáp Nạp Âm
- `js/data/sao-data.js`: Dữ liệu 14 Chính tinh, Miếu/Hãm, Vòng Thái Tuế, Bác Sĩ, Tứ Hóa
- `js/data/luan-cung.js`: Kho từ điển luận giải 12 cung, 14 Chính tinh (Sáng/Tối), Phụ tinh, Tuần/Triệt
- `js/data/luan-hop.js`: Quy tắc & lời giải Cát/Hung/Lợi/Hại khi so sánh 2 người
- `js/tuvi/engine.js`: Thuật toán an sao Tử Vi (~95 sao + Sao Lưu)
- `js/tuvi/render.js`: Vẽ lưới 12 cung, chiếu Tam Hợp/Xung Chiếu/Nhị Hợp, Popup luận giải, Lưu hồ sơ, Xuất PNG
- `js/tuvi/so-sanh.js`: Bộ máy so sánh 2 lá số 3 tầng (Cưới hỏi & Giao lưu/Làm ăn)
- `js/maihoa/maihoa.js`: Mai Hoa Dịch Số 64 quẻ (Chủ - Hổ - Biến, Thể - Dụng)
- `js/battrach/battrach.js`: Phong Thủy Bát Trạch & La bàn SVG 8 hướng

## Cách đưa lên GitHub Pages nhanh bằng Codespaces
1. Tải file `huyen-hoc-viet-final.zip` lên Repository GitHub.
2. Mở **Code -> Codespaces -> Create codespace on main**.
3. Trong Terminal chạy:
   `unzip -o huyen-hoc-viet-final.zip && rm huyen-hoc-viet-final.zip && git add . && git commit -m "Deploy final app" && git push`
4. Vào **Settings -> Pages** chọn nhánh `main` để mở web.
