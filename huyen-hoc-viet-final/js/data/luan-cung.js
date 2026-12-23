// KHO DỮ LIỆU LUẬN GIẢI TỪNG CUNG & SAO (Dễ dàng mở rộng/chỉnh sửa mà không đụng thuật toán)

const LUAN_12_CUNG = {
  "MỆNH": "Chủ về tính cách cốt lõi, tư chất bẩm sinh, ngoại hình, khả năng tự chủ và định hướng cuộc đời.",
  "PHỤ MẪU": "Chủ về duyên phận với cha mẹ, nền tảng giáo dục gia đình, và mối quan hệ với cấp trên/người lớn tuổi.",
  "PHÚC ĐỨC": "Chủ về đời sống tinh thần, tâm lý, phước báu dòng họ và hậu vận an nhàn hay vất vả.",
  "ĐIỀN TRẠCH": "Chủ về nhà cửa, bất động sản, môi trường sống, nơi làm việc và khả năng tích lũy tài sản cố định.",
  "QUAN LỘC": "Chủ về con đường sự nghiệp, công danh, phong cách làm việc và vị thế xã hội.",
  "NÔ BỘC": "Chủ về bạn bè, đồng nghiệp, đối tác, nhân sự cấp dưới và sự hỗ trợ từ các mối quan hệ xã hội.",
  "THIÊN DI": "Chủ về khả năng giao tiếp bên ngoài, đi xa lập nghiệp, xuất hành và ấn tượng với người lạ.",
  "TẬT ÁCH": "Chủ về sức khỏe thể chất, các bệnh lý tiềm ẩn cần phòng ngừa và cách ứng phó khi gặp biến cố.",
  "TÀI BẠCH": "Chủ về khả năng kiếm tiền, quản lý tài chính, nguồn thu nhập chính/phụ và quan điểm về tiền bạc.",
  "TỬ TỨC": "Chủ về đường con cái, mối quan hệ với hậu bối, học trò và sức sống sáng tạo.",
  "PHU THÊ": "Chủ về tình duyên, hôn nhân, mẫu hình người bạn đời và cách hai vợ chồng chung sống.",
  "HUYNH ĐỆ": "Chủ về anh chị em ruột thịt, bạn bè thân thiết ngang hàng và sự tương trợ trong gia đình."
};

const LUAN_CHINH_TINH = {
  "Tử Vi": {
    sang: "Đế tinh đắc thế: Khí chất lãnh đạo, đĩnh đạc, có uy tín, dễ nắm vai trò chủ chốt và được người khác nể trọng.",
    toi:  "Đế tinh bình/hãm: Tự tôn cao nhưng dễ cô độc hoặc thiếu trợ lực; cần rèn tính lắng nghe và tìm cộng sự tốt."
  },
  "Thiên Cơ": {
    sang: "Thiện tinh đắc thế: Thông minh, mưu lược, linh hoạt, học nhanh hiểu sâu, rất hợp lập kế hoạch và chuyên môn kỹ thuật.",
    toi:  "Thiên Cơ hãm: Dễ suy nghĩ nhiều, hay thay đổi quyết định hoặc lo xa; nên giữ sự kiên định với mục tiêu lớn."
  },
  "Thái Dương": {
    sang: "Nhật chiếu rực rỡ: Quang minh chính đại, nhiệt huyết, hào phóng, có sức lan tỏa mạnh và danh tiếng tốt.",
    toi:  "Nhật lạc hãm: Hay vất vả vì người khác, dễ lao tâm khổ tứ hoặc công danh đến muộn; cần giữ sức khỏe mắt và tim mạch."
  },
  "Vũ Khúc": {
    sang: "Tài tinh vượng địa: Quyết đoán, thực tế, kỷ luật cao, có năng lực quản lý tiền bạc và xây dựng sự nghiệp vững chắc.",
    toi:  "Vũ Khúc bình/hãm: Tính cách đôi khi cứng nhắc, khô khan trong giao tiếp; nên mềm mỏng hơn để giữ hòa khí."
  },
  "Thiên Đồng": {
    sang: "Phúc tinh đắc thế: Hiền hòa, nhân hậu, lạc quan, biết hưởng thụ cuộc sống và thường gặp may mắn hóa giải khó khăn.",
    toi:  "Thiên Đồng hãm: Dễ thiếu kiên nhẫn, thích an nhàn hoặc thay đổi môi trường nhiều lần; cần kỷ luật bản thân."
  },
  "Liêm Trinh": {
    sang: "Tù tinh đắc địa: Sắc sảo, có nguyên tắc, năng lực điều hành và xử lý tình huống phức tạp rất tốt, có duyên với công quyền/thương mại.",
    toi:  "Liêm Trinh hãm: Dễ nóng nảy, cố chấp hoặc vướng rắc rối thị phi/pháp lý nhỏ; cần kiểm soát cảm xúc và minh bạch giấy tờ."
  },
  "Thiên Phủ": {
    sang: "Tài khố vượng địa: Bao dung, điềm đạm, giỏi giữ gìn và tích lũy tài sản, có tư duy quản trị ổn định lâu dài.",
    toi:  "Thiên Phủ bình địa: Thận trọng quá mức, đôi khi bảo thủ ngại đổi mới; nên kết hợp thêm tính đột phá."
  },
  "Thái Âm": {
    sang: "Nguyệt sáng rạng ngời: Tinh tế, ôn hòa, giàu cảm xúc và thẩm mỹ, rất có duyên với tài sản tích lũy và bất động sản.",
    toi:  "Thái Âm hãm: Dễ nhạy cảm, suy tư nội tâm hoặc lo lắng chuyện gia đình; cần cân bằng cảm xúc."
  },
  "Tham Lang": {
    sang: "Đào hoa tài nghệ: Đa tài, khéo giao tiếp, nhạy bén cơ hội, có sức hút cá nhân và khả năng mở rộng quan hệ tốt.",
    toi:  "Tham Lang hãm: Dễ phân tán năng lượng vào nhiều sở thích cùng lúc; nên tập trung sâu vào 1-2 mũi nhọn."
  },
  "Cự Môn": {
    sang: "Ám tinh hóa quyền: Ăn nói sắc bén, tư duy phản biện tốt, giỏi phân tích, nghiên cứu, tư vấn hoặc giảng dạy.",
    toi:  "Cự Môn hãm: Dễ vướng hiểu lầm lời ăn tiếng nói, thị phi hoặc đa nghi; nên nói năng chừng mực và rõ ràng."
  },
  "Thiên Tướng": {
    sang: "Ấn tinh đắc thế: Chính trực, trọng chữ tín, khéo hòa giải, là cánh tay đắc lực đáng tin cậy trong tập thể.",
    toi:  "Thiên Tướng hãm: Dễ bị chi phối bởi hoàn cảnh xung quanh hoặc nể nang người khác mà chịu thiệt."
  },
  "Thiên Lương": {
    sang: "Ấm tinh giải ách: Nhân từ, chín chắn, thích giúp đỡ người khác, có duyên với y dược, giáo dục, giám sát và khả năng hóa giải tai ương.",
    toi:  "Thiên Lương hãm: Hay lo nghĩ, đôi khi hơi nguyên tắc hoặc khó tính với bản thân và người thân."
  },
  "Thất Sát": {
    sang: "Tướng tinh đắc địa: Bản lĩnh, dũng cảm, dám nghĩ dám làm, có khả năng đột phá trong nghịch cảnh và tạo dựng sự nghiệp riêng.",
    toi:  "Thất Sát hãm: Dễ nóng vội, chịu áp lực lớn hoặc đường đời nhiều thăng trầm; cần rèn sự điềm tĩnh."
  },
  "Phá Quân": {
    sang: "Hao tinh đắc thế: Tiên phong đổi mới, sáng tạo mạnh mẽ, không ngại phá bỏ lối mòn cũ để xây cái mới tốt hơn.",
    toi:  "Phá Quân hãm: Dễ hao tán tiền bạc hoặc thay đổi đột ngột; nên có kế hoạch dự phòng trước khi quyết định lớn."
  }
};

const LUAN_PHU_TINH = {
  "Lộc Tồn":   "Chủ về tài lộc bền vững, có của ăn của để, khả năng giải ách và tích lũy tốt.",
  "Hóa Lộc":   "Mang lại cơ hội tài chính, sự thuận lợi, duyên buôn bán và tinh thần thoải mái.",
  "Hóa Quyền": "Tăng uy tín, quyền chủ động, ý chí phấn đấu và khả năng kiểm soát công việc.",
  "Hóa Khoa":  "Chủ về học vấn, danh tiếng tốt, tư duy sáng suốt và quý nhân phù trợ khi khó khăn.",
  "Hóa Kỵ":    "Cảnh báo dễ có vướng mắc, hiểu lầm, áp lực tâm lý hoặc phải bỏ nhiều công sức mới đạt kết quả.",
  "Tả Phù":    "Có bạn bè, cộng sự hoặc quý nhân đồng hành trợ giúp rất đắc lực.",
  "Hữu Bật":   "Được người xung quanh ủng hộ, dễ nhận sự hỗ trợ âm thầm đúng lúc.",
  "Văn Xương": "Tăng cường trí tuệ, khả năng viết lách, thi cử, bằng cấp và tư duy logic.",
  "Văn Khúc":  "Tăng sự khéo léo, tài hoa, ăn nói lưu loát và nhạy cảm nghệ thuật.",
  "Thiên Khôi":"Quý nhân hiển lộ giúp đỡ, dễ gặp cơ hội tốt từ cấp trên hoặc người có vị thế.",
  "Thiên Việt":"Quý nhân âm thầm nâng đỡ, gặp dữ hóa lành trong những thời điểm quan trọng.",
  "Thiên Mã":  "Chủ về sự năng động, dịch chuyển, đi lại nhiều hoặc phát triển tốt khi thay đổi môi trường.",
  "Đào Hoa":   "Tăng sức hút cá nhân, duyên dáng, dễ được yêu mến nhưng cần giữ ranh giới trong tình cảm.",
  "Hồng Loan": "Chủ về hỷ sự, duyên lành, thẩm mỹ tinh tế và sự thu hút tự nhiên.",
  "Kình Dương":"Tăng tính quyết liệt, dám xông pha nhưng dễ nóng nảy, va chạm hoặc thương tích nhỏ.",
  "Đà La":     "Dễ gây trì trệ, kéo dài sự việc hoặc lo âu âm ỉ; cần kiên trì tháo gỡ từng bước.",
  "Địa Không": "Tư duy khác biệt, sáng tạo táo bạo nhưng dễ biến động bất ngờ về tiền bạc/kế hoạch.",
  "Địa Kiếp":  "Dễ gặp thử thách đột ngột hoặc hao tổn nếu mạo hiểm quá đà; nên quản trị rủi ro kỹ.",
  "Hỏa Tinh":  "Nhanh nhạy, bùng nổ mạnh mẽ nhưng dễ nóng tính, hấp tấp.",
  "Linh Tinh": "Sâu sắc, bền bỉ nhưng đôi khi hay để bụng hoặc suy nghĩ căng thẳng.",
  "Thái Tuế":  "Trọng lý lẽ, chính trực, có chính kiến mạnh mẽ; nếu gặp sát tinh dễ vướng tranh luận.",
  "Thiên Hình":"Nguyên tắc, kỷ luật cao, hợp ngành luật/kỹ thuật nhưng cần tránh quá khắt khe.",
  "Cô Thần":   "Có xu hướng sống nội tâm, độc lập, đôi khi thấy khó chia sẻ trọn vẹn với người xung quanh.",
  "Quả Tú":    "Thích không gian riêng tư, tự lập cao; trong tình cảm cần chủ động cởi mở hơn."
};
