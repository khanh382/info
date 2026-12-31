/* Nội dung các lá bài: chỉ nêu giải pháp. Giá nằm ở bao-gia.html (tạo từ Bao_gia_dich_vu.xlsx) */
// Thứ tự: nhu cầu thị trường và độ khó sao chép, cao xuống thấp. A là lá mạnh nhất.
const SERVICES = [
  { id: 'cuuho', rank: 'A', color: '#E0B15A', deep: '#7A5212', name: 'Cứu hộ mã nguồn',
    value: 'Dự án chạy ổn định, nhanh hơn và dễ phát triển tiếp mà không phải làm lại từ đầu.',
    fit: 'Dự án hay lỗi, chậm, khó thêm tính năng, kể cả mã do AI tạo, hoặc không còn người phụ trách.',
    does: [['Đánh giá hiện trạng', 'Phân tích cấu trúc, luồng xử lý, chất lượng mã và rủi ro.'], ['Cứu hộ và sửa lỗi', 'Sửa lỗi chức năng, lỗi luồng, khôi phục hệ thống.'], ['Tối ưu kiến trúc', 'Dọn mã thừa, chuẩn hoá mô-đun, cơ sở dữ liệu, tốc độ.']],
    keep: 'Bảo hành lỗi đã sửa 30 ngày. Nghiệm thu từng hạng mục cùng bạn.' },
  { id: 'ai', rank: 'K', color: '#8E5BD6', deep: '#38206A', name: 'Tự động hoá & AI Agent',
    value: 'Giảm việc lặp lại, phản hồi khách hàng nhanh hơn, đội ngũ tập trung vào việc quan trọng.',
    fit: 'Doanh nghiệp tốn nhiều giờ cho nhập liệu, đối soát, chăm sóc khách hàng, báo cáo.',
    does: [['Tự động hoá quy trình', 'Kết nối biểu mẫu, email, bảng tính, CRM, phần mềm sẵn có.'], ['AI Agent', 'Trợ lý chăm sóc khách hàng, tra cứu nội bộ, xử lý tài liệu.'], ['Huấn luyện AI và đào tạo', 'Xây kho tri thức, tinh chỉnh câu trả lời, hướng dẫn nhân viên.']],
    keep: 'Không giới hạn số hội thoại và người dùng. Dữ liệu thuộc về doanh nghiệp của bạn.' },
  { id: 'baomat', rank: 'Q', color: '#C8363A', deep: '#5E1216', name: 'Kiểm thử bảo mật',
    value: 'Biết chính xác hệ thống đang hở ở đâu và cách xử lý, trước khi kẻ xấu tìm ra.',
    fit: 'Website, ứng dụng, API sắp ra mắt hoặc đang lưu dữ liệu khách hàng.',
    does: [['Dò quét lỗ hổng', 'Kiểm tra cấu hình, thư viện lỗi thời, cổng dịch vụ và lỗi phổ biến.'], ['Kiểm thử xâm nhập', 'Kiểm tra thủ công xác thực, phân quyền, chèn mã, logic nghiệp vụ theo OWASP Top 10.'], ['Rà soát mã nguồn', 'Tìm lỗi bảo mật trong mã, khoá bí mật bị lộ, thư viện có lỗ hổng.']],
    keep: 'Mọi lỗ hổng được xác minh thực tế, xếp mức độ theo CVSS. Không chia sẻ kết quả cho bên thứ ba.' },
  { id: 'vps', rank: 'J', color: '#3E8EDE', deep: '#123F70', name: 'Deploy & bảo trì VPS',
    value: 'Sản phẩm lên sóng nhanh, vận hành ổn định, không còn lo vấn đề máy chủ.',
    fit: 'Cá nhân, startup, doanh nghiệp nhỏ chưa có người phụ trách máy chủ.',
    does: [['Triển khai', 'Cài đặt môi trường, ứng dụng, cơ sở dữ liệu, tên miền, SSL.'], ['Bảo mật máy chủ', 'Tường lửa, khoá SSH, phân quyền, cập nhật bản vá.'], ['Vận hành', 'Giám sát, sao lưu, khôi phục, xử lý sự cố.']],
    keep: 'Gói vận hành cam kết hoạt động 99,5%. Bạn giữ toàn quyền VPS, tên miền và dữ liệu.' },
  { id: 'thietke', rank: '10', color: '#2FA37C', deep: '#0F4A38', name: 'Thiết kế Web & App',
    value: 'Sản phẩm đúng nghiệp vụ, giao diện chỉn chu, sẵn sàng thu hút khách hàng.',
    fit: 'Doanh nghiệp cần website, startup cần bản đầu tiên, đơn vị cần phần mềm quản lý riêng.',
    does: [['Website', 'Landing page, website giới thiệu, bán hàng.'], ['Ứng dụng web và di động', 'Hệ thống quản lý, đặt lịch, thương mại, iOS và Android.'], ['Ra mắt và tối ưu', 'Đưa lên môi trường thật, kho ứng dụng, tối ưu tốc độ.']],
    keep: 'Bạn duyệt sản phẩm ở từng giai đoạn. Bảo hành 60 ngày, bàn giao đầy đủ mã nguồn.' }
];
// Khi xoè bài, lá mạnh nhất nằm giữa, yếu dần ra hai bên
const FAN = ['vps', 'ai', 'cuuho', 'baomat', 'thietke'];
const PROBLEMS = [
  { card: 'cuuho', q: 'Dự án tự làm bằng AI nhưng không chạy được', a: 'Cho dự án chạy được', d: 'Dự án khởi động được và đi hết các luồng chính hai bên đã thống nhất.',
    s: [['Khám', 'Chạy thử, phân loại vấn đề theo lỗi và mô-đun.'], ['Xử lý', 'Làm trên nhánh riêng, kiểm thử trước khi gộp.'], ['Nghiệm thu', 'Kiểm tra từng hạng mục cùng bạn.']] },
  { card: 'ai', to: 'ai', q: 'Đội ngũ mất quá nhiều giờ cho việc lặp lại', a: 'Giao việc lặp lại cho AI Agent', d: 'Nhập liệu, đối soát, chăm sóc khách hàng, báo cáo được xử lý theo đúng dữ liệu và quy trình của doanh nghiệp.',
    s: [['Khảo sát', 'Tìm hiểu quy trình, chọn việc nên tự động hoá trước.'], ['Huấn luyện', 'Thiết lập trợ lý AI, nạp tri thức, kiểm tra độ chính xác.'], ['Duy trì', 'Theo dõi, sửa lỗi, cập nhật tri thức hằng tháng.']] },
  { card: 'thietke', q: 'Mới có giao diện, chưa có backend', a: 'Hoàn thiện backend trọn gói', d: 'Giữ nguyên giao diện bạn đã có, bổ sung phần còn thiếu để dùng được thật.',
    s: [['Dữ liệu', 'Thiết kế cơ sở dữ liệu và API theo nghiệp vụ.'], ['Luồng xử lý', 'Đăng nhập, phân quyền, quy trình nhiều bước.'], ['Kết nối', 'Ghép giao diện với backend, chạy thử toàn bộ.']] }
];
