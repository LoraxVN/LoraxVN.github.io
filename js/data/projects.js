/**
 * Dữ liệu chi tiết các dự án hiển thị trong hộp thoại <dialog>.
 * Dùng biến toàn cục window.PORTFOLIO_PROJECTS để hoạt động cả khi mở index.html trực tiếp (không cần server).
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'network-dorm',
    category: 'network',
    categoryLabel: 'Mạng',
    title: 'Thiết kế hệ thống mạng phòng trọ kết hợp Camera an ninh',
    origin: 'Học phần Mạng máy tính (lớp 225KDMMT02) · 06/2026 · Hoàn thiện 100%',
    problem:
      'Khu nhà trọ 3 tầng (tầng 1 làm nhà xe, tầng 2 và tầng 3 mỗi tầng 4 phòng diện tích 25m²) cần một hạ tầng mạng ổn định để khắc phục tình trạng Wi-Fi yếu, mất kết nối Internet và đáp ứng đồng thời nhu cầu học tập, giải trí của người thuê lẫn hệ thống 8 camera giám sát của chủ nhà.',
    features: [
      'Kiến trúc mạng phân cấp hình sao (Star Topology) kết hợp Cascading Switch, tập trung thiết bị đầu não tại tủ Rack đặt ở tầng trệt.',
      'Đường truyền có dây dùng cáp CAT6 đi âm tường đảm bảo tốc độ Gigabit đến từng phòng trọ.',
      'Bố trí 1 Access Point chuẩn Wi-Fi 6 (MU-MIMO, OFDMA) ở chính giữa hành lang mỗi tầng để phủ sóng đều cho 4 phòng.',
      'Tách riêng 3 nhánh dữ liệu từ Switch trung tâm TP-Link TL-SG116E: nhánh Data phòng trọ, nhánh 8 Camera IP (2 camera tầng 1, 3 camera tầng 2, 3 camera tầng 3 qua Switch PoE LS110P + đầu ghi NVR VIGI NVR1008H) và nhánh Wi-Fi (Switch PoE TL-SG1005P).',
      'Quy hoạch IP tĩnh cho hệ thống camera, DHCP và cân bằng tải trên Router MikroTik RB750Gr3; áp dụng Port Isolation tránh xung đột IP do người thuê cắm sai router phụ.'
    ],
    contribution:
      'Thực hiện cá nhân toàn bộ: khảo sát và xác định quy mô, thiết kế sơ đồ tổng quan (draw.io) và sơ đồ mặt bằng từng tầng (Visio), lựa chọn thiết bị, dự trù vật liệu và hoàn thiện báo cáo học phần.',
    challenges:
      'Phải cân đối giữa hiệu năng, khả năng tách luồng dữ liệu camera/người dùng và chi phí đầu tư (báo cáo chỉ ra chi phí cao hơn khoảng 3,5 lần so với thiết bị dân dụng). Giải pháp là tách vật lý bằng các Switch nhánh và ghi rõ yêu cầu kỹ thuật vận hành cùng hướng nâng cấp mở rộng (đường truyền dự phòng, lưu trữ Cloud/NAS).',
    outcome:
      'Đạt điểm 10/10 môn Mạng máy tính. Nắm chắc quy trình thiết kế và triển khai hệ thống mạng thực tế, cách chia nhánh/VLAN, PoE và sử dụng draw.io hiệu quả.',
    tech: ['MikroTik RB750Gr3', 'TP-Link TL-SG116E', 'TP-Link LS110P', 'TP-Link TL-SG1005P', 'NVR VIGI NVR1008H', '8 Camera IP', 'Wi-Fi 6 / CAT6', 'VLAN / Port Isolation', 'draw.io & Visio'],
    link: 'assets/project/network/MMT-TCT.docx',
    linkLabel: 'Mở báo cáo (.docx)'
  },
  {
    id: 'portfolio-lab',
    category: 'website',
    categoryLabel: 'Website',
    title: 'Website Portfolio cá nhân — Phong cách Phòng thí nghiệm',
    origin: 'Bài tập kết thúc học phần Thiết kế Web · 12/2026 · Hoàn thiện 100%',
    problem:
      'Xây dựng website portfolio cá nhân đáp ứng đầy đủ 8 khu vực và yêu cầu kỹ thuật bằng HTML5, CSS3 và JavaScript thuần (không framework), đồng thời thể hiện dấu ấn cá nhân rõ rệt thay vì giao diện mẫu chung chung.',
    features: [
      'Chủ đề sổ tay phòng thí nghiệm Vật lý tối giản: nền giấy kẻ ô ly, chế độ sáng/tối (lưu localStorage và tôn trọng prefers-color-scheme).',
      'Bố cục đáp ứng 390px / 768px / 1280px kết hợp cả CSS Flexbox và Grid, đảm bảo truy cập bằng bàn phím.',
      'Thanh kỹ năng dạng ống đo 5 vạch ghi rõ mức tự đánh giá kèm minh chứng thực tế.',
      'Lọc dự án theo nhóm và xem chi tiết bằng thẻ <dialog> gốc (đóng bằng nút ✕, phím Esc, click nền).',
      'Kiểm tra biểu mẫu liên hệ bằng JavaScript thuần kèm thông báo lỗi cụ thể tại từng trường và mô phỏng gửi dữ liệu rõ ràng.'
    ],
    contribution:
      'Thực hiện cá nhân từ lên ý tưởng concept, tổng hợp nội dung thật, dựng cấu trúc HTML5 ngữ nghĩa, tách module CSS/JS độc lập để dễ bảo trì và chuẩn bị phần trình bày phản biện.',
    challenges:
      'Quỹ thời gian gấp và yêu cầu phải giải thích được toàn bộ mã nguồn. Cách xử lý là chia mỗi chức năng thành một file JS thường riêng biệt (nạp qua script defer, không dùng ES module) kèm chú thích tiếng Việt ngắn gọn.',
    outcome:
      'Hiểu rõ cách tổ chức dự án web thuần, áp dụng ngữ nghĩa HTML5 chuẩn (dialog, landmarks, biểu mẫu tiếp cận) và quy trình kiểm thử giao diện đa màn hình.',
    tech: ['HTML5 ngữ nghĩa', 'CSS3 (Grid / Flexbox)', 'CSS Custom Properties', 'JavaScript thuần', 'Native <dialog>', 'localStorage'],
    link: 'https://github.com/LoraxVN/LoraxVN.github.io',
    linkLabel: 'Xem mã nguồn trên GitHub'
  }
];
