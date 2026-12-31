/* Tạo tự động từ Bao_gia_dich_vu.xlsx bằng tao-bao-gia.py. Không sửa tay. */
const QUOTE = {
 "lead": "Bảo mật, kiểm thử tấn công (hacker mũ trắng), vận hành và phát triển sản phẩm số cho doanh nghiệp, trọn vẹn từ ý tưởng đến khi chạy ổn định.",
 "packs": [
  {
   "q": "Dự án tự làm bằng AI nhưng không chạy được",
   "name": "Cho dự án chạy được",
   "desc": "Khởi động được, đi hết các luồng chính.",
   "p": [
    "3.000.000 đ",
    "8.000.000 đ",
    "18.000.000 đ"
   ]
  },
  {
   "q": "Chạy chậm, sập khi đông người, khó mở rộng",
   "name": "Sẵn sàng mở rộng",
   "desc": "Kiểm tra chịu tải, xử lý điểm nghẽn, bổ sung cache.",
   "p": [
    "8.000.000 đ",
    "20.000.000 đ",
    "45.000.000 đ"
   ]
  },
  {
   "q": "Mới có giao diện, chưa có backend và luồng xử lý",
   "name": "Hoàn thiện backend trọn gói",
   "desc": "Dữ liệu, API, luồng xử lý, kết nối giao diện.",
   "p": [
    "12.000.000 đ",
    "30.000.000 đ",
    "70.000.000 đ"
   ]
  }
 ],
 "levels": [
  "Tối đa 3 mô-đun, 1–2 vai trò, không tích hợp ngoài.",
  "4–8 mô-đun, 3–4 vai trò, 1–2 tích hợp.",
  "Trên 8 mô-đun, hoặc có thanh toán, thời gian thực, nhiều chi nhánh."
 ],
 "check": "Chưa rõ tình trạng? Gửi mã nguồn để khám tổng quan 500.000 đ, nhận báo cáo và báo giá trước khi làm. Hoàn lại phí khám khi triển khai trong 30 ngày.",
 "terms": [
  [
   "Đơn giá",
   "Tính bằng Việt Nam đồng, chưa bao gồm thuế GTGT (nếu có). Giá ghi “Từ” được chốt theo độ phức tạp sau khi khám, trước khi làm."
  ],
  [
   "Thanh toán",
   "Hạng mục kiểm tra, tư vấn: khi bắt đầu. Gói tháng: đầu kỳ. Các hạng mục khác: trong 3 ngày làm việc sau nghiệm thu."
  ],
  [
   "Minh bạch",
   "Phạm vi và báo giá được xác nhận trước khi triển khai. Hạng mục bổ sung chỉ thực hiện khi khách hàng đồng ý."
  ],
  [
   "Bảo mật",
   "Mã nguồn, dữ liệu, tài khoản được giữ bí mật, sẵn sàng ký NDA."
  ],
  [
   "Hiệu lực báo giá",
   "30 ngày kể từ ngày gửi."
  ]
 ],
 "services": [
  {
   "title": "Kiểm thử xâm nhập & rà soát lỗ hổng Web, App",
   "lead": "Phát hiện sớm lỗ hổng, bảo vệ dữ liệu khách hàng và uy tín thương hiệu. Mỗi lỗ hổng đều được xác minh thực tế, kèm hướng xử lý rõ ràng.",
   "fit": "Phù hợp với: website, ứng dụng, API sắp ra mắt hoặc đang lưu dữ liệu khách hàng.",
   "groups": [
    {
     "name": "Nội dung dịch vụ",
     "note": "",
     "kind": "list",
     "rows": [
      [
       "Dò quét lỗ hổng",
       "Kiểm tra cấu hình, thư viện lỗi thời, cổng dịch vụ và lỗi phổ biến qua URL."
      ],
      [
       "Kiểm thử xâm nhập",
       "Kiểm tra thủ công xác thực, phân quyền, chèn mã, logic nghiệp vụ theo OWASP Top 10."
      ],
      [
       "Rà soát mã nguồn",
       "Tìm lỗi bảo mật trong mã, khoá bí mật bị lộ, thư viện có lỗ hổng."
      ]
     ],
     "head": [
      "Hạng mục",
      "Nội dung"
     ]
    },
    {
     "name": "Quy trình làm việc",
     "note": "",
     "kind": "steps",
     "rows": [
      [
       "Tư vấn và ký kết",
       "Thống nhất phạm vi, bảng giá, ký NDA và văn bản uỷ quyền kiểm thử.",
       "Phạm vi và báo giá đã xác nhận"
      ],
      [
       "Quét và kiểm thử",
       "Tìm và xác minh lỗ hổng bằng phương pháp an toàn, có kiểm soát.",
       "Cập nhật tiến độ"
      ],
      [
       "Báo cáo tổng quan",
       "Đánh giá mức độ an toàn của hệ thống.",
       "Số lượng, nhóm và mức độ lỗ hổng"
      ],
      [
       "Hồ sơ lỗ hổng",
       "Phân tích các lỗ hổng khách hàng lựa chọn.",
       "Vị trí, bằng chứng, ảnh hưởng, cách khắc phục"
      ],
      [
       "Khắc phục",
       "Trực tiếp xử lý hoặc đồng hành cùng đội dev.",
       "Lỗ hổng được xử lý"
      ],
      [
       "Kiểm tra lại",
       "Xác nhận lỗ hổng đã được khắc phục.",
       "Xác nhận kết quả"
      ]
     ],
     "head": [
      "Giai đoạn",
      "Công việc",
      "Khách hàng nhận được"
     ]
    },
    {
     "name": "Kiểm tra bảo mật",
     "note": "Mỗi gói gồm báo cáo tổng quan: số lượng, nhóm và mức độ từng lỗ hổng. Hồ sơ chi tiết theo bảng bên dưới.",
     "kind": "price",
     "rows": [
      [
       "Quét bảo mật qua URL",
       "1 website hoặc ứng dụng web.",
       "1 lần",
       "500.000 đ"
      ],
      [
       "Quét bảo mật mã nguồn",
       "1 kho mã nguồn, tối đa 50.000 dòng.",
       "1 lần",
       "800.000 đ"
      ],
      [
       "Kiểm thử xâm nhập thủ công",
       "1 ứng dụng, tối đa 20 chức năng, gồm phân quyền và logic nghiệp vụ.",
       "1 lần",
       "Từ 8.000.000 đ"
      ],
      [
       "Kiểm thử hệ thống lớn, Mobile App",
       "Nhiều ứng dụng, nhiều vai trò, kiểm thử định kỳ.",
       "Theo quy mô",
       "Liên hệ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Hồ sơ chi tiết lỗ hổng",
     "note": "Giá cho 1 lỗ hổng (VNĐ), gồm vị trí, bằng chứng, ảnh hưởng, hướng dẫn khắc phục và 1 lần kiểm tra lại.",
     "kind": "matrix",
     "rows": [
      [
       "Chèn mã và thực thi lệnh",
       "SQL Injection, tải lên tệp độc hại, thực thi lệnh từ xa",
       "5.000.000 đ",
       "3.000.000 đ",
       "1.200.000 đ"
      ],
      [
       "Logic nghiệp vụ, thanh toán",
       "Sửa giá, bỏ qua bước thanh toán, lạm dụng khuyến mãi",
       "5.000.000 đ",
       "3.000.000 đ",
       "1.200.000 đ"
      ],
      [
       "Xác thực và phiên đăng nhập",
       "Chiếm tài khoản, vượt đăng nhập, đoán mật khẩu",
       "4.000.000 đ",
       "2.500.000 đ",
       "1.000.000 đ"
      ],
      [
       "Phân quyền và truy cập dữ liệu",
       "Xem dữ liệu người khác, database không phân quyền",
       "4.000.000 đ",
       "2.500.000 đ",
       "1.000.000 đ"
      ],
      [
       "Lộ dữ liệu và khoá bí mật",
       "Lộ khoá API, tệp sao lưu, thông tin cá nhân",
       "3.500.000 đ",
       "2.000.000 đ",
       "800.000 đ"
      ],
      [
       "Tấn công phía trình duyệt",
       "XSS, CSRF, chuyển hướng độc hại",
       "3.000.000 đ",
       "1.800.000 đ",
       "700.000 đ"
      ],
      [
       "Cấu hình và thư viện lỗi thời",
       "Cổng mở, thiếu bản vá, thư viện có lỗ hổng",
       "2.000.000 đ",
       "1.200.000 đ",
       "500.000 đ"
      ]
     ],
     "head": [
      "Nhóm lỗ hổng",
      "Ví dụ",
      "Nghiêm trọng",
      "Cao",
      "Trung bình"
     ]
    },
    {
     "name": "Khắc phục và đồng hành",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Trực tiếp khắc phục",
       "Chuyên gia trực tiếp xử lý trên mã nguồn hoặc máy chủ.",
       "1 ngày công",
       "1.500.000 đ"
      ],
      [
       "Đồng hành cùng đội dev",
       "Hướng dẫn và rà soát bản sửa cùng đội phát triển.",
       "1 ngày công",
       "1.200.000 đ"
      ],
      [
       "Giám sát bảo mật định kỳ",
       "Quét, cảnh báo và báo cáo theo lịch riêng của doanh nghiệp.",
       "Theo nhu cầu",
       "Liên hệ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Cam kết dịch vụ",
     "note": "",
     "kind": "terms",
     "rows": [
      [
       "Ngân sách rõ ràng",
       "Tổng giá hồ sơ lỗ hổng tối đa 25 triệu đồng cho mỗi lần kiểm thử một ứng dụng."
      ],
      [
       "Tặng kèm",
       "Miễn phí hồ sơ chi tiết của toàn bộ lỗ hổng mức Thấp."
      ],
      [
       "Kết quả chính xác",
       "Mọi lỗ hổng được xác minh, xếp mức độ theo CVSS. Các vị trí cùng nguyên nhân gốc tính là một."
      ],
      [
       "Chủ động lựa chọn",
       "Khách hàng tự quyết định lỗ hổng cần hồ sơ chi tiết."
      ],
      [
       "Cảnh báo khẩn cấp",
       "Báo ngay, miễn phí khi có dấu hiệu hệ thống đang bị tấn công."
      ],
      [
       "Bảo mật thông tin",
       "Không chia sẻ kết quả cho bên thứ ba."
      ],
      [
       "Phạm vi",
       "Kết quả phản ánh hệ thống tại thời điểm kiểm thử."
      ],
      [
       "Khách hàng chuẩn bị",
       "Văn bản uỷ quyền, URL hoặc mã nguồn, tài khoản thử nghiệm theo từng vai trò."
      ]
     ]
    },
    {
     "name": "Dự toán tham khảo",
     "note": "Website có 3 lỗ hổng, lấy hồ sơ cả 3 và nhờ khắc phục trong 2 ngày. Tính theo mức giá khởi điểm.",
     "kind": "sum",
     "rows": [
      [
       "Quét bảo mật qua URL",
       "1",
       "500.000 đ",
       "500.000 đ"
      ],
      [
       "Phân quyền và truy cập dữ liệu - Cao",
       "1",
       "2.500.000 đ",
       "2.500.000 đ"
      ],
      [
       "Cấu hình và thư viện lỗi thời - Trung bình",
       "2",
       "500.000 đ",
       "1.000.000 đ"
      ],
      [
       "Trực tiếp khắc phục",
       "2",
       "1.500.000 đ",
       "3.000.000 đ"
      ]
     ],
     "head": [
      "Hạng mục",
      "Số lượng",
      "Đơn giá",
      "Thành tiền"
     ],
     "total": "7.000.000 đ"
    }
   ],
   "end": "Hệ thống có yêu cầu bảo mật đặc thù? Liên hệ 0355 617 534 để được tư vấn và nhận đề xuất riêng.",
   "id": "baomat"
  },
  {
   "title": "Kiểm tra, dọn dẹp, cứu hộ & tối ưu mã nguồn",
   "lead": "Giữ lại những gì đã đầu tư, xử lý dứt điểm phần đang cản trở. Khách hàng chọn đúng lỗi, đúng mô-đun cần làm và nghiệm thu từng hạng mục.",
   "fit": "Phù hợp với: dự án hay lỗi, chậm, khó thêm tính năng (kể cả mã do AI tạo) hoặc không còn người phụ trách.",
   "groups": [
    {
     "name": "Nội dung dịch vụ",
     "note": "",
     "kind": "list",
     "rows": [
      [
       "Đánh giá hiện trạng",
       "Phân tích cấu trúc, luồng xử lý, chất lượng mã và rủi ro."
      ],
      [
       "Cứu hộ và sửa lỗi",
       "Sửa lỗi chức năng, lỗi luồng, khôi phục hệ thống."
      ],
      [
       "Tối ưu kiến trúc",
       "Dọn mã thừa, chuẩn hoá mô-đun, cơ sở dữ liệu, tốc độ."
      ]
     ],
     "head": [
      "Hạng mục",
      "Nội dung"
     ]
    },
    {
     "name": "Quy trình làm việc",
     "note": "",
     "kind": "steps",
     "rows": [
      [
       "Tiếp nhận",
       "Ký NDA, nhận quyền truy cập và mô tả vấn đề.",
       "Phiếu yêu cầu"
      ],
      [
       "Khám tổng quan",
       "Chạy thử, phân loại vấn đề theo lỗi và mô-đun.",
       "Báo cáo tổng quan"
      ],
      [
       "Chọn hạng mục",
       "Tư vấn thứ tự ưu tiên theo mục tiêu kinh doanh.",
       "Danh sách và báo giá cố định"
      ],
      [
       "Xử lý",
       "Làm trên nhánh riêng, kiểm thử trước khi gộp.",
       "Bản chạy thử"
      ],
      [
       "Nghiệm thu",
       "Kiểm tra từng hạng mục cùng khách hàng.",
       "Biên bản kết quả"
      ],
      [
       "Bàn giao",
       "Bàn giao mã nguồn và ghi chú thay đổi.",
       "Mã nguồn, tài liệu"
      ]
     ],
     "head": [
      "Giai đoạn",
      "Công việc",
      "Khách hàng nhận được"
     ]
    },
    {
     "name": "Khám mã nguồn",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Khám tổng quan mã nguồn",
       "Tối đa 50.000 dòng. Số lượng, nhóm và mức độ vấn đề. Hoàn lại 100% khi triển khai trong 30 ngày.",
       "1 dự án",
       "500.000 đ"
      ],
      [
       "Bản đồ kiến trúc và lộ trình",
       "Vị trí lỗi, nguyên nhân, sơ đồ luồng, thứ tự ưu tiên xử lý.",
       "1 dự án",
       "2.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Gói cho dự án chạy được",
     "note": "Khởi động được và đi hết các luồng chính đã thống nhất. Lỗi còn lại tính theo từng lỗi. Đơn giản: tối đa 3 mô-đun, 1–2 vai trò, không tích hợp ngoài. Vừa: 4–8 mô-đun, 3–4 vai trò, 1–2 tích hợp. Phức tạp: trên 8 mô-đun, hoặc có thanh toán, thời gian thực, nhiều chi nhánh.",
     "kind": "price",
     "rows": [
      [
       "Chạy được - đơn giản",
       "Dự án ít chức năng, luồng xử lý thẳng.",
       "1 dự án",
       "Từ 3.000.000 đ"
      ],
      [
       "Chạy được - vừa",
       "Nhiều mô-đun liên kết, có tích hợp ngoài.",
       "1 dự án",
       "Từ 8.000.000 đ"
      ],
      [
       "Chạy được - phức tạp",
       "Hệ thống lớn, nghiệp vụ nhiều ràng buộc.",
       "1 dự án",
       "Từ 18.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Gói sẵn sàng mở rộng",
     "note": "Kiểm tra chịu tải, xử lý điểm nghẽn chính, bổ sung cache. Mục tiêu chịu tải thống nhất bằng số đo trước khi làm. Cấp độ xác định như gói trên.",
     "kind": "price",
     "rows": [
      [
       "Mở rộng - đơn giản",
       "Tối ưu truy vấn và cache cho các luồng chính.",
       "1 dự án",
       "Từ 8.000.000 đ"
      ],
      [
       "Mở rộng - vừa",
       "Thêm hàng đợi, tách tác vụ nặng, tối ưu cơ sở dữ liệu.",
       "1 dự án",
       "Từ 20.000.000 đ"
      ],
      [
       "Mở rộng - phức tạp",
       "Tách dịch vụ, cân bằng tải, nhân bản dữ liệu.",
       "1 dự án",
       "Từ 45.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Xử lý theo lỗi",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Lỗi nhẹ",
       "Hiển thị, nhập liệu, thông báo sai.",
       "1 lỗi",
       "300.000 đ"
      ],
      [
       "Lỗi trung bình",
       "Một chức năng hoạt động sai hoặc không ổn định.",
       "1 lỗi",
       "Từ 1.000.000 đ"
      ],
      [
       "Lỗi nghiêm trọng",
       "Lỗi luồng chính, sai lệch dữ liệu.",
       "1 lỗi",
       "Từ 3.000.000 đ"
      ],
      [
       "Combo 10 lỗi",
       "10 lỗi trung bình, tiết kiệm 1 triệu đồng so với tính lẻ.",
       "1 combo",
       "Từ 9.000.000 đ"
      ],
      [
       "Khôi phục khẩn cấp",
       "Đưa hệ thống ngừng hoạt động chạy trở lại.",
       "1 sự cố",
       "3.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Tối ưu theo mô-đun",
     "note": "Mỗi mô-đun gồm dọn mã thừa, tách lớp rõ ràng, kiểm tra luồng cũ vẫn chạy đúng.",
     "kind": "price",
     "rows": [
      [
       "Mô-đun nhỏ",
       "Tối đa 1.000 dòng mã.",
       "1 mô-đun",
       "Từ 3.000.000 đ"
      ],
      [
       "Mô-đun vừa",
       "Tối đa 3.000 dòng mã.",
       "1 mô-đun",
       "Từ 6.000.000 đ"
      ],
      [
       "Mô-đun lớn",
       "Tối đa 8.000 dòng mã.",
       "1 mô-đun",
       "Từ 12.000.000 đ"
      ],
      [
       "Chuẩn hoá cơ sở dữ liệu",
       "Tối đa 10 bảng: cấu trúc, chỉ mục, phân quyền dữ liệu.",
       "1 nhóm bảng",
       "Từ 5.000.000 đ"
      ],
      [
       "Tăng tốc trang hoặc API",
       "Giảm ít nhất 50% thời gian phản hồi.",
       "1 trang / API",
       "1.500.000 đ"
      ],
      [
       "Bộ kiểm thử tự động",
       "Bảo vệ các luồng chính khỏi lỗi tái phát.",
       "1 mô-đun",
       "1.000.000 đ"
      ],
      [
       "Nâng cấp framework, thư viện",
       "Lên phiên bản ổn định, xử lý tương thích.",
       "1 dự án",
       "Từ 4.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Đồng hành dài hạn",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Chăm sóc mã nguồn hằng tháng",
       "Xử lý tối đa 5 lỗi nhẹ hoặc trung bình, rà soát bản cập nhật.",
       "1 tháng",
       "3.000.000 đ"
      ],
      [
       "Tái cấu trúc toàn hệ thống",
       "Lộ trình riêng theo quy mô, không gián đoạn vận hành.",
       "Theo quy mô",
       "Liên hệ"
      ],
      [
       "Tham gia cùng đội dev",
       "Tư vấn kiến trúc, review mã, dẫn dắt kỹ thuật.",
       "Theo nhu cầu",
       "Liên hệ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Cam kết dịch vụ",
     "note": "",
     "kind": "terms",
     "rows": [
      [
       "Giá cố định",
       "Báo giá theo từng lỗi, từng mô-đun trước khi làm, không phát sinh ngoài thoả thuận."
      ],
      [
       "Thanh toán theo nghiệm thu",
       "Chỉ thanh toán hạng mục đã xử lý đạt yêu cầu."
      ],
      [
       "Tính đúng nguyên nhân",
       "Nhiều biểu hiện từ cùng một nguyên nhân tính là một lỗi."
      ],
      [
       "Bảo hành 30 ngày",
       "Lỗi đã sửa tái phát được xử lý miễn phí."
      ],
      [
       "Khách hàng chuẩn bị",
       "Mã nguồn, mô tả nghiệp vụ, môi trường chạy thử, danh sách lỗi đang gặp."
      ]
     ]
    },
    {
     "name": "Dự toán tham khảo",
     "note": "Dự án cần xử lý 10 lỗi, tối ưu 2 mô-đun và 2 trang chậm (đã hoàn phí khám tổng quan). Tính theo mức giá khởi điểm.",
     "kind": "sum",
     "rows": [
      [
       "Combo 10 lỗi",
       "1",
       "9.000.000 đ",
       "9.000.000 đ"
      ],
      [
       "Mô-đun vừa",
       "2",
       "6.000.000 đ",
       "12.000.000 đ"
      ],
      [
       "Tăng tốc trang hoặc API",
       "2",
       "1.500.000 đ",
       "3.000.000 đ"
      ]
     ],
     "head": [
      "Hạng mục",
      "Số lượng",
      "Đơn giá",
      "Thành tiền"
     ],
     "total": "24.000.000 đ"
    }
   ],
   "end": "Dự án có vấn đề chưa nằm trong danh sách? Liên hệ 0355 617 534 để được tư vấn và nhận đề xuất riêng.",
   "id": "cuuho"
  },
  {
   "title": "Triển khai & bảo trì dự án trên VPS production",
   "lead": "Đưa sản phẩm lên tên miền chính thức và vận hành ổn định. Khách hàng toàn quyền sở hữu VPS, tên miền và dữ liệu.",
   "fit": "Phù hợp với: cá nhân, startup, doanh nghiệp nhỏ chưa có người phụ trách máy chủ.",
   "groups": [
    {
     "name": "Nội dung dịch vụ",
     "note": "",
     "kind": "list",
     "rows": [
      [
       "Triển khai",
       "Cài đặt môi trường, ứng dụng, cơ sở dữ liệu, tên miền, SSL."
      ],
      [
       "Bảo mật máy chủ",
       "Tường lửa, khoá SSH, phân quyền, cập nhật bản vá."
      ],
      [
       "Vận hành",
       "Giám sát, sao lưu, khôi phục, xử lý sự cố."
      ]
     ],
     "head": [
      "Hạng mục",
      "Nội dung"
     ]
    },
    {
     "name": "Quy trình làm việc",
     "note": "",
     "kind": "steps",
     "rows": [
      [
       "Kiểm tra",
       "Xem mã nguồn, công nghệ, tư vấn cấu hình VPS.",
       "Đánh giá và cấu hình đề xuất"
      ],
      [
       "Chuẩn bị",
       "Khách hàng mua VPS, tên miền và cấp quyền.",
       "Hướng dẫn chuẩn bị"
      ],
      [
       "Triển khai",
       "Cài đặt, bảo mật, đưa ứng dụng lên máy chủ.",
       "Hệ thống chạy trên tên miền"
      ],
      [
       "Nghiệm thu",
       "Kiểm tra luồng chính, SSL, sao lưu.",
       "Tài liệu bàn giao"
      ],
      [
       "Vận hành",
       "Giám sát, cập nhật, xử lý sự cố.",
       "Báo cáo vận hành hằng tháng"
      ]
     ],
     "head": [
      "Giai đoạn",
      "Công việc",
      "Khách hàng nhận được"
     ]
    },
    {
     "name": "Triển khai",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Kiểm tra trước triển khai",
       "Đánh giá mức sẵn sàng và tư vấn cấu hình VPS phù hợp.",
       "1 dự án",
       "300.000 đ"
      ],
      [
       "Triển khai ứng dụng",
       "Tên miền, SSL, bảo mật máy chủ, sao lưu tự động.",
       "1 ứng dụng",
       "1.500.000 đ"
      ],
      [
       "Dịch vụ thành phần bổ sung",
       "Hàng đợi, bộ nhớ đệm, tác vụ nền...",
       "1 dịch vụ",
       "500.000 đ"
      ],
      [
       "Tự động triển khai CI/CD",
       "Mã nguồn mới tự động cập nhật lên máy chủ.",
       "1 dự án",
       "2.000.000 đ"
      ],
      [
       "Chuyển máy chủ",
       "Di chuyển trọn vẹn ứng dụng, đối chiếu đủ dữ liệu.",
       "1 lần",
       "2.500.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Vận hành và bảo trì",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Vận hành hằng tháng",
       "Giám sát, vá lỗi, kiểm tra sao lưu, cam kết hoạt động 99,5%.",
       "1 VPS / tháng",
       "1.200.000 đ"
      ],
      [
       "Cập nhật phiên bản mới",
       "Đưa phiên bản mới lên production an toàn.",
       "1 lần",
       "200.000 đ"
      ],
      [
       "Xử lý sự cố",
       "Khôi phục dịch vụ cho VPS chưa đăng ký vận hành tháng.",
       "1 sự cố",
       "800.000 đ"
      ],
      [
       "Điều tra sự cố phức tạp",
       "Máy chủ bị xâm nhập, hỏng dữ liệu.",
       "1 ngày công",
       "1.500.000 đ"
      ],
      [
       "Hạ tầng nâng cao",
       "Nhiều máy chủ, cân bằng tải, sao chép dữ liệu.",
       "Theo quy mô",
       "Liên hệ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Cam kết dịch vụ",
     "note": "",
     "kind": "terms",
     "rows": [
      [
       "Cam kết 99,5%",
       "Từ 99% đến dưới 99,5%: giảm 50% phí tháng. Dưới 99%: miễn phí tháng đó."
      ],
      [
       "Minh bạch",
       "Đo bằng công cụ giám sát hai bên cùng xem. Không gồm sự cố từ nhà cung cấp VPS, mã nguồn và bảo trì báo trước."
      ],
      [
       "Toàn quyền sở hữu",
       "Khách hàng giữ mọi tài khoản và thanh toán trực tiếp VPS, tên miền, dịch vụ ngoài."
      ],
      [
       "Khách hàng chuẩn bị",
       "VPS, tên miền, mã nguồn, khoá API của dịch vụ bên thứ ba."
      ]
     ]
    },
    {
     "name": "Dự toán tham khảo",
     "note": "Triển khai một ứng dụng có một dịch vụ bổ sung và vận hành 3 tháng. Tính theo mức giá khởi điểm.",
     "kind": "sum",
     "rows": [
      [
       "Kiểm tra trước triển khai",
       "1",
       "300.000 đ",
       "300.000 đ"
      ],
      [
       "Triển khai ứng dụng",
       "1",
       "1.500.000 đ",
       "1.500.000 đ"
      ],
      [
       "Dịch vụ thành phần bổ sung",
       "1",
       "500.000 đ",
       "500.000 đ"
      ],
      [
       "Vận hành hằng tháng",
       "3",
       "1.200.000 đ",
       "3.600.000 đ"
      ]
     ],
     "head": [
      "Hạng mục",
      "Số lượng",
      "Đơn giá",
      "Thành tiền"
     ],
     "total": "5.900.000 đ"
    }
   ],
   "end": "Cần cấu hình hoặc mức hỗ trợ riêng? Liên hệ 0355 617 534 để được tư vấn và nhận đề xuất riêng.",
   "id": "vps"
  },
  {
   "title": "Tự động hoá quy trình & phát triển AI Agent",
   "lead": "Trợ lý AI được cấu hình theo đúng dữ liệu và quy trình của doanh nghiệp, có người đồng hành duy trì và nâng cấp hằng tháng.",
   "fit": "Phù hợp với: doanh nghiệp tốn nhiều giờ cho nhập liệu, đối soát, chăm sóc khách hàng, báo cáo.",
   "groups": [
    {
     "name": "Nội dung dịch vụ",
     "note": "",
     "kind": "list",
     "rows": [
      [
       "Tự động hoá quy trình",
       "Kết nối biểu mẫu, email, bảng tính, CRM, phần mềm sẵn có."
      ],
      [
       "AI Agent",
       "Trợ lý chăm sóc khách hàng, tra cứu nội bộ, xử lý tài liệu."
      ],
      [
       "Huấn luyện AI và đào tạo",
       "Xây kho tri thức, tinh chỉnh câu trả lời, hướng dẫn nhân viên."
      ]
     ],
     "head": [
      "Hạng mục",
      "Nội dung"
     ]
    },
    {
     "name": "Quy trình làm việc",
     "note": "",
     "kind": "steps",
     "rows": [
      [
       "Khảo sát",
       "Tìm hiểu quy trình, chọn việc nên tự động hoá trước.",
       "Đề xuất giải pháp"
      ],
      [
       "Cấu hình",
       "Thiết lập quy trình, trợ lý AI, phân quyền.",
       "Bản chạy thử"
      ],
      [
       "Huấn luyện",
       "Nạp tri thức, kiểm tra độ chính xác, tinh chỉnh.",
       "Kết quả kiểm tra"
      ],
      [
       "Bàn giao",
       "Đưa vào sử dụng, hướng dẫn nhân viên.",
       "Hệ thống và tài liệu"
      ],
      [
       "Duy trì",
       "Theo dõi, sửa lỗi, cập nhật tri thức.",
       "Báo cáo hằng tháng"
      ],
      [
       "Mở rộng",
       "Bổ sung kỹ năng, kênh, hệ thống khi cần.",
       "Kế hoạch phát triển"
      ]
     ],
     "head": [
      "Giai đoạn",
      "Công việc",
      "Khách hàng nhận được"
     ]
    },
    {
     "name": "Cấu hình và thiết lập",
     "note": "Thanh toán một lần.",
     "kind": "price",
     "rows": [
      [
       "Khảo sát và tư vấn giải pháp",
       "Phân tích quy trình, đề xuất giải pháp và lộ trình.",
       "1 quy trình",
       "500.000 đ"
      ],
      [
       "Tự động hoá quy trình",
       "1 quy trình, kết nối tối đa 3 ứng dụng.",
       "1 quy trình",
       "Từ 8.000.000 đ"
      ],
      [
       "Trợ lý AI chăm sóc khách hàng",
       "1 kênh, kho tri thức 200 trang, chuyển tiếp cho nhân viên.",
       "1 trợ lý",
       "Từ 12.000.000 đ"
      ],
      [
       "AI Agent nghiệp vụ",
       "Tra cứu và thao tác nhiều bước, gồm 3 kỹ năng, phân quyền.",
       "1 agent",
       "Từ 25.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Duy trì hằng tháng",
     "note": "Không giới hạn số hội thoại và số người dùng.",
     "kind": "price",
     "rows": [
      [
       "Gói Cơ bản",
       "1 trợ lý hoặc quy trình: giám sát, sửa lỗi, cập nhật tri thức 1 lần.",
       "1 tháng",
       "1.000.000 đ"
      ],
      [
       "Gói Tiêu chuẩn",
       "Tối đa 3 trợ lý hoặc quy trình: thêm cập nhật tri thức 2 lần, tinh chỉnh câu trả lời.",
       "1 tháng",
       "2.500.000 đ"
      ],
      [
       "Gói Nâng cao",
       "Tối đa 6 trợ lý hoặc quy trình: thêm ưu tiên hỗ trợ, họp tối ưu hằng tháng.",
       "1 tháng",
       "5.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Phát triển và mở rộng",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Kỹ năng mới cơ bản",
       "Tra cứu, gửi thông báo, tạo báo cáo đơn giản.",
       "1 kỹ năng",
       "2.000.000 đ"
      ],
      [
       "Kỹ năng mới nâng cao",
       "Xử lý nhiều bước, nhiều nguồn dữ liệu, có phê duyệt.",
       "1 kỹ năng",
       "5.000.000 đ"
      ],
      [
       "Thêm kênh trò chuyện",
       "Website, Zalo, Facebook, Telegram...",
       "1 kênh",
       "2.000.000 đ"
      ],
      [
       "Tích hợp hệ thống nội bộ",
       "Kết nối ERP, CRM, phần mềm riêng qua API có sẵn.",
       "1 hệ thống",
       "Từ 8.000.000 đ"
      ],
      [
       "Huấn luyện AI chuyên sâu",
       "Chuẩn hoá dữ liệu, tinh chỉnh và kiểm thử cho một nghiệp vụ.",
       "1 nghiệp vụ",
       "Từ 10.000.000 đ"
      ],
      [
       "Đào tạo nhân viên",
       "Thực hành trên công việc thật, tối đa 20 người.",
       "1 buổi (3 giờ)",
       "2.500.000 đ"
      ],
      [
       "Giải pháp AI theo yêu cầu",
       "Hệ thống nhiều agent, quy trình đặc thù, triển khai nội bộ.",
       "Theo yêu cầu",
       "Liên hệ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Cam kết dịch vụ",
     "note": "",
     "kind": "terms",
     "rows": [
      [
       "Chất lượng nghiệm thu",
       "Trợ lý AI trả lời đúng từ 90% trên bộ câu hỏi hai bên cùng duyệt."
      ],
      [
       "Chi phí dễ dự trù",
       "Phí duy trì cố định hằng tháng, tính năng mới được báo giá trước khi làm."
      ],
      [
       "Dữ liệu của doanh nghiệp",
       "Khách hàng sở hữu toàn bộ dữ liệu, hội thoại và thông tin khách hàng."
      ],
      [
       "Phí nền tảng",
       "Mô hình AI, phần mềm, máy chủ do khách hàng thanh toán trực tiếp theo mức sử dụng thực tế."
      ],
      [
       "Vận hành an toàn",
       "Nghiệp vụ quan trọng luôn có bước con người phê duyệt."
      ],
      [
       "Khách hàng chuẩn bị",
       "Người phụ trách quy trình, tài liệu mẫu, quyền truy cập hệ thống cần tích hợp."
      ]
     ]
    },
    {
     "name": "Dự toán tham khảo",
     "note": "Trợ lý AI chăm sóc khách hàng, thêm một kỹ năng tra cứu đơn hàng và duy trì 3 tháng. Tính theo mức giá khởi điểm.",
     "kind": "sum",
     "rows": [
      [
       "Khảo sát và tư vấn giải pháp",
       "1",
       "500.000 đ",
       "500.000 đ"
      ],
      [
       "Trợ lý AI chăm sóc khách hàng",
       "1",
       "12.000.000 đ",
       "12.000.000 đ"
      ],
      [
       "Kỹ năng mới cơ bản",
       "1",
       "2.000.000 đ",
       "2.000.000 đ"
      ],
      [
       "Gói Cơ bản",
       "3",
       "1.000.000 đ",
       "3.000.000 đ"
      ]
     ],
     "head": [
      "Hạng mục",
      "Số lượng",
      "Đơn giá",
      "Thành tiền"
     ],
     "total": "17.500.000 đ"
    }
   ],
   "end": "Có ý tưởng AI riêng cho doanh nghiệp? Liên hệ 0355 617 534 để được tư vấn và nhận đề xuất riêng.",
   "id": "ai"
  },
  {
   "title": "Thiết kế Website & ứng dụng theo yêu cầu",
   "lead": "Thiết kế riêng theo thương hiệu và nghiệp vụ. Khách hàng xem và duyệt sản phẩm ở từng giai đoạn.",
   "fit": "Phù hợp với: doanh nghiệp cần website, startup cần bản đầu tiên, đơn vị cần phần mềm quản lý riêng.",
   "groups": [
    {
     "name": "Nội dung dịch vụ",
     "note": "",
     "kind": "list",
     "rows": [
      [
       "Website",
       "Landing page, website giới thiệu, bán hàng."
      ],
      [
       "Ứng dụng web và di động",
       "Hệ thống quản lý, đặt lịch, thương mại, iOS và Android."
      ],
      [
       "Ra mắt và tối ưu",
       "Đưa lên môi trường thật, kho ứng dụng, tối ưu tốc độ."
      ]
     ],
     "head": [
      "Hạng mục",
      "Nội dung"
     ]
    },
    {
     "name": "Quy trình làm việc",
     "note": "",
     "kind": "steps",
     "rows": [
      [
       "Tư vấn",
       "Làm rõ mục tiêu, liệt kê màn hình và tính năng.",
       "Danh sách hạng mục và dự toán"
      ],
      [
       "Thiết kế mẫu",
       "Thiết kế một màn hình để thống nhất phong cách.",
       "Màn hình mẫu"
      ],
      [
       "Thiết kế giao diện",
       "Hoàn thiện các màn hình, chỉnh theo góp ý.",
       "Bản thiết kế được duyệt"
      ],
      [
       "Lập trình",
       "Làm theo từng giai đoạn, xem thử định kỳ.",
       "Bản chạy thử"
      ],
      [
       "Nghiệm thu",
       "Kiểm tra từng màn hình, tính năng.",
       "Biên bản nghiệm thu"
      ],
      [
       "Ra mắt",
       "Đưa lên môi trường thật, hướng dẫn sử dụng.",
       "Sản phẩm, mã nguồn, tài liệu"
      ]
     ],
     "head": [
      "Giai đoạn",
      "Công việc",
      "Khách hàng nhận được"
     ]
    },
    {
     "name": "Tư vấn và thiết kế",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Tư vấn và thiết kế mẫu",
       "Danh sách hạng mục, dự toán và 1 màn hình mẫu.",
       "1 dự án",
       "500.000 đ"
      ],
      [
       "Thiết kế màn hình",
       "Giao diện theo thương hiệu, chỉnh sửa tối đa 3 lần.",
       "1 màn hình",
       "400.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Gói hoàn thiện backend cho giao diện có sẵn",
     "note": "Trọn gói: thiết kế dữ liệu, API, luồng xử lý, phân quyền và kết nối giao diện. Giao diện được kiểm tra trước khi chốt giá. Đơn giản: tối đa 3 mô-đun, 1–2 vai trò, không tích hợp ngoài. Vừa: 4–8 mô-đun, 3–4 vai trò, 1–2 tích hợp. Phức tạp: trên 8 mô-đun, hoặc có thanh toán, thời gian thực, nhiều chi nhánh.",
     "kind": "price",
     "rows": [
      [
       "Backend - đơn giản",
       "Quản lý dữ liệu, đăng nhập, biểu mẫu.",
       "1 dự án",
       "Từ 12.000.000 đ"
      ],
      [
       "Backend - vừa",
       "Phân quyền nhiều vai trò, quy trình nhiều bước, tích hợp.",
       "1 dự án",
       "Từ 30.000.000 đ"
      ],
      [
       "Backend - phức tạp",
       "Thanh toán, thời gian thực, nhiều chi nhánh.",
       "1 dự án",
       "Từ 70.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Lập trình",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Lập trình màn hình web",
       "Hiển thị chuẩn trên máy tính và điện thoại.",
       "1 màn hình",
       "1.500.000 đ"
      ],
      [
       "Lập trình màn hình mobile",
       "Chạy trên cả iOS và Android.",
       "1 màn hình",
       "2.200.000 đ"
      ],
      [
       "Tính năng cơ bản",
       "Biểu mẫu, tìm kiếm, đăng nhập, thông báo...",
       "1 tính năng",
       "1.500.000 đ"
      ],
      [
       "Tính năng nâng cao",
       "Đặt lịch, giỏ hàng, phân quyền, báo cáo...",
       "1 tính năng",
       "Từ 6.000.000 đ"
      ],
      [
       "Tích hợp bên thứ ba",
       "Thanh toán, vận chuyển, bản đồ...",
       "1 tích hợp",
       "2.000.000 đ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Ra mắt và phát triển",
     "note": "",
     "kind": "price",
     "rows": [
      [
       "Ra mắt website",
       "Tên miền chính thức, SSL, hướng dẫn quản trị.",
       "1 website",
       "2.000.000 đ"
      ],
      [
       "Lên kho ứng dụng",
       "Hoàn thiện hồ sơ đến khi App Store hoặc Google Play duyệt.",
       "1 kho",
       "2.000.000 đ"
      ],
      [
       "Tối ưu tốc độ website",
       "Điểm PageSpeed trên di động đạt từ 90.",
       "1 website",
       "1.000.000 đ"
      ],
      [
       "Hệ thống quản lý riêng",
       "ERP, CRM, nền tảng nhiều phân hệ.",
       "Theo quy mô",
       "Liên hệ"
      ],
      [
       "Nâng cấp sau bàn giao",
       "Tính năng mới, thay đổi giao diện, mở rộng hệ thống.",
       "Theo yêu cầu",
       "Liên hệ"
      ]
     ],
     "head": [
      "Dịch vụ",
      "Quyền lợi bao gồm",
      "Đơn vị",
      "Giá (VNĐ)"
     ]
    },
    {
     "name": "Cam kết dịch vụ",
     "note": "",
     "kind": "terms",
     "rows": [
      [
       "Duyệt rồi mới thanh toán",
       "Thanh toán theo từng đợt màn hình, tính năng đã nghiệm thu."
      ],
      [
       "Bảo hành 60 ngày",
       "Sửa lỗi miễn phí sau khi nghiệm thu."
      ],
      [
       "Sở hữu mã nguồn",
       "Bàn giao đầy đủ mã nguồn sau khi hoàn tất thanh toán."
      ],
      [
       "Chưa bao gồm",
       "Tên miền, máy chủ, phí kho ứng dụng, bản quyền bên thứ ba."
      ],
      [
       "Khách hàng chuẩn bị",
       "Nội dung, hình ảnh, logo, mô tả nghiệp vụ, người duyệt từng giai đoạn."
      ]
     ]
    },
    {
     "name": "Dự toán tham khảo",
     "note": "Website doanh nghiệp 8 trang (gồm 1 màn hình mẫu), có biểu mẫu liên hệ và tìm kiếm. Tính theo mức giá khởi điểm.",
     "kind": "sum",
     "rows": [
      [
       "Tư vấn và thiết kế mẫu",
       "1",
       "500.000 đ",
       "500.000 đ"
      ],
      [
       "Thiết kế màn hình",
       "7",
       "400.000 đ",
       "2.800.000 đ"
      ],
      [
       "Lập trình màn hình web",
       "8",
       "1.500.000 đ",
       "12.000.000 đ"
      ],
      [
       "Tính năng cơ bản",
       "2",
       "1.500.000 đ",
       "3.000.000 đ"
      ],
      [
       "Ra mắt website",
       "1",
       "2.000.000 đ",
       "2.000.000 đ"
      ]
     ],
     "head": [
      "Hạng mục",
      "Số lượng",
      "Đơn giá",
      "Thành tiền"
     ],
     "total": "20.300.000 đ"
    }
   ],
   "end": "Cần tính năng chưa có trong bảng giá? Liên hệ 0355 617 534 để được tư vấn và nhận đề xuất riêng.",
   "id": "thietke"
  }
 ]
};
