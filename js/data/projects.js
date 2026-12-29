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
    tech: ['Cisco', 'Wi-Fi 6', 'VLAN', 'Visio', 'Draw.io'],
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
    tech: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/LoraxVN/LoraxVN.github.io',
    linkLabel: 'Xem mã nguồn trên GitHub'
  },
  {
    id: 'css-bt7',
    category: 'website',
    categoryLabel: 'Website',
    title: 'Trang danh sách sản phẩm Responsive — Lẩu Gà Bác Tâm',
    origin: 'Bài tập thực hành CSS (BT7) — Học phần Thiết kế Web · Hoàn thiện 100%',
    problem:
      'Xây dựng trang web hiển thị lưới 6 thẻ sản phẩm (vật phẩm game) hoàn toàn bằng HTML5 ngữ nghĩa và CSS3 thuần, đáp ứng 3 ngưỡng màn hình (<600px, 600px–1024px, >=1024px), hiển thị đúng 2 dòng mô tả ban đầu và không phát sinh thanh cuộn ngang.',
    features: [
      'Cấu trúc HTML5 ngữ nghĩa tối ưu (header, nav, main, section, article, figure), hạn chế lạm dụng class không cần thiết.',
      'Thanh đầu trang dùng Flexbox bố trí logo và menu điều hướng linh hoạt, tự xuống dòng khi hẹp.',
      'Lưới sản phẩm dùng CSS Grid tự đổi số cột theo màn hình (3 cột trên máy tính, 2 cột trên máy tính bảng, 1 cột trên điện thoại) cùng cỡ chữ tiêu đề/nội dung linh hoạt.',
      'Ảnh sản phẩm co giãn đúng tỷ lệ gốc, không bị cắt méo hay tràn khung.',
      'Hiệu ứng hover mượt (300ms ease-out): nâng thẻ lên 5px, phóng to ảnh 1.3x, đổi viền đỏ kèm bóng đổ và mở rộng hiển thị đầy đủ phần mô tả.'
    ],
    contribution:
      'Thực hiện cá nhân toàn bộ: lên bố cục HTML5, viết stylesheet CSS3 thuần kèm chú thích tiếng Việt, chuẩn bị hình ảnh sản phẩm và kiểm thử hiển thị trên các breakpoint quy định.',
    challenges:
      'Cần cắt đoạn mô tả đúng 2 dòng ổn định trên nhiều trình duyệt nhưng vẫn mở rộng toàn bộ nội dung khi rê chuột mà không làm giật bố cục lưới. Giải pháp là giới hạn max-height: 3em (theo line-height: 1.5) kết hợp pseudo-element ::after giữ chỗ khi phần mô tả chuyển sang position: absolute lúc hover.',
    outcome:
      'Nắm vững cách kết hợp Flexbox và CSS Grid trong bố cục đáp ứng, xử lý tỷ lệ hình ảnh, media queries đa ngưỡng và chuyển động CSS mượt mà.',
    tech: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Responsive'],
    link: 'assets/project/css-bt7/index.html',
    linkLabel: 'Mở trang demo'
  }
];
