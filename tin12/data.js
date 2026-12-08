// Đề Cương & Bộ Ôn Tập Cuối HK1 • Tin học 12 (ICT — Bài 1 đến Bài 12)
// Trường THPT Nguyễn Hữu Cảnh (Đồng Nai) • Tổ 1
window.TIN12_CK1 = {
  meta: {
    subject: "Tin học 12 (Định hướng ICT)",
    school: "THPT Nguyễn Hữu Cảnh • Đồng Nai",
    group: "Tổ 1",
    scope: "SGK Kết nối tri thức • Bài 1 – Bài 12 (Năm học 2026–2027)",
    duration_min: 45
  },
  categories: [
    { id: "cd1", label: "Chủ đề 1 • Trí tuệ nhân tạo (Bài 1–2)", short: "Bài 1–2: AI", color: "#0284c7", emoji: "🤖" },
    { id: "cd2", label: "Chủ đề 2 • Mạng máy tính & LAN (Bài 3–5)", short: "Bài 3–5: Mạng & LAN", color: "#7c3aed", emoji: "🌐" },
    { id: "cd3", label: "Chủ đề 3 • Đạo đức & Văn hóa số (Bài 6)", short: "Bài 6: Văn hóa số", color: "#059669", emoji: "🛡️" },
    { id: "cd4", label: "Chủ đề 4 • Tạo trang web HTML (Bài 7–12)", short: "Bài 7–12: HTML", color: "#d97706", emoji: "💻" }
  ],
  outline: {
    matrix: [
      { part: "Phần I", type: "Trắc nghiệm nhiều lựa chọn (4 phương án chọn 1)", count: "12 câu (0,25đ/câu)", score: "3,0 điểm", focus: "Nhận biết & Thông hiểu" },
      { part: "Phần II", type: "Trắc nghiệm Đúng/Sai (4 ý a, b, c, d mỗi câu)", count: "4 câu (16 ý lệnh)", score: "4,0 điểm", focus: "Nhận biết, Thông hiểu & Vận dụng" },
      { part: "Phần III", type: "Tự luận (Viết mã, sửa lỗi HTML, xử lí tình huống)", count: "2 – 3 câu", score: "3,0 điểm", focus: "Thông hiểu & Vận dụng" },
      { part: "Tổng", type: "Toàn bộ đề kiểm tra (45 phút)", count: "18 – 19 câu", score: "10,0 điểm", focus: "40% Biết – 30% Hiểu – 30% Vận dụng" }
    ],
    tfRule: "Mỗi câu Đúng/Sai tối đa 1,0 điểm: đúng 1 ý = 0,25đ; đúng 2 ý = 0,50đ; đúng 3 ý = 0,75đ; đúng cả 4 ý = 1,00đ.",
    topics: [
      {
        cat: "cd1",
        title: "1. Chủ đề 1: Máy tính và xã hội tri thức – Trí tuệ nhân tạo (Bài 1 – Bài 2)",
        levels: [
          { lv: "Nhận biết", text: "Nêu khái niệm AI và 5 đặc trưng cơ bản: khả năng học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề. Phân biệt AI hẹp/yếu (nhiệm vụ cụ thể) và AI tổng quát/mạnh – AGI (toàn diện như con người)." },
          { lv: "Thông hiểu", text: "Phân tích và nêu ví dụ các lĩnh vực: Thị giác máy tính (nhận diện khuôn mặt, vật thể qua camera), Xử lí ngôn ngữ tự nhiên & Nhận dạng tiếng nói (Siri, Google Assistant, dịch tự động), Học máy và Hệ chuyên gia (y tế, giáo dục, giao thông)." },
          { lv: "Vận dụng", text: "Nhận diện và đánh giá rủi ro đạo đức, pháp luật, xã hội khi dùng AI thiếu kiểm soát: tin giả, Deepfake, xâm phạm riêng tư, lừa đảo trực tuyến, thiên vị dữ liệu, tác động tới việc làm." }
        ]
      },
      {
        cat: "cd2",
        title: "2. Chủ đề 2: Mạng máy tính và Internet (Bài 3 – Bài 5)",
        levels: [
          { lv: "Nhận biết", text: "Chức năng thiết bị mạng: Switch (kết nối thiết bị trong cùng mạng LAN), Router (kết nối các mạng khác nhau và định tuyến gói tin ra Internet), Access Point (mở rộng Wi-Fi không dây), Modem. Khái niệm địa chỉ IP và tên miền." },
          { lv: "Thông hiểu", text: "Vai trò bộ giao thức TCP/IP (TCP chia gói tin, đánh số thứ tự, kiểm tra lỗi, truyền tin cậy; IP định danh thiết bị duy nhất và định tuyến gói tin) và hệ thống phân giải tên miền DNS." },
          { lv: "Vận dụng", text: "Kết nối thiết bị vào mạng, chia sẻ thư mục/tệp và máy in trong LAN trên Windows; chọn đúng quyền truy cập: Read (chỉ xem/sao chép), Change (thay đổi/sửa/xóa), Full Control (toàn quyền) để bảo vệ dữ liệu gốc." }
        ]
      },
      {
        cat: "cd3",
        title: "3. Chủ đề 3: Đạo đức, pháp luật và văn hóa trong môi trường số (Bài 6)",
        levels: [
          { lv: "Nhận biết & Thông hiểu", text: "Các biểu hiện của tính nhân văn khi giao tiếp, ứng xử trên không gian mạng: tôn trọng sự khác biệt, đồng cảm, lịch sự, hỗ trợ người khác, tôn trọng quyền riêng tư." },
          { lv: "Vận dụng", text: "Đánh giá hành vi đúng/sai và đề xuất ứng xử văn minh, tuân thủ pháp luật trước tình huống trên mạng xã hội: kiểm chứng thông tin, không phát tán tin giả, không công khai tin nhắn riêng tư hay công kích người khác." }
        ]
      },
      {
        cat: "cd4",
        title: "4. Chủ đề 4: Tạo trang web bằng HTML (Bài 7 – Bài 12)",
        levels: [
          { lv: "Bài 7–8 (Cấu trúc & Chữ)", text: "<html>, <head>, <title>, <body>; tiêu đề <h1>..<h6>, đoạn văn <p>, ngắt dòng <br>; định dạng <strong> (in đậm quan trọng), <em> (in nghiêng nhấn mạnh), <mark> (tô sáng), <sub>, <sup>." },
          { lv: "Bài 9 (Danh sách & Bảng)", text: "<ul> (không thứ tự), <ol type=\"A|1|I\" start=\"...\">, <li>; bảng <table>, <tr>, <th>, <td>; gộp ô ngang colspan=\"n\" và gộp ô dọc rowspan=\"n\"." },
          { lv: "Bài 10–11 (Liên kết & Media)", text: "<a href=\"...\" target=\"_blank\">, đường dẫn tương đối/tuyệt đối, liên kết nội bộ href=\"#ten-id\"; ảnh <img src=\"...\" alt=\"...\" width=\"...\">; âm thanh/video <audio src=\"...\" controls> và <video src=\"...\" controls>." },
          { lv: "Bài 12 (Biểu mẫu Form)", text: "<form>, <label for=\"...\">, <input> với type=\"text\", \"password\", \"radio\" (cùng name chọn 1), \"checkbox\" (chọn nhiều), \"submit\"; ngoài ra có <textarea> và <select>." }
        ]
      }
    ],
    htmlTable: [
      { group: "Cấu trúc cơ bản", tags: "<html>, <head>, <title>, <body>", note: "<html> là phần tử gốc; <title> đặt tiêu đề trên tab trình duyệt; <body> chứa toàn bộ nội dung hiển thị." },
      { group: "Định dạng chữ", tags: "<h1>..<h6>, <p>, <br>, <strong>, <em>, <mark>", note: "<strong> hiển thị in đậm (quan trọng); <em> hiển thị in nghiêng (nhấn mạnh), KHÔNG phải gạch chân." },
      { group: "Danh sách", tags: "<ul>, <ol type=\"...\">, <li>", note: "<ul> dấu đầu dòng; <ol type=\"A\"> đánh A, B, C...; <ol start=\"3\"> bắt đầu từ số 3." },
      { group: "Bảng biểu", tags: "<table>, <tr>, <th>, <td>, colspan, rowspan", note: "<th> in đậm & căn giữa; colspan gộp ô ngang (cùng hàng); rowspan gộp ô dọc (cùng cột)." },
      { group: "Liên kết", tags: "<a href=\"...\" target=\"_blank\">", note: "target=\"_blank\" mở tab mới; href=\"#id\" nhảy đến thẻ có thuộc tính id tương ứng trong cùng trang." },
      { group: "Hình ảnh", tags: "<img src=\"...\" alt=\"...\" width=\"...\">", note: "Thẻ đơn (không cần thẻ đóng); alt hiện chữ thay thế khi ảnh lỗi và hỗ trợ trình đọc màn hình." },
      { group: "Âm thanh, Video", tags: "<audio src=\"...\" controls> / <video src=\"...\" controls>", note: "Bắt buộc có thuộc tính controls để hiển thị nút phát, tạm dừng, âm lượng." },
      { group: "Biểu mẫu (Form)", tags: "<form>, <input type=\"text|radio|checkbox|submit\">", note: "radio: chỉ chọn 1 phương án (cùng name); checkbox: chọn nhiều phương án cùng lúc." },
      { group: "Nhãn & Nhập liệu", tags: "<label for=\"...\">, <textarea>, <select>", note: "<textarea> nhập văn bản nhiều dòng (góp ý); <select> tạo danh sách thả xuống." }
    ],
    essayGuides: [
      { name: "Dạng 1 – Viết mã nguồn HTML theo yêu cầu thực tế (Vận dụng)", desc: "Viết bảng thông tin có gộp ô colspan/rowspan; hoặc viết Form đăng kí câu lạc bộ/khảo sát gồm text, radio, checkbox, textarea, submit." },
      { name: "Dạng 2 – Đọc hiểu, dự đoán hiển thị & sửa lỗi HTML (Thông hiểu)", desc: "Phát hiện lỗi thiếu controls ở <video>, dùng nhầm checkbox thay radio, sai đường dẫn tương đối <img>, thiếu thẻ đóng </tr> hoặc </a>." },
      { name: "Dạng 3 – Xử lí tình huống Mạng máy tính, AI & Văn hóa số (Thông hiểu – Vận dụng)", desc: "Chọn Switch/Router/Access Point cho phòng máy/gia đình; phân quyền chia sẻ thư mục Read/Change/Full Control; ứng xử văn minh với tin giả & riêng tư." }
    ],
    tips: [
      "Phân bổ thời gian: 10–12 phút cho Phần I (12 TN), 15–18 phút cho Phần II (4 Đúng/Sai) và 15–18 phút cho Phần III (Tự luận).",
      "Tránh bẫy: Switch (LAN) vs Router (liên mạng); TCP (đảm bảo gói tin đầy đủ/đúng thứ tự) vs IP (định danh địa chỉ); <em> (nghiêng) vs <strong> (đậm); radio (chọn 1) vs checkbox (chọn nhiều).",
      "Trình bày code HTML: Viết rõ cặp thẻ mở/đóng (trừ thẻ đơn <br>, <img>, <input>), đặt giá trị thuộc tính trong ngoặc kép (vd: colspan=\"2\"), thụt đầu dòng mạch lạc."
    ]
  },
  flashcards: [
    { id: "tf1", cat: "cd1", front: "5 đặc trưng cơ bản của AI là gì?", back: "Học, suy luận, nhận thức, hiểu ngôn ngữ và giải quyết vấn đề." },
    { id: "tf2", cat: "cd1", front: "Phân biệt AI hẹp (yếu) và AGI (mạnh)?", back: "AI hẹp chỉ giải quyết một/vài nhiệm vụ cụ thể (vd: lọc thư rác, nhận diện mặt); AGI có trí tuệ toàn diện như con người ở mọi lĩnh vực." },
    { id: "tf3", cat: "cd1", front: "Trợ lí ảo Siri, Google Assistant ứng dụng lĩnh vực AI nào?", back: "Xử lí ngôn ngữ tự nhiên (NLP) và Nhận dạng tiếng nói." },
    { id: "tf4", cat: "cd1", front: "Các rủi ro phổ biến khi AI bị lạm dụng thiếu kiểm soát?", back: "Tin giả, Deepfake giả mạo khuôn mặt/giọng nói, lừa đảo trực tuyến, lộ dữ liệu riêng tư, thiên vị dữ liệu và thay thế một số việc làm." },
    { id: "tf5", cat: "cd2", front: "Phân biệt Switch và Router?", back: "Switch kết nối các máy tính/thiết bị trong CÙNG một mạng LAN; Router kết nối các mạng khác nhau và định tuyến gói tin ra Internet." },
    { id: "tf6", cat: "cd2", front: "Chức năng của Access Point (AP)?", back: "Thu phát sóng Wi-Fi để mở rộng vùng kết nối không dây cho điện thoại, laptop vào mạng." },
    { id: "tf7", cat: "cd2", front: "Vai trò của giao thức TCP vs IP?", back: "TCP: chia nhỏ dữ liệu thành gói tin, đánh số thứ tự, kiểm tra lỗi và gửi lại nếu mất. IP: gán địa chỉ định danh thiết bị và định tuyến đường đi cho gói tin." },
    { id: "tf8", cat: "cd2", front: "Hệ thống DNS làm nhiệm vụ gì?", back: "Phân giải tên miền dễ nhớ (vd: vnexpress.net) sang địa chỉ IP số để trình duyệt tìm đúng máy chủ." },
    { id: "tf9", cat: "cd2", front: "Phân biệt quyền Read, Change và Full Control khi chia sẻ thư mục LAN?", back: "Read: chỉ xem và sao chép; Change: xem, thêm, sửa, xóa tệp; Full Control: toàn quyền kể cả phân quyền cho người khác." },
    { id: "tf10", cat: "cd2", front: "Muốn giáo viên gửi tài liệu tham khảo cho học sinh xem/tải về mà không sửa hay xóa nhầm bản gốc, chọn quyền nào?", back: "Chọn quyền Read (chỉ đọc)." },
    { id: "tf11", cat: "cd3", front: "5 biểu hiện của tính nhân văn trên không gian mạng?", back: "Tôn trọng sự khác biệt, đồng cảm, lịch sự, sẵn sàng hỗ trợ người khác và tôn trọng quyền riêng tư." },
    { id: "tf12", cat: "cd3", front: "Thấy tin giật gân chưa rõ nguồn gốc trên mạng xã hội nên làm gì?", back: "Kiểm chứng từ báo chí/cổng thông tin chính thống trước; tuyệt đối không chia sẻ hay bình luận kích động tin giả." },
    { id: "tf13", cat: "cd4", front: "4 thẻ cấu trúc bắt buộc cơ bản của 1 trang HTML?", back: "<html> (phần tử gốc), <head> (thông tin đầu trang), <title> (tên trên tab trình duyệt), <body> (nội dung hiển thị)." },
    { id: "tf14", cat: "cd4", front: "Thẻ <strong> và <em> hiển thị mặc định ra sao?", back: "<strong>: chữ in ĐẬM (quan trọng); <em>: chữ in NGHIÊNG (nhấn mạnh) — KHÔNG phải gạch chân!" },
    { id: "tf15", cat: "cd4", front: "Sự khác nhau giữa <ol type=\"A\" start=\"3\"> và <ul>?", back: "<ul> tạo danh sách chấm tròn không thứ tự; <ol type=\"A\" start=\"3\"> đánh thứ tự chữ cái hoa bắt đầu từ mục thứ 3 (C, D, E...)." },
    { id: "tf16", cat: "cd4", front: "Phân biệt colspan và rowspan trong thẻ <table>?", back: "colspan=\"n\": gộp n ô theo chiều NGANG (cùng 1 hàng); rowspan=\"n\": gộp n ô theo chiều DỌC (cùng 1 cột)." },
    { id: "tf17", cat: "cd4", front: "Thẻ <th> khác <td> ở điểm nào?", back: "<th> là ô tiêu đề bảng (mặc định chữ in đậm và căn giữa); <td> là ô dữ liệu thông thường (chữ thường, căn trái)." },
    { id: "tf18", cat: "cd4", front: "Cách tạo liên kết mở sang tab mới và liên kết nhảy trong cùng trang?", back: "Mở tab mới: <a href=\"...\" target=\"_blank\">. Nhảy nội bộ: gán id=\"muc1\" ở thẻ đích rồi dùng <a href=\"#muc1\">." },
    { id: "tf19", cat: "cd4", front: "Ý nghĩa của thuộc tính alt trong thẻ <img>?", back: "Hiển thị văn bản thay thế khi ảnh bị lỗi đường dẫn và giúp trình đọc màn hình đọc nội dung cho người khiếm thị." },
    { id: "tf20", cat: "cd4", front: "Tại sao chèn <video src=\"clip.mp4\"> mà trên web chỉ hiện khung ảnh tĩnh, không bấm xem được?", back: "Do thiếu thuộc tính controls! Phải viết <video src=\"clip.mp4\" controls> để hiện nút phát/tạm dừng/âm lượng." },
    { id: "tf21", cat: "cd4", front: "Kể tên 4 thẻ ĐƠN phổ biến trong HTML Bài 7–12?", back: "<br>, <hr>, <img>, <input> (không có thẻ đóng)." },
    { id: "tf22", cat: "cd4", front: "Để nhóm các nút radio chỉ chọn ĐÚNG 1 phương án (vd: Nam / Nữ), cần lưu ý gì?", back: "Tất cả <input type=\"radio\"> trong cùng nhóm PHẢI có giá trị thuộc tính name GIỐNG NHAU!" },
    { id: "tf23", cat: "cd4", front: "Khi nào dùng <input type=\"checkbox\"> thay cho radio?", back: "Khi người dùng được phép chọn NHIỀU phương án cùng lúc (vd: chọn nhiều sở thích, nhiều môn đăng kí)." },
    { id: "tf24", cat: "cd4", front: "Khi cần nhập đoạn góp ý nhiều dòng trong Form thì dùng thẻ gì?", back: "Dùng cặp thẻ <textarea>...</textarea> (khác với <input type=\"text\"> chỉ nhập 1 dòng)." }
  ],
  mc: [
    // --- Chủ đề 1: AI (12 câu) ---
    {
      id: "tin_mc1", cat: "cd1", level: "Nhận biết",
      question: "Đặc trưng nào sau đây KHÔNG nằm trong 5 đặc trưng cơ bản của Trí tuệ nhân tạo (AI)?",
      options: ["Khả năng học.", "Khả năng suy luận.", "Khả năng cảm nhận sinh học như tế bào sống.", "Khả năng hiểu ngôn ngữ."],
      answer: 2,
      explanation: "5 đặc trưng cơ bản của AI gồm: khả năng học, suy luận, nhận thức, hiểu ngôn ngữ và giải quyết vấn đề.",
      tip: "AI xử lí dữ liệu & thuật toán, không có cảm nhận sinh học."
    },
    {
      id: "tin_mc2", cat: "cd1", level: "Nhận biết",
      question: "Loại trí tuệ nhân tạo được thiết kế để giải quyết tốt một nhiệm vụ cụ thể (như nhận diện biển số xe, lọc thư rác, chơi cờ) được gọi là:",
      options: ["AI tổng quát (AGI).", "AI hẹp / AI yếu (ANI).", "Siêu trí tuệ nhân tạo.", "Hệ quản trị tri thức."],
      answer: 1,
      explanation: "AI hẹp (AI yếu) chuyên thực hiện một hoặc một số tác vụ cụ thể theo dữ liệu huấn luyện."
    },
    {
      id: "tin_mc3", cat: "cd1", level: "Nhận biết",
      question: "Khái niệm AI tổng quát (AGI – Artificial General Intelligence) dùng để chỉ loại AI có đặc điểm nào?",
      options: [
        "Chỉ dịch được văn bản tiếng Anh sang tiếng Việt.",
        "Có khả năng tự học, suy luận và xử lí đa dạng mọi lĩnh vực tương đương trí tuệ toàn diện của con người.",
        "Chỉ chạy được trên siêu máy tính lượng tử.",
        "Không cần bất kỳ dữ liệu hay thuật toán nào."
      ],
      answer: 1,
      explanation: "AGI (AI mạnh/tổng quát) hướng tới trí tuệ linh hoạt toàn diện như con người trên nhiều nhiệm vụ."
    },
    {
      id: "tin_mc4", cat: "cd1", level: "Thông hiểu",
      question: "Hệ thống camera giao thông tự động phát hiện người không đội mũ bảo hiểm và nhận diện biển số xe là ứng dụng nổi bật của lĩnh vực AI nào?",
      options: ["Thị giác máy tính (Computer Vision).", "Xử lí ngôn ngữ tự nhiên (NLP).", "Hệ thống cơ sở dữ liệu quan hệ.", "Giao thức định tuyến mạng."],
      answer: 0,
      explanation: "Thị giác máy tính giúp máy tính trích xuất, nhận diện và phân tích thông tin từ hình ảnh và video."
    },
    {
      id: "tin_mc5", cat: "cd1", level: "Thông hiểu",
      question: "Trợ lí ảo Siri, Google Assistant nghe hiểu câu lệnh bằng giọng nói và trả lời người dùng là ứng dụng kết hợp của:",
      options: [
        "Thiết kế đồ họa 3D và mạng LAN.",
        "Nhận dạng tiếng nói và Xử lí ngôn ngữ tự nhiên (NLP).",
        "Chỉ mỗi Thị giác máy tính.",
        "Phần cứng Switch và Router."
      ],
      answer: 1,
      explanation: "Chuyển giọng nói thành văn bản (Nhận dạng tiếng nói) và hiểu ý nghĩa câu hỏi (Xử lí ngôn ngữ tự nhiên)."
    },
    {
      id: "tin_mc6", cat: "cd1", level: "Thông hiểu",
      question: "Hệ thống hỗ trợ bác sĩ đọc phim chụp X-quang, phát hiện sớm khối u dựa trên kho dữ liệu bệnh án khổng lồ là ứng dụng của AI trong lĩnh vực:",
      options: ["Giao thông vận tải.", "Y tế và chăm sóc sức khỏe.", "Ngân hàng – thương mại điện tử.", "Sản xuất linh kiện cơ khí."],
      answer: 1,
      explanation: "AI trong y tế ứng dụng Học máy, Thị giác máy tính và Hệ chuyên gia để hỗ trợ chẩn đoán hình ảnh và điều trị."
    },
    {
      id: "tin_mc7", cat: "cd1", level: "Thông hiểu",
      question: "Hệ chuyên gia trong AI có đặc điểm nổi bật là:",
      options: [
        "chứa tri thức chuyên sâu của các chuyên gia và cơ chế suy diễn để đưa ra tư vấn/chẩn đoán trong một lĩnh vực hẹp.",
        "thay thế hoàn toàn mạng Internet toàn cầu.",
        "chỉ dùng để tạo video giải trí.",
        "không cần cơ sở tri thức."
      ],
      answer: 0,
      explanation: "Hệ chuyên gia gồm cơ sở tri thức chuyên ngành + động cơ suy diễn giúp tư vấn như chuyên gia."
    },
    {
      id: "tin_mc8", cat: "cd1", level: "Vận dụng", trap: true,
      question: "Kẻ xấu sử dụng AI ghép khuôn mặt và giả lập giọng nói của người thân để gọi video lừa chuyển tiền khẩn cấp. Đây là rủi ro liên quan trực tiếp tới công nghệ nào?",
      options: ["Tường lửa mạng.", "Deepfake.", "DNS động.", "Siêu liên kết HTML."],
      answer: 1,
      explanation: "Deepfake dùng học sâu để tổng hợp khuôn mặt, biểu cảm và giọng nói giả mạo cực giống thật nhằm lừa đảo hoặc bôi nhọ."
    },
    {
      id: "tin_mc9", cat: "cd1", level: "Vận dụng",
      question: "Một mô hình AI tuyển dụng nhân sự vô tình đánh giá ứng viên nữ thấp điểm hơn ứng viên nam do dữ liệu lịch sử đầu vào mất cân bằng. Đây là cảnh báo về rủi ro nào?",
      options: ["Thiên vị dữ liệu (Data bias).", "Thiếu băng thông mạng.", "Lỗi phân giải DNS.", "Mất gói tin TCP."],
      answer: 0,
      explanation: "Nếu dữ liệu huấn luyện có định kiến hoặc thiếu đại diện, AI sẽ học và khuếch đại sự thiên vị đó."
    },
    {
      id: "tin_mc10", cat: "cd1", level: "Vận dụng",
      question: "Hành vi đưa toàn bộ hồ sơ bệnh án kèm số CCCD thật của bệnh nhân lên một công cụ AI công cộng chưa được bảo mật có nguy cơ nghiêm trọng nhất là:",
      options: [
        "làm tăng tốc độ mạng LAN.",
        "xâm phạm quyền riêng tư và rò rỉ dữ liệu cá nhân nhạy cảm.",
        "làm hỏng thẻ <video> trên trình duyệt.",
        "làm Switch ngừng truyền dữ liệu."
      ],
      answer: 1,
      explanation: "Dữ liệu đưa lên chatbot công cộng có thể bị lưu lại hoặc khai thác lại → xâm phạm bí mật cá nhân."
    },
    {
      id: "tin_mc11", cat: "cd1", level: "Thông hiểu",
      question: "Trong giáo dục, ứng dụng AI cá nhân hóa lộ trình học tập (gợi ý bài tập phù hợp trình độ từng học sinh) dựa trên phân tích kết quả làm bài là ứng dụng tiêu biểu của:",
      options: ["Học máy (Machine Learning).", "Cáp quang biển.", "Biểu mẫu HTML.", "Cáp xoắn đôi UTP."],
      answer: 0,
      explanation: "Học máy giúp hệ thống tự rút ra mẫu từ dữ liệu lịch sử làm bài của học sinh để gợi ý nội dung phù hợp."
    },
    {
      id: "tin_mc12", cat: "cd1", level: "Vận dụng",
      question: "Nhận định nào sau đây phản ánh ĐÚNG và ĐẦY ĐỦ nhất về tác động của AI tới thị trường việc làm?",
      options: [
        "AI khiến 100% con người thất nghiệp hoàn toàn trong 1 năm tới.",
        "AI không hề ảnh hưởng tới bất kỳ ngành nghề nào.",
        "AI tự động hóa các công việc lặp đi lặp lại nhưng đồng thời tạo ra nhiều nghề nghiệp mới đòi hỏi kĩ năng số và phối hợp cùng AI.",
        "Chỉ những lập trình viên mới chịu tác động của AI."
      ],
      answer: 2,
      explanation: "AI làm giảm nhu cầu một số việc làm giản đơn lặp lại, nhưng mở ra nhiều công việc mới giá trị cao hơn."
    },

    // --- Chủ đề 2: Mạng & LAN (12 câu) ---
    {
      id: "tin_mc13", cat: "cd2", level: "Nhận biết", trap: true,
      question: "Thiết bị mạng nào có chức năng chính là kết nối các máy tính, máy in trong CÙNG một mạng cục bộ (LAN) và chuyển khung dữ liệu tới đúng cổng thiết bị đích?",
      options: ["Router.", "Switch.", "Modem quay số.", "Tên miền DNS."],
      answer: 1,
      explanation: "Switch kết nối các thiết bị trong cùng một mạng LAN; còn Router dùng để kết nối các mạng khác nhau và định tuyến ra Internet."
    },
    {
      id: "tin_mc14", cat: "cd2", level: "Nhận biết", trap: true,
      question: "Thiết bị mạng nào dùng để kết nối các mạng LAN khác nhau và định tuyến gói tin tìm đường đi tối ưu ra mạng Internet?",
      options: ["Router.", "Switch.", "Hub chia điện.", "Cáp HDMI."],
      answer: 0,
      explanation: "Router (bộ định tuyến) làm việc ở tầng mạng (dựa vào địa chỉ IP) để nối liên mạng và định tuyến gói tin."
    },
    {
      id: "tin_mc15", cat: "cd2", level: "Nhận biết",
      question: "Trong tòa nhà nhiều tầng, để mở rộng vùng phủ sóng Wi-Fi không dây cho điện thoại và laptop kết nối vào mạng có sẵn, người ta lắp đặt thêm thiết bị nào?",
      options: ["Access Point (AP).", "Máy in laser.", "Ổ cứng SSD rời.", "Màn hình cảm ứng."],
      answer: 0,
      explanation: "Access Point (điểm truy cập không dây) phát sóng Wi-Fi mở rộng kết nối không dây trong mạng LAN."
    },
    {
      id: "tin_mc16", cat: "cd2", level: "Nhận biết",
      question: "Địa chỉ IP dùng để làm gì trong mạng máy tính và Internet?",
      options: [
        "Định dạng chữ in đậm trên trang web.",
        "Định danh duy nhất mỗi thiết bị tham gia mạng để giao tiếp và định tuyến gói tin.",
        "Thay thế hoàn toàn phần cứng Switch.",
        "Tăng dung lượng RAM cho máy tính."
      ],
      answer: 1,
      explanation: "Mỗi thiết bị khi kết nối vào mạng được gán địa chỉ IP để xác định nguồn gửi và đích nhận gói tin."
    },
    {
      id: "tin_mc17", cat: "cd2", level: "Thông hiểu", trap: true,
      question: "Trong bộ giao thức TCP/IP, giao thức TCP đảm nhiệm vai trò chính nào sau đây?",
      options: [
        "Chỉ chuyển đổi tên miền sang địa chỉ IP.",
        "Chia dữ liệu thành các gói tin, đánh số thứ tự, kiểm tra lỗi và đảm bảo truyền tin tin cậy, đầy đủ tới đích.",
        "Phát sóng Wi-Fi cho điện thoại di động.",
        "Định danh vật lí card mạng MAC."
      ],
      answer: 1,
      explanation: "Phân biệt rõ: TCP bảo đảm truyền tin cậy (chia gói, đánh số, kiểm tra/gửi lại nếu mất); IP định danh và định tuyến đường đi gói tin."
    },
    {
      id: "tin_mc18", cat: "cd2", level: "Thông hiểu",
      question: "Khi gõ địa chỉ \"thptnguyenhucanh.edu.vn\" vào trình duyệt, hệ thống nào tự động dịch tên miền này thành địa chỉ IP của máy chủ web?",
      options: ["HTTP.", "DNS.", "USB.", "Switch."],
      answer: 1,
      explanation: "DNS (Domain Name System) là hệ thống phân giải tên miền thành địa chỉ IP số tương ứng."
    },
    {
      id: "tin_mc19", cat: "cd2", level: "Nhận biết",
      question: "Trong mạng máy tính, thiết bị Modem có chức năng chủ yếu là gì?",
      options: [
        "Biến đổi tín hiệu số từ máy tính/router thành tín hiệu tương thích đường truyền nhà mạng (và ngược lại).",
        "Lưu trữ mã nguồn HTML.",
        "In văn bản qua cổng USB.",
        "Dịch tự động tiếng Anh sang tiếng Việt."
      ],
      answer: 0,
      explanation: "Modem (Modulator–Demodulator) điều chế và giải điều chế tín hiệu giữa mạng nội bộ và đường truyền Internet của ISP."
    },
    {
      id: "tin_mc20", cat: "cd2", level: "Vận dụng", trap: true,
      question: "Giáo viên chia sẻ thư mục 'TaiLieuOnThi' trong mạng LAN phòng thực hành để học sinh xem và chép bài nhưng KHÔNG được phép sửa hoặc xóa tệp gốc. Giáo viên nên gán quyền nào?",
      options: ["Full Control.", "Change.", "Read.", "Write."],
      answer: 2,
      explanation: "Quyền Read chỉ cho phép xem và sao chép về máy; quyền Change cho phép sửa/xóa; Full Control cho phép toàn quyền kể cả đổi phân quyền."
    },
    {
      id: "tin_mc21", cat: "cd2", level: "Vận dụng",
      question: "Trong phần mềm nhóm thực hành mạng LAN trên Windows, nếu muốn các thành viên cùng nhóm có thể mở, chỉnh sửa và lưu trực tiếp báo cáo vào thư mục chung nhưng không được tự ý thay đổi quyền truy cập của người khác, cần cấp quyền nào?",
      options: ["Read.", "Change.", "Deny All.", "Full Control."],
      answer: 1,
      explanation: "Quyền Change cho phép đọc, thêm mới, chỉnh sửa và xóa tệp trong thư mục chia sẻ nhưng không cho phép thay đổi quyền hạn hệ thống như Full Control."
    },
    {
      id: "tin_mc22", cat: "cd2", level: "Vận dụng",
      question: "Một phòng máy chỉ có 1 máy in cắm trực tiếp qua USB vào máy chủ giáo viên. Để cả 30 máy học sinh trong cùng mạng LAN in được ra máy in này, thao tác đúng trên Windows là:",
      options: [
        "Mua thêm 30 dây USB nối dài cắm cùng lúc vào máy in.",
        "Bật chia sẻ máy in (Share this printer) trong Printer Properties trên máy giáo viên rồi kết nối tới máy in chia sẻ đó từ các máy học sinh.",
        "Gửi file ảnh qua Bluetooth tới màn hình máy in.",
        "Tắt kết nối mạng LAN của phòng máy."
      ],
      answer: 1,
      explanation: "Chia sẻ máy in qua mạng LAN giúp nhiều máy tính dùng chung một máy in vật lí tiết kiệm chi phí."
    },
    {
      id: "tin_mc23", cat: "cd2", level: "Thông hiểu",
      question: "Điều kiện bắt buộc để hai máy tính kết nối vào mạng LAN trường học có thể chia sẻ thư mục cho nhau ổn định mà không xung đột mạng là:",
      options: [
        "Hai máy phải đặt địa chỉ IP trùng nhau hoàn toàn.",
        "Cả hai máy kết nối cùng mạng LAN, bật Network Discovery / File Sharing và được cấu hình phân quyền thư mục phù hợp.",
        "Phải dùng trình duyệt web đọc file hệ thống.",
        "Phải tháo dây mạng LAN ra khỏi Switch."
      ],
      answer: 1,
      explanation: "Các máy trong cùng mạng LAN phải có IP khác nhau (không trùng), bật chia sẻ tệp và đặt quyền Read/Change hợp lí."
    },
    {
      id: "tin_mc24", cat: "cd2", level: "Vận dụng",
      question: "Vì sao địa chỉ IPv4 dạng số (vd: 172.217.24.78) ít khi được người dùng gõ trực tiếp mà thay bằng tên miền (vd: google.com)?",
      options: [
        "Vì trình duyệt không hiểu địa chỉ IP.",
        "Vì tên miền dễ nhớ, có ý nghĩa gắn với thương hiệu và được DNS tự động ánh xạ sang địa chỉ IP.",
        "Vì tên miền miễn phí băng thông Internet.",
        "Vì địa chỉ IP chỉ dùng được trong 1 phút."
      ],
      answer: 1,
      explanation: "Tên miền giúp con người dễ ghi nhớ và DNS lo việc dịch sang IP giúp máy tính định tuyến."
    },

    // --- Chủ đề 3: Đạo đức, pháp luật & văn hóa số (6 câu) ---
    {
      id: "tin_mc25", cat: "cd3", level: "Nhận biết",
      question: "Biểu hiện nào sau đây thể hiện TÍNH NHÂN VĂN khi giao tiếp, ứng xử trong không gian mạng?",
      options: [
        "Mỉa mai ngoại hình người khác trong phần bình luận.",
        "Tôn trọng sự khác biệt, lắng nghe đồng cảm, lịch sự và hỗ trợ người khác khi cần.",
        "Chụp màn hình tin nhắn riêng tư của bạn bè để đăng công khai câu view.",
        "Lập tài khoản ảo công kích thầy cô, bạn bè."
      ],
      answer: 1,
      explanation: "Tính nhân văn trên mạng thể hiện qua sự tôn trọng, đồng cảm, lịch sự, giúp đỡ và bảo vệ quyền riêng tư của người khác."
    },
    {
      id: "tin_mc26", cat: "cd3", level: "Thông hiểu",
      question: "Vì sao không nên chụp màn hình đoạn chat riêng tư giữa hai người rồi đăng lên mạng xã hội khi chưa có sự đồng ý?",
      options: [
        "Vì ảnh chụp màn hình bị mờ chữ.",
        "Vì xâm phạm nghiêm trọng quyền riêng tư, bí mật đời tư cá nhân và có thể vi phạm pháp luật.",
        "Vì trình duyệt không mở được file PNG.",
        "Vì làm tốn dung lượng pin điện thoại."
      ],
      answer: 1,
      explanation: "Thư tín, tin nhắn cá nhân thuộc quyền bất khả xâm phạm về bí mật đời tư theo Hiến pháp & Luật An ninh mạng."
    },
    {
      id: "tin_mc27", cat: "cd3", level: "Vận dụng",
      question: "Khi vô tình bắt gặp một bài viết giật gân chưa rõ thực hư về dịch bệnh ở địa phương lan truyền nhanh trên mạng xã hội, hành động ĐÚNG ĐẮN nhất là:",
      options: [
        "Chia sẻ ngay về trang cá nhân kèm dòng chữ 'nghe đồn thế'.",
        "Kiểm chứng từ nguồn chính thống (báo chí, cơ quan y tế/nhà nước); nếu là tin giả thì không chia sẻ và có thể báo cáo vi phạm.",
        "Bình luận thêm chi tiết bịa đặt cho hấp dẫn.",
        "Gửi hàng loạt vào các nhóm chat lớp để hù dọa bạn bè."
      ],
      answer: 1,
      explanation: "Kiểm chứng thông tin trước khi chia sẻ giúp ngăn chặn tin giả (fake news) và tránh bị xử phạt theo quy định pháp luật."
    },
    {
      id: "tin_mc28", cat: "cd3", level: "Vận dụng",
      question: "Khi thấy một người bạn bị nhiều tài khoản lạ bình luận xúc phạm, bắt nạt trực tuyến trên nhóm lớp, em nên làm gì?",
      options: [
        "Hùa theo bình luận chê bai cho vui.",
        "Lên tiếng lịch sự phản đối hành vi bắt nạt, an ủi động viên bạn, chụp lưu bằng chứng và báo cho giáo viên/người lớn hỗ trợ.",
        "Cười nhạo bạn vì yếu đuối.",
        "Đăng thêm địa chỉ nhà riêng của bạn lên mạng."
      ],
      answer: 1,
      explanation: "Ứng xử nhân văn là biết bảo vệ nạn nhân bắt nạt mạng, không hùa theo đám đông và nhờ sự can thiệp kịp thời."
    },
    {
      id: "tin_mc29", cat: "cd3", level: "Thông hiểu",
      question: "Hành động sao chép bài viết nghiên cứu hoặc phần mềm bản quyền của người khác rồi xóa tên tác giả, ghi tên mình để dự thi là vi phạm điều gì?",
      options: [
        "Vi phạm quyền tác giả và sở hữu trí tuệ trong môi trường số.",
        "Tôn trọng sự khác biệt.",
        "Thực hiện giao thức DNS.",
        "Phân quyền Read trong mạng LAN."
      ],
      answer: 0,
      explanation: "Tôn trọng bản quyền và ghi rõ nguồn trích dẫn là chuẩn mực đạo đức và pháp luật trên môi trường số."
    },
    {
      id: "tin_mc30", cat: "cd3", level: "Vận dụng",
      question: "Trước một ý kiến trái chiều với mình về sở thích âm nhạc trên diễn đàn trực tuyến, cách phản hồi văn minh nhất là:",
      options: [
        "Dùng lời lẽ thô tục xúc phạm người viết.",
        "Tôn trọng quan điểm cá nhân khác biệt, trao đổi nhẹ nhàng trên tinh thần xây dựng.",
        "Kêu gọi bạn bè vào báo cáo khóa tài khoản người đó.",
        "Tìm ảnh riêng tư của họ để chế giễu."
      ],
      answer: 1,
      explanation: "Tôn trọng sự khác biệt khi thảo luận giúp giữ môi trường mạng lành mạnh, văn minh."
    },

    // --- Chủ đề 4: HTML Bài 7–12 (18 câu) ---
    {
      id: "tin_mc31", cat: "cd4", level: "Nhận biết",
      question: "Trong tệp HTML chuẩn, cặp thẻ nào quy định tiêu đề hiển thị trên thanh tab của trình duyệt web?",
      options: ["<body>...</body>", "<head>...</head>", "<title>...</title>", "<h1>...</h1>"],
      answer: 2,
      explanation: "Thẻ <title> (đặt bên trong <head>) quy định tiêu đề xuất hiện trên tab của trình duyệt."
    },
    {
      id: "tin_mc32", cat: "cd4", level: "Nhận biết",
      question: "Toàn bộ nội dung văn bản, hình ảnh, bảng biểu, video hiển thị trực tiếp trong khung trang web nằm bên trong cặp thẻ nào?",
      options: ["<head>...</head>", "<title>...</title>", "<body>...</body>", "<meta>"],
      answer: 2,
      explanation: "Phần tử <body> chứa toàn bộ nội dung hiển thị cho người dùng trên trang web."
    },
    {
      id: "tin_mc33", cat: "cd4", level: "Nhận biết", trap: true,
      question: "Trên trình duyệt web, thẻ <em>...</em> mặc định hiển thị văn bản theo kiểu nào sau đây?",
      options: ["In đậm (bold).", "In nghiêng nhấn mạnh (italic).", "Gạch chân dưới chữ.", "Chữ cỡ lớn nhất như <h1>."],
      answer: 1,
      explanation: "CẨN THẬN BẪY! <em> (emphasized) hiển thị in NGHIÊNG (italic), KHÔNG phải gạch chân; còn <strong> hiển thị in ĐẬM."
    },
    {
      id: "tin_mc34", cat: "cd4", level: "Nhận biết",
      question: "Để viết công thức hóa học H₂O (số 2 hạ thấp xuống dưới) và lũy thừa x² (số 2 nâng lên trên) trong HTML, dùng lần lượt cặp thẻ nào?",
      options: ["<sup> và <sub>.", "<sub> và <sup>.", "<strong> và <em>.", "<mark> và <br>."],
      answer: 1,
      explanation: "<sub> = subscript (chỉ số dưới: H₂O); <sup> = superscript (chỉ số trên: x²)."
    },
    {
      id: "tin_mc35", cat: "cd4", level: "Nhận biết",
      question: "Thẻ nào sau đây là thẻ ĐƠN (không có thẻ đóng) dùng để ngắt xuống dòng trong cùng một đoạn văn?",
      options: ["<p>", "<br>", "<strong>", "<li>"],
      answer: 1,
      explanation: "<br> là thẻ đơn ngắt dòng ngay trong đoạn văn; <p>, <strong>, <li> đều có thẻ đóng."
    },
    {
      id: "tin_mc36", cat: "cd4", level: "Thông hiểu",
      question: "Đoạn mã HTML <ol type=\"A\" start=\"3\"><li>Toán</li><li>Tin</li></ol> hiển thị trên trình duyệt với ký hiệu đánh thứ tự nào?",
      options: ["1. Toán, 2. Tin", "A. Toán, B. Tin", "C. Toán, D. Tin", "III. Toán, IV. Tin"],
      answer: 2,
      explanation: "type=\"A\" là chữ cái in hoa (A, B, C, D...), start=\"3\" bắt đầu từ phần tử thứ 3 tức là chữ C → C. Toán, D. Tin!"
    },
    {
      id: "tin_mc37", cat: "cd4", level: "Nhận biết",
      question: "Trong tạo bảng HTML, thẻ nào dùng để khai báo MỘT HÀNG trong bảng?",
      options: ["<table>", "<tr>", "<th>", "<td>"],
      answer: 1,
      explanation: "<tr> = table row (hàng); <th> = ô tiêu đề (in đậm, căn giữa); <td> = ô dữ liệu."
    },
    {
      id: "tin_mc38", cat: "cd4", level: "Thông hiểu", trap: true,
      question: "Muốn gộp 3 ô liền nhau trên CÙNG MỘT HÀNG của bảng thành một ô tiêu đề lớn, ta dùng thuộc tính nào trong thẻ <th> hoặc <td>?",
      options: ["rowspan=\"3\"", "colspan=\"3\"", "cellpadding=\"3\"", "merge=\"3\""],
      answer: 1,
      explanation: "colspan=\"3\" gộp 3 cột liền nhau trên CÙNG 1 HÀNG (gộp ngang). rowspan=\"3\" là gộp 3 hàng theo chiều dọc."
    },
    {
      id: "tin_mc39", cat: "cd4", level: "Vận dụng",
      question: "Trong một bảng có 4 cột, hàng đầu tiên dùng <th colspan=\"4\">LỊCH ÔN TẬP TỔ 1</th>, hàng thứ hai muốn gộp 2 ô dọc ở cột đầu tiên (rowspan=\"2\") thì hàng thứ hai và hàng thứ ba lần lượt cần viết bao nhiêu thẻ <td>/<th>?",
      options: [
        "Hàng 2 viết 4 ô; Hàng 3 viết 4 ô.",
        "Hàng 2 viết 4 ô; Hàng 3 viết 3 ô (vì cột 1 đã bị rowspan ở hàng 2 chiếm chỗ).",
        "Hàng 2 viết 3 ô; Hàng 3 viết 4 ô.",
        "Hàng 2 viết 1 ô; Hàng 3 viết 1 ô."
      ],
      answer: 1,
      explanation: "Khi 1 ô ở hàng 2 có rowspan=\"2\", nó chiếm luôn 1 vị trí của hàng 3 nên hàng 3 chỉ viết (4 − 1) = 3 thẻ ô nữa!"
    },
    {
      id: "tin_mc40", cat: "cd4", level: "Nhận biết",
      question: "Thuộc tính nào đặt trong thẻ <a> để khi người dùng nhấp vào liên kết thì trang web mới mở ở một TAB TRÌNH DUYỆT MỚI?",
      options: ["href=\"_blank\"", "target=\"_blank\"", "newtab=\"true\"", "alt=\"_blank\""],
      answer: 1,
      explanation: "<a href=\"https://...\" target=\"_blank\">...</a> giúp mở liên kết trong tab/cửa sổ mới."
    },
    {
      id: "tin_mc41", cat: "cd4", level: "Thông hiểu",
      question: "Để tạo liên kết nội bộ giúp người dùng nhảy thẳng xuống mục <h2 id=\"phan-bai-tap\">Bài tập</h2> trên cùng trang web, thẻ <a> phải viết là:",
      options: [
        "<a href=\"phan-bai-tap\">Đi tới Bài tập</a>",
        "<a href=\"#phan-bai-tap\">Đi tới Bài tập</a>",
        "<a src=\"#phan-bai-tap\">Đi tới Bài tập</a>",
        "<a id=\"#phan-bai-tap\">Đi tới Bài tập</a>"
      ],
      answer: 1,
      explanation: "Liên kết tới phần tử có id trên cùng trang luôn dùng dấu # trước tên id: href=\"#ten-id\"."
    },
    {
      id: "tin_mc42", cat: "cd4", level: "Thông hiểu",
      question: "Thuộc tính alt trong thẻ <img src=\"img/so_do.png\" alt=\"Sơ đồ mạng LAN\"> có tác dụng gì?",
      options: [
        "Chỉnh chiều cao tối đa của ảnh.",
        "Cung cấp văn bản mô tả thay thế khi ảnh bị lỗi đường dẫn và hỗ trợ trình đọc màn hình cho người khiếm thị.",
        "Biến ảnh thành nút gửi Form.",
        "Tự động mở ảnh sang tab mới."
      ],
      answer: 1,
      explanation: "alt (alternative text) giúp hiển thị chữ mô tả nếu ảnh không tải được và tăng khả năng tiếp cận web."
    },
    {
      id: "tin_mc43", cat: "cd4", level: "Thông hiểu", trap: true,
      question: "Học sinh viết <video src=\"media/bai_giang.mp4\" width=\"500\"></video> nhưng khi mở trình duyệt chỉ thấy khung hình đầu tiên mà KHÔNG có nút phát, tạm dừng hay thanh tua. Nguyên nhân là thiếu thuộc tính nào?",
      options: ["alt", "controls", "target", "type"],
      answer: 1,
      explanation: "Thẻ <video> và <audio> bắt buộc phải thêm thuộc tính controls thì trình duyệt mới hiển thị thanh điều khiển phát/tạm dừng/âm lượng."
    },
    {
      id: "tin_mc44", cat: "cd4", level: "Nhận biết",
      question: "Khi thiết kế ô nhập mật khẩu trong biểu mẫu đăng nhập để các kí tự gõ vào được ẩn thành dấu chấm tròn, ta khai báo thẻ nào?",
      options: [
        "<input type=\"text\">",
        "<input type=\"password\">",
        "<input type=\"hidden\">",
        "<input type=\"radio\">"
      ],
      answer: 1,
      explanation: "<input type=\"password\"> che các kí tự người dùng gõ trên màn hình."
    },
    {
      id: "tin_mc45", cat: "cd4", level: "Thông hiểu", trap: true,
      question: "Trong biểu mẫu đăng kí thi thử, mục chọn Khối lớp chỉ được phép chọn DUY NHẤT một trong 3 lựa chọn (12A1, 12A2, 12A5). Cách viết đúng là:",
      options: [
        "Dùng 3 ô <input type=\"checkbox\" name=\"lop\">.",
        "Dùng 3 nút <input type=\"radio\"> có CÙNG giá trị thuộc tính name=\"lop\".",
        "Dùng 3 nút <input type=\"radio\"> nhưng đặt name khác nhau là lop1, lop2, lop3.",
        "Dùng 3 thẻ <textarea>."
      ],
      answer: 1,
      explanation: "Radio chỉ chọn được 1 khi tất cả các nút trong nhóm dùng CHUNG thuộc tính name! (Nếu đặt name khác nhau thì vẫn chọn cả 3 được — bẫy kinh điển!)."
    },
    {
      id: "tin_mc46", cat: "cd4", level: "Nhận biết",
      question: "Để cho phép học sinh chọn NHIỀU môn ôn thi yêu thích cùng một lúc (ví dụ chọn cả Toán, Sinh, Tin), nên dùng phần tử nhập liệu nào?",
      options: ["type=\"radio\"", "type=\"checkbox\"", "type=\"password\"", "type=\"submit\""],
      answer: 1,
      explanation: "Hộp kiểm checkbox cho phép tích chọn nhiều phương án độc lập cùng lúc."
    },
    {
      id: "tin_mc47", cat: "cd4", level: "Thông hiểu",
      question: "Tác dụng của thẻ <label for=\"hoten\">Họ và tên:</label> khi gắn đúng for=\"hoten\" trùng với id=\"hoten\" của ô <input> là:",
      options: [
        "Khi người dùng nhấp chuột vào chữ 'Họ và tên:' thì con trỏ nhập liệu tự động nhảy vào ô <input> tương ứng.",
        "Tự động gửi biểu mẫu lên máy chủ.",
        "Biến ô nhập thành ô mật khẩu.",
        "Gộp hai hàng trong bảng."
      ],
      answer: 0,
      explanation: "Thuộc tính for của <label> liên kết với id của <input>, tăng tiện lợi thao tác và hỗ trợ trợ năng."
    },
    {
      id: "tin_mc48", cat: "cd4", level: "Thông hiểu",
      question: "Khi biểu mẫu khảo sát cần một ô rộng cho phép học sinh gõ ý kiến góp ý dài nhiều dòng, ta sử dụng thẻ nào?",
      options: ["<input type=\"text\">", "<textarea>...</textarea>", "<select>...</select>", "<input type=\"submit\">"],
      answer: 1,
      explanation: "<textarea rows=\"4\" cols=\"40\">...</textarea> dùng để nhập văn bản nhiều dòng; còn <select> tạo danh sách chọn thả xuống."
    }
  ],
  tf: [
    {
      id: "tin_tf1",
      cat: "cd1",
      title: "Câu Đ/S 1 • Trí tuệ nhân tạo (AI), ứng dụng thực tế & cảnh báo rủi ro (Bài 1–2)",
      passage: "Một nhóm học sinh lớp 12 nghiên cứu đề tài ứng dụng AI hỗ trợ học tập và đời sống hiện đại. Xét tính đúng/sai của các phát biểu sau:",
      statements: [
        { key: "a", text: "Các hệ thống AI hiện nay phần lớn là AI hẹp (AI yếu), chuyên thực hiện xuất sắc một số nhiệm vụ cụ thể dựa trên dữ liệu đã học.", answer: true, explanation: "Đúng. Hầu hết AI ứng dụng hiện nay (dịch thuật, nhận diện ảnh, chatbot chuyên dụng) đều là AI hẹp." },
        { key: "b", text: "Công nghệ nhận diện khuôn mặt để điểm danh lớp học qua camera là ứng dụng thuộc lĩnh vực Thị giác máy tính.", answer: true, explanation: "Đúng. Thị giác máy tính xử lí, nhận dạng đối tượng từ hình ảnh/video." },
        { key: "c", text: "AI tổng quát (AGI) hiện đã phổ biến trên mọi điện thoại thông minh và hoàn toàn thay thế được tư duy đạo đức của con người.", answer: false, explanation: "Sai. AGI mới ở mức mục tiêu nghiên cứu dài hạn, chưa đạt tới mức toàn diện và không thể thay thế trách nhiệm đạo đức của con người." },
        { key: "d", text: "Việc sử dụng AI tạo video Deepfake mạo danh người khác để phát tán tin giả hay lừa đảo có thể gây hậu quả nghiêm trọng về pháp luật và xã hội.", answer: true, explanation: "Đúng. Đây là một trong những rủi ro lớn của AI khi thiếu kiểm soát." }
      ]
    },
    {
      id: "tin_tf2",
      cat: "cd2",
      title: "Câu Đ/S 2 • Thiết bị mạng & Giao thức TCP/IP, DNS (Bài 3–4)",
      passage: "Phòng thực hành Tin học mới của trường có 30 máy tính để bàn cần kết nối với nhau thành mạng LAN và truy cập ra Internet thông qua đường truyền cáp quang nhà mạng.",
      statements: [
        { key: "a", text: "Switch là thiết bị phù hợp để kết nối tập trung cả 30 máy tính trong phòng thành một mạng cục bộ (LAN).", answer: true, explanation: "Đúng. Switch dùng nhiều cổng mạng kết nối các máy trong cùng mạng LAN." },
        { key: "b", text: "Giao thức TCP chịu trách nhiệm định danh địa chỉ IP duy nhất cho từng máy tính trong phòng máy.", answer: false, explanation: "Sai. Giao thức IP mới làm nhiệm vụ định danh địa chỉ và định tuyến gói tin; TCP đảm nhận chia gói, đánh số thứ tự và kiểm tra truyền tin cậy." },
        { key: "c", text: "Router làm nhiệm vụ kết nối mạng LAN của phòng máy với các mạng khác và định tuyến gói tin ra Internet.", answer: true, explanation: "Đúng." },
        { key: "d", text: "Hệ thống DNS giúp dịch tên miền các trang web học tập mà học sinh gõ thành địa chỉ IP của máy chủ web tương ứng.", answer: true, explanation: "Đúng." }
      ]
    },
    {
      id: "tin_tf3",
      cat: "cd2",
      title: "Câu Đ/S 3 • Chia sẻ tài nguyên trong mạng LAN & Phân quyền an toàn (Bài 5)",
      passage: "Thầy giáo chủ nhiệm muốn chia sẻ thư mục 'DeCuongTo1' chứa đề cương PDF và đề mẫu từ máy chủ sang các máy học sinh trong mạng LAN trên Windows.",
      statements: [
        { key: "a", text: "Nếu thầy cấp quyền Full Control cho nhóm Everyone, học sinh có thể vô tình xóa sạch toàn bộ file đề cương gốc hoặc thay đổi quyền chia sẻ.", answer: true, explanation: "Đúng. Full Control cho phép sửa, xóa và đổi quyền thư mục gốc." },
        { key: "b", text: "Để học sinh chỉ mở đọc và chép bản sao về máy mình mà không chỉnh sửa hay xóa được file trên máy thầy, cần chọn quyền Read.", answer: true, explanation: "Đúng. Quyền Read bảo vệ an toàn dữ liệu gốc." },
        { key: "c", text: "Quyền Change cho phép người dùng được thêm, sửa, xóa tệp tin bên trong thư mục được chia sẻ.", answer: true, explanation: "Đúng." },
        { key: "d", text: "Máy in cắm trực tiếp vào máy thầy không thể chia sẻ để các máy học sinh cùng in qua mạng LAN.", answer: false, explanation: "Sai. Windows hỗ trợ chia sẻ máy in qua mạng LAN rất thuận tiện." }
      ]
    },
    {
      id: "tin_tf4",
      cat: "cd3",
      title: "Câu Đ/S 4 • Tính nhân văn và pháp luật trong không gian mạng (Bài 6)",
      passage: "Trong một nhóm học tập trực tuyến, một bạn học sinh vô tình đăng nhầm bài làm còn sai sót và nhận về nhiều bình luận trêu chọc gay gắt từ vài thành viên khác.",
      statements: [
        { key: "a", text: "Hành động chụp ảnh bài làm sai của bạn rồi cắt ghép làm ảnh chế (meme) đăng lên mạng câu tương tác là vi phạm tính nhân văn và quyền nhân thân.", answer: true, explanation: "Đúng. Đó là hành vi xúc phạm danh dự và bắt nạt trên mạng." },
        { key: "b", text: "Góp ý nhẹ nhàng, chỉ ra chỗ sai kèm lời động viên là biểu hiện của tính nhân văn khi giao tiếp trên mạng.", answer: true, explanation: "Đúng." },
        { key: "c", text: "Vì trên mạng dùng tài khoản ảo không ai biết tên thật nên việc đăng tin sai sự thật sẽ không bao giờ bị xử lí theo pháp luật.", answer: false, explanation: "Sai. Cơ quan chức năng hoàn toàn truy vết được và xử phạt nghiêm theo Luật An ninh mạng." },
        { key: "d", text: "Kiểm chứng thông tin trước khi chia sẻ là trách nhiệm của mỗi công dân số văn minh.", answer: true, explanation: "Đúng." }
      ]
    },
    {
      id: "tin_tf5",
      cat: "cd4",
      title: "Câu Đ/S 5 • Cấu trúc HTML, Định dạng chữ & Danh sách (Bài 7–9)",
      passage: "Cho đoạn mã HTML sau:\n<h1>Ôn tập <strong>Tin học 12</strong></h1>\n<p>Lưu ý: <em>Không</em> đọc vội.<br>Công thức: H<sub>2</sub>O</p>\n<ol type=\"I\" start=\"2\"><li>AI</li><li>Mạng</li></ol>",
      statements: [
        { key: "a", text: "Trong đoạn mã trên, từ 'Tin học 12' được trình bày in đậm hơn đoạn văn bình thường.", answer: true, explanation: "Đúng (vừa nằm trong <h1> vừa bọc <strong>)." },
        { key: "b", text: "Từ 'Không' nằm trong thẻ <em> nên trình duyệt sẽ hiển thị với nét gạch chân bên dưới.", answer: false, explanation: "Sai (bẫy quen thuộc!). <em> hiển thị IN NGHIÊNG (italic), không phải gạch chân." },
        { key: "c", text: "Thẻ <br> giúp chữ 'Công thức: H₂O' xuống dòng mới ngay trong cùng đoạn <p>, với số 2 được hạ xuống dưới.", answer: true, explanation: "Đúng (<br> ngắt dòng, <sub> tạo chỉ số dưới)." },
        { key: "d", text: "Danh sách <ol type=\"I\" start=\"2\"> sẽ đánh thứ tự cho 'AI' và 'Mạng' lần lượt là II. và III.", answer: true, explanation: "Đúng. Chữ số La Mã hoa bắt đầu từ mục thứ 2 là II, kế tiếp là III." }
      ]
    },
    {
      id: "tin_tf6",
      cat: "cd4",
      title: "Câu Đ/S 6 • Bảng biểu & Gộp ô colspan / rowspan (Bài 9)",
      passage: "Xét đoạn mã tạo bảng thời khóa biểu HTML:\n<table border=\"1\">\n  <tr><th colspan=\"3\">LỊCH ÔN TẬP TỔ 1</th></tr>\n  <tr><th>Buổi</th><th>Môn</th><th>Ghi chú</th></tr>\n  <tr><td rowspan=\"2\">Chiều</td><td>Tin học</td><td>Làm HTML</td></tr>\n  <tr><td>Sinh học</td><td>Xem phả hệ</td></tr>\n</table>",
      statements: [
        { key: "a", text: "Hàng đầu tiên dùng colspan=\"3\" để gộp cả 3 cột thành 1 ô tiêu đề rộng căn giữa.", answer: true, explanation: "Đúng. <th> mặc định in đậm căn giữa và colspan=\"3\" gộp đủ 3 cột của bảng." },
        { key: "b", text: "Hàng cuối cùng chỉ viết 2 thẻ <td> là BỊ THIẾU MẤT 1 CỘT và sẽ làm vỡ bảng.", answer: false, explanation: "Sai. Ô 'Chiều' ở hàng trên có rowspan=\"2\" đã kéo dài xuống chiếm cột 1 của hàng cuối, nên hàng cuối chỉ cần viết 2 thẻ <td> còn lại là khớp đủ 3 cột!" },
        { key: "c", text: "Thuộc tính border=\"1\" giúp kẻ đường viền rõ ràng cho các ô của bảng khi xem nhanh bằng HTML thuần.", answer: true, explanation: "Đúng." },
        { key: "d", text: "Nếu đổi <td rowspan=\"2\">Chiều</td> thành <td colspan=\"2\">Chiều</td> thì bảng vẫn giữ nguyên cấu trúc 2 hàng gộp dọc.", answer: false, explanation: "Sai. colspan=\"2\" gộp 2 ô theo chiều NGANG (cùng hàng), làm thừa cột ở hàng 3 và thiếu cột ở hàng 4." }
      ]
    },
    {
      id: "tin_tf7",
      cat: "cd4",
      title: "Câu Đ/S 7 • Liên kết & Chèn ảnh, video, âm thanh (Bài 10–11)",
      passage: "Một học sinh chèn tài nguyên vào trang web ôn thi bằng các dòng mã:\n<a href=\"DeCuong.pdf\" target=\"_blank\">Mở PDF</a>\n<img src=\"images/logo.png\" alt=\"Logo Tổ 1\" width=\"120\">\n<video src=\"video/on_tap.mp4\" width=\"480\"></video>",
      statements: [
        { key: "a", text: "Khi nhấn vào chữ 'Mở PDF', trình duyệt sẽ mở tệp DeCuong.pdf ở một tab mới.", answer: true, explanation: "Đúng nhờ thuộc tính target=\"_blank\"." },
        { key: "b", text: "Thẻ <img> là thẻ đơn nên không cần viết thêm thẻ đóng </img>.", answer: true, explanation: "Đúng." },
        { key: "c", text: "Nếu thư mục 'images' bị đổi tên khiến trình duyệt không tìm thấy ảnh logo.png, dòng chữ 'Logo Tổ 1' sẽ hiển thị thay thế.", answer: true, explanation: "Đúng nhờ thuộc tính alt=\"Logo Tổ 1\"." },
        { key: "d", text: "Với dòng <video> như trên, người dùng đã có sẵn nút Play, Pause và thanh điều chỉnh âm lượng để xem video.", answer: false, explanation: "Sai! Thiếu thuộc tính controls nên trình duyệt không hiển thị thanh điều khiển phát video." }
      ]
    },
    {
      id: "tin_tf8",
      cat: "cd4",
      title: "Câu Đ/S 8 • Thiết kế biểu mẫu Form đăng kí câu lạc bộ (Bài 12)",
      passage: "Cho đoạn mã Form:\n<form>\n  <label for=\"ten\">Họ tên:</label> <input id=\"ten\" type=\"text\"><br>\n  Giới tính: <input type=\"radio\" name=\"gt\" value=\"Nam\">Nam\n  <input type=\"radio\" name=\"gt\" value=\"Nu\">Nữ<br>\n  Sở thích: <input type=\"checkbox\" name=\"st\" value=\"Code\">Code\n  <input type=\"checkbox\" name=\"st\" value=\"Design\">Design<br>\n  <input type=\"submit\" value=\"Đăng kí\">\n</form>",
      statements: [
        { key: "a", text: "Vì hai nút radio Nam và Nữ có cùng thuộc tính name=\"gt\" nên người dùng chỉ có thể chọn 1 trong 2 giới tính.", answer: true, explanation: "Đúng." },
        { key: "b", text: "Người dùng có thể tích chọn cả hai sở thích 'Code' và 'Design' cùng lúc nhờ dùng type=\"checkbox\".", answer: true, explanation: "Đúng." },
        { key: "c", text: "Nếu muốn ẩn nội dung người dùng gõ vào ô Họ tên thành dấu chấm tròn, chỉ cần đổi type=\"text\" thành type=\"submit\".", answer: false, explanation: "Sai. Phải đổi thành type=\"password\"; còn type=\"submit\" là tạo nút bấm gửi biểu mẫu." },
        { key: "d", text: "Nhấp chuột vào chữ 'Họ tên:' sẽ đưa con trỏ nhập văn bản vào ô <input id=\"ten\"> nhờ cặp thuộc tính for=\"ten\" và id=\"ten\".", answer: true, explanation: "Đúng." }
      ]
    }
  ],
  essays: [
    // --- Dạng 1: Viết mã nguồn HTML theo yêu cầu thực tế (3 câu) ---
    {
      id: "tin_es1",
      cat: "cd4",
      typeTag: "Dạng 1 • Viết mã HTML",
      code: "Tự luận 1",
      isHtmlLab: true,
      title: "Viết mã HTML tạo bảng Lịch Ôn Tập Tổ 1 có gộp ô (colspan & rowspan)",
      question: "Viết đoạn mã HTML tạo một bảng (kẻ khung border=\"1\") gồm 3 cột (Buổi, Môn học, Nội dung chính):\n• Hàng 1: Tiêu đề bảng 'LỊCH ÔN TẬP CUỐI HK1 – TỔ 1' gộp cả 3 cột (colspan).\n• Hàng 2: 3 ô tiêu đề cột: Buổi | Môn học | Nội dung chính.\n• Hàng 3 & Hàng 4: Cột 'Buổi' gộp 2 hàng dọc ghi 'Tối thứ 7' (rowspan=\"2\"); hàng 3 môn 'Tin học 12' – 'HTML Bảng & Form'; hàng 4 môn 'Sinh học 12' – 'Đề cương PDF & Phả hệ'.",
      starterCode: `<table border="1" cellpadding="6">\n  <!-- Viết tiếp các hàng <tr> vào đây -->\n  \n</table>`,
      rubric: [
        "Đúng cặp thẻ <table>, <tr>, <th>, <td> đóng mở chuẩn xác.",
        "Hàng 1 dùng <th colspan=\"3\">...</th> gộp đủ 3 cột.",
        "Hàng 3 dùng <td rowspan=\"2\">Tối thứ 7</td> và hàng 4 chỉ còn đúng 2 thẻ <td> (không thừa cột)."
      ],
      modelAnswer:
`<table border="1" cellpadding="6" cellspacing="0">
  <tr>
    <th colspan="3">LỊCH ÔN TẬP CUỐI HK1 – TỔ 1</th>
  </tr>
  <tr>
    <th>Buổi</th>
    <th>Môn học</th>
    <th>Nội dung chính</th>
  </tr>
  <tr>
    <td rowspan="2">Tối thứ 7</td>
    <td>Tin học 12</td>
    <td>HTML Bảng &amp; Form</td>
  </tr>
  <tr>
    <td>Sinh học 12</td>
    <td>Đề cương PDF &amp; Phả hệ</td>
  </tr>
</table>`
    },
    {
      id: "tin_es2",
      cat: "cd4",
      typeTag: "Dạng 1 • Viết mã HTML",
      code: "Tự luận 2",
      isHtmlLab: true,
      title: "Thiết kế Biểu mẫu (Form) đăng kí Câu lạc bộ Tin học – Tổ 1",
      question: "Viết đoạn mã HTML tạo biểu mẫu đăng kí Câu lạc bộ Tin học gồm đầy đủ các thành phần sau:\n1) Ô nhập Họ và tên (type=\"text\") có nhãn <label>.\n2) Ô chọn Tổ/Nhóm chỉ chọn 1: Tổ 1, Tổ 2 (dùng radio cùng name).\n3) Mục chọn Kĩ năng yêu thích (chọn nhiều): Thiết kế Web HTML, Trí tuệ nhân tạo AI, Mạng LAN (dùng checkbox).\n4) Ô nhập Ghi chú nhiều dòng (<textarea>) và nút bấm Gửi đăng kí (type=\"submit\").",
      starterCode: `<form>\n  <h3>ĐĂNG KÍ CLB TIN HỌC • TỔ 1</h3>\n  <!-- Thêm các trường nhập liệu tại đây -->\n  \n</form>`,
      rubric: [
        "Đủ cặp <form>...</form> và thẻ <label> cho ô nhập.",
        "Hai nút <input type=\"radio\"> có CÙNG thuộc tính name (vd: name=\"to\").",
        "Ba hộp kiểm dùng <input type=\"checkbox\">.",
        "Có <textarea> cho ghi chú nhiều dòng và <input type=\"submit\" value=\"Gửi đăng kí\">."
      ],
      modelAnswer:
`<form>
  <h3>ĐĂNG KÍ CLB TIN HỌC • TỔ 1</h3>
  <p>
    <label for="hoten"><strong>Họ và tên:</strong></label><br>
    <input type="text" id="hoten" name="hoten" placeholder="Nhập họ tên...">
  </p>
  <p>
    <strong>Thuộc nhóm:</strong><br>
    <input type="radio" id="t1" name="nhom" value="To1" checked> <label for="t1">Tổ 1</label>
    <input type="radio" id="t2" name="nhom" value="To2"> <label for="t2">Tổ 2</label>
  </p>
  <p>
    <strong>Kĩ năng yêu thích:</strong><br>
    <input type="checkbox" name="kn" value="html"> Thiết kế Web HTML<br>
    <input type="checkbox" name="kn" value="ai"> Trí tuệ nhân tạo AI<br>
    <input type="checkbox" name="kn" value="lan"> Mạng máy tính LAN
  </p>
  <p>
    <label for="ghichu"><strong>Ghi chú:</strong></label><br>
    <textarea id="ghichu" rows="3" cols="32" placeholder="Mục tiêu của bạn..."></textarea>
  </p>
  <input type="submit" value="Gửi đăng kí">
</form>`
    },
    {
      id: "tin_es3",
      cat: "cd4",
      typeTag: "Dạng 1 • Viết mã HTML",
      code: "Tự luận 3",
      isHtmlLab: true,
      title: "Viết trang giới thiệu Tổ 1 kết hợp Danh sách, Liên kết, Ảnh & Video",
      question: "Viết đoạn mã HTML hoàn chỉnh phần <body> cho trang web giới thiệu Tổ 1 gồm:\n• Tiêu đề chính <h1>: 'Chào mừng đến với Tổ 1 – 12A'.\n• Danh sách không thứ tự <ul> liệt kê 2 môn ôn tập trọng tâm (Tin học 12 ICT, Sinh học 12).\n• Một liên kết mở tab mới tới tệp 'DeCuong.pdf'.\n• Một ảnh có thuộc tính alt mô tả và một thẻ <video> có thanh điều khiển phát.",
      starterCode: `<h1>Chào mừng đến với Tổ 1 – 12A</h1>\n<!-- Thêm danh sách ul, thẻ a target="_blank", img alt và video controls -->\n`,
      rubric: [
        "Dùng đúng <h1>, <ul><li>...</li></ul>.",
        "Thẻ <a href=\"DeCuong.pdf\" target=\"_blank\"> có target=\"_blank\".",
        "Thẻ <img> là thẻ đơn và có đủ src, alt.",
        "Thẻ <video src=\"...\" controls> có thuộc tính controls."
      ],
      modelAnswer:
`<h1>Chào mừng đến với Tổ 1 – 12A</h1>
<p>Trang tổng hợp đề cương ôn thi cuối học kì I:</p>
<ul>
  <li><strong>Tin học 12 (ICT):</strong> Chủ đề AI, Mạng LAN &amp; HTML.</li>
  <li><strong>Sinh học 12:</strong> Đề cương 15 trang PDF &amp; Phả hệ.</li>
</ul>
<p>
  <a href="DeCuong.pdf" target="_blank">📄 Mở Đề cương PDF (tab mới)</a>
</p>
<img src="anh_to1.jpg" alt="Tập thể Tổ 1 lớp 12" width="240"><br><br>
<video src="gioi_thieu_to1.mp4" width="320" controls></video>`
    },

    // --- Dạng 2: Sửa lỗi & dự đoán hiển thị mã HTML (3 câu) ---
    {
      id: "tin_es4",
      cat: "cd4",
      typeTag: "Dạng 2 • Sửa lỗi HTML",
      code: "Tự luận 4",
      isHtmlLab: true,
      title: "Phát hiện và sửa lỗi mã HTML chèn Media & Liên kết (4 lỗi)",
      question: "Cho đoạn mã HTML bị viết lỗi dưới đây:\n<p><em>Chú ý quan trọng:</em></p>\n<a href=\"tai_lieu.pdf\" newtab=\"true\">Tải đề cương<a>\n<img src=\"so_do.png\" width=\"200\" /></img>\n<video src=\"bai_hoc.mp4\" width=\"360\"></video>\n\na) Hãy chỉ ra các lỗi sai hoặc thiếu thuộc tính trong đoạn mã trên.\nb) Viết lại đoạn mã đúng hoàn chỉnh và nêu kết quả hiển thị thẻ <em>.",
      starterCode: `<p><em>Chú ý quan trọng:</em></p>\n<a href="tai_lieu.pdf" newtab="true">Tải đề cương<a>\n<img src="so_do.png" width="200" /></img>\n<video src="bai_hoc.mp4" width="360"></video>`,
      rubric: [
        "Lỗi 1: Thuộc tính mở tab mới sai ('newtab=\"true\"' phải sửa thành target=\"_blank\") và thiếu dấu '/' ở thẻ đóng </a>.",
        "Lỗi 2: Thẻ <img> là thẻ đơn không có thẻ đóng </img>, và thiếu thuộc tính alt=\"...\".",
        "Lỗi 3: Thẻ <video> thiếu thuộc tính controls nên không hiện nút Play/Pause.",
        "Dự đoán đúng: Chữ 'Chú ý quan trọng:' trong <em> hiển thị IN NGHIÊNG (không phải gạch chân)."
      ],
      modelAnswer:
`<!-- a) Các lỗi đã phát hiện:
1. Thẻ <a> dùng sai thuộc tính newtab="true" (đúng là target="_blank") và viết thiếu dấu / thành <a> ở thẻ đóng (đúng là </a>).
2. Thẻ <img> là thẻ đơn nên thừa thẻ đóng </img>, đồng thời nên bổ sung thuộc tính alt.
3. Thẻ <video> thiếu thuộc tính controls nên người dùng không bấm phát/tạm dừng được.
4. Kết quả hiển thị <em>Chú ý quan trọng:</em> là chữ IN NGHIÊNG.

b) Đoạn mã đã sửa chuẩn: -->
<p><em>Chú ý quan trọng:</em></p>
<a href="tai_lieu.pdf" target="_blank">Tải đề cương</a><br><br>
<img src="so_do.png" alt="Sơ đồ minh họa" width="200"><br><br>
<video src="bai_hoc.mp4" width="360" controls></video>`
    },
    {
      id: "tin_es5",
      cat: "cd4",
      typeTag: "Dạng 2 • Sửa lỗi HTML",
      code: "Tự luận 5",
      isHtmlLab: true,
      title: "Sửa lỗi Biểu mẫu (Form) chọn nhầm checkbox & sai nhóm radio",
      question: "Bạn Nam viết Form khảo sát nhưng bị mắc 3 lỗi logic khiến người dùng nhập sai yêu cầu:\n<form>\n  Mật khẩu xác nhận: <input type=\"text\"><br>\n  Chọn 1 tổ: <input type=\"radio\" name=\"to1\">Tổ 1\n  <input type=\"radio\" name=\"to2\">Tổ 2<br>\n  Chọn nhiều sở thích: <input type=\"radio\" name=\"st\">Nghe nhạc\n  <input type=\"radio\" name=\"st\">Đọc sách<br>\n  <button type=\"button\">Gửi ngay</button>\n</form>\nHãy chỉ rõ các lỗi và viết lại code HTML sửa cho đúng yêu cầu đề bài.",
      starterCode: `<form>\n  Mật khẩu xác nhận: <input type="text"><br>\n  Chọn 1 tổ: <input type="radio" name="to1">Tổ 1\n  <input type="radio" name="to2">Tổ 2<br>\n  Chọn nhiều sở thích: <input type="radio" name="st">Nghe nhạc\n  <input type="radio" name="st">Đọc sách<br>\n  <button type="button">Gửi ngay</button>\n</form>`,
      rubric: [
        "Mật khẩu phải dùng type=\"password\" (thay cho text) để che kí tự.",
        "Nhóm radio 'Chọn 1 tổ' đặt name khác nhau (to1, to2) làm chọn được cả 2 → phải đặt CÙNG name (vd: name=\"to\").",
        "Mục 'Chọn nhiều sở thích' dùng nhầm radio → phải đổi sang type=\"checkbox\".",
        "Nút gửi Form chuẩn dùng <input type=\"submit\" value=\"Gửi ngay\"> (hoặc <button type=\"submit\">)."
      ],
      modelAnswer:
`<form>
  Mật khẩu xác nhận: <input type="password" name="mk"><br><br>
  Chọn 1 tổ:
  <input type="radio" name="to" value="1"> Tổ 1
  <input type="radio" name="to" value="2"> Tổ 2<br><br>
  Chọn nhiều sở thích:
  <input type="checkbox" name="st" value="nhac"> Nghe nhạc
  <input type="checkbox" name="st" value="sach"> Đọc sách<br><br>
  <input type="submit" value="Gửi ngay">
</form>`
    },
    {
      id: "tin_es6",
      cat: "cd4",
      typeTag: "Dạng 2 • Sửa lỗi HTML",
      code: "Tự luận 6",
      isHtmlLab: true,
      title: "Đọc hiểu & sửa lỗi thẻ đóng Bảng + Liên kết nội bộ trong trang",
      question: "Cho đoạn HTML sau:\n<a href=\"muc_tieu\">Xem mục tiêu</a>\n<table border=\"1\">\n  <tr><th>STT<th>Tên nhóm</th></tr>\n  <tr><td>1</td><td>Tổ 1 – Tin học</td>\n</table>\n<h2 id=\"muc_tieu\">Mục tiêu ôn thi</h2>\n\nHãy chỉ ra 3 lỗi sai cú pháp/thuộc tính khiến liên kết không nhảy tới mục tiêu và bảng hiển thị lỗi, rồi sửa lại cho đúng.",
      starterCode: `<a href="muc_tieu">Xem mục tiêu</a>\n<table border="1">\n  <tr><th>STT<th>Tên nhóm</th></tr>\n  <tr><td>1</td><td>Tổ 1 – Tin học</td>\n</table>\n<h2 id="muc_tieu">Mục tiêu ôn thi</h2>`,
      rubric: [
        "Lỗi 1: Liên kết nội bộ thiếu dấu '#' → phải là href=\"#muc_tieu\".",
        "Lỗi 2: Ô <th>STT thiếu thẻ đóng </th>.",
        "Lỗi 3: Hàng 2 thiếu thẻ đóng </tr>."
      ],
      modelAnswer:
`<a href="#muc_tieu">Xem mục tiêu</a><br><br>
<table border="1" cellpadding="6">
  <tr><th>STT</th><th>Tên nhóm</th></tr>
  <tr><td>1</td><td>Tổ 1 – Tin học</td></tr>
</table>
<h2 id="muc_tieu">Mục tiêu ôn thi</h2>`
    },

    // --- Dạng 3: Xử lí tình huống Mạng, AI & Văn hóa số (3 câu) ---
    {
      id: "tin_es7",
      cat: "cd2",
      typeTag: "Dạng 3 • Tình huống Mạng",
      code: "Tự luận 7",
      isHtmlLab: false,
      title: "Tư vấn chọn thiết bị mạng & lắp đặt phòng máy 24 máy + Wi-Fi",
      question: "Nhà trường đầu tư một phòng Tin học gồm 24 máy tính để bàn (nối dây), 1 máy in dùng chung và cần thêm sóng Wi-Fi mạnh cho giáo viên dùng laptop/máy tính bảng dạy học, tất cả kết nối chung ra Internet qua đường truyền nhà mạng.\nHãy đề xuất các thiết bị mạng cần thiết (Modem, Router, Switch, Access Point) và nêu rõ vai trò của từng thiết bị trong mô hình này.",
      rubric: [
        "Modem (hoặc Modem tích hợp Router của nhà mạng): chuyển đổi tín hiệu đường truyền nhà mạng vào mạng nội bộ.",
        "Router: kết nối mạng LAN phòng máy với mạng Internet bên ngoài, cấp phát IP (DHCP) và định tuyến gói tin.",
        "Switch (ít nhất 24–32 cổng): kết nối tập trung 24 máy tính để bàn + máy chủ/router bằng cáp xoắn đôi thành mạng LAN nội bộ.",
        "Access Point (AP): cắm vào Switch/Router để phát Wi-Fi không dây cho laptop/máy tính bảng."
      ],
      modelAnswer:
        "Mô hình kết nối tối ưu cho phòng máy 24 máy + Wi-Fi gồm:\n" +
        "1. Modem + Router: Nhận đường truyền cáp quang từ nhà mạng (Modem chuyển đổi tín hiệu), Router thực hiện định tuyến gói tin ra Internet và cấp phát địa chỉ IP nội bộ cho toàn phòng.\n" +
        "2. Switch (loại 32 cổng hoặc 2 Switch 16 cổng): Nối từ cổng LAN của Router vào Switch để kết nối có dây ổn định toàn bộ 24 máy tính để bàn và máy tính giáo viên trong cùng mạng LAN (tốc độ cao, tránh nhiễu).\n" +
        "3. Access Point (AP): Kết nối dây từ Switch tới AP gắn trên trần phòng để phát sóng Wi-Fi phủ đều, giúp laptop và máy tính bảng của giáo viên truy cập vào cùng mạng LAN và Internet.\n" +
        "4. Chia sẻ máy in: Cắm máy in vào máy giáo viên (hoặc kết nối trực tiếp vào Switch nếu máy in hỗ trợ cổng mạng) rồi bật chế độ chia sẻ máy in trong LAN."
    },
    {
      id: "tin_es8",
      cat: "cd2",
      typeTag: "Dạng 3 • Tình huống LAN",
      code: "Tự luận 8",
      isHtmlLab: false,
      title: "Tình huống phân quyền chia sẻ thư mục chung trong mạng LAN lớp học",
      question: "Thầy giáo muốn thiết lập hai thư mục chia sẻ qua mạng LAN từ máy chủ:\n• Thư mục 1 ('BaiGiang'): Chứa tài liệu PDF, đề cương để 40 học sinh mở đọc và tải về ôn tập, tuyệt đối không để học sinh sửa hoặc xóa nhầm.\n• Thư mục 2 ('NopBai_To1'): Dùng cho các bạn Tổ 1 chép bài thực hành HTML nộp lên, sửa lại file nếu làm nhầm trước khi hết giờ.\nEm hãy hướng dẫn các bước cơ bản để chia sẻ thư mục trên Windows và chỉ rõ nên cấp quyền gì (Read / Change / Full Control) cho mỗi thư mục. Giải thích vì sao.",
      rubric: [
        "Nêu các bước chia sẻ trên Windows: Chuột phải thư mục → Properties → Tab Sharing → Advanced Sharing → Tick Share this folder → Permissions.",
        "Thư mục 1 ('BaiGiang'): cấp quyền Read (chỉ xem và sao chép, bảo vệ an toàn tệp gốc).",
        "Thư mục 2 ('NopBai_To1'): cấp quyền Change (cho phép thêm, sửa, ghi đè tệp nộp) và KHÔNG cấp Full Control để tránh học sinh thay đổi quyền truy cập hệ thống."
      ],
      modelAnswer:
        "1. Các bước chia sẻ thư mục trên Windows (khi máy tính đã cùng mạng LAN và bật File Sharing):\n" +
        "   Chuột phải vào thư mục → chọn Properties → thẻ Sharing → Advanced Sharing → tích chọn 'Share this folder' → bấm nút Permissions để phân quyền cho nhóm Everyone (hoặc từng tài khoản) → bấm Apply / OK.\n\n" +
        "2. Lựa chọn quyền truy cập phù hợp:\n" +
        "   • Thư mục 'BaiGiang': Chỉ cấp quyền READ (chỉ đọc). Học sinh có thể mở đọc và sao chép tài liệu về máy cá nhân, nhưng không thể sửa đổi hay xóa tệp gốc trên máy thầy.\n" +
        "   • Thư mục 'NopBai_To1': Cấp quyền CHANGE (thay đổi). Thành viên Tổ 1 có thể tải tệp bài làm lên, chỉnh sửa hoặc cập nhật lại tệp nếu nộp nhầm; không nên cấp Full Control để tránh người dùng vô ý chiếm quyền quản trị hoặc khóa quyền truy cập của chính thầy giáo."
    },
    {
      id: "tin_es9",
      cat: "cd3",
      typeTag: "Dạng 3 • AI & Văn hóa số",
      code: "Tự luận 9",
      isHtmlLab: false,
      title: "Tình huống ứng xử trước video Deepfake bôi nhọ & tin nhắn riêng tư",
      question: "Một tài khoản ẩn danh tung lên mạng xã hội một đoạn video có hình ảnh và giọng nói giống hệt lớp trưởng nói xấu giáo viên, kèm ảnh chụp cắt ghép một đoạn tin nhắn riêng tư gây xôn xao cả khối. Thực tế đó là sản phẩm chỉnh sửa bằng công cụ AI (Deepfake).\nLà thành viên Tổ 1, em hãy:\na) Nhận diện các rủi ro và hành vi vi phạm đạo đức, pháp luật trong tình huống trên.\nb) Đề xuất cách xử lí văn minh, đúng pháp luật và thể hiện tính nhân văn trên không gian mạng.",
      rubric: [
        "Chỉ rõ thủ đoạn lạm dụng AI (Deepfake giả giọng nói/hình ảnh) + cắt ghép tin nhắn riêng tư → tạo tin giả, vu khống, bôi nhọ danh dự nhân phẩm.",
        "Hành vi vi phạm quyền riêng tư, quyền hình ảnh cá nhân và Luật An ninh mạng.",
        "Đề xuất ứng xử: KHÔNG chia sẻ/bình luận công kích; kiểm chứng với người trong cuộc/giáo viên; động viên, bảo vệ bạn; lưu giữ bằng chứng & báo cáo vi phạm (report) với nền tảng và nhà trường/cơ quan chức năng."
      ],
      modelAnswer:
        "a) Nhận diện rủi ro & vi phạm:\n" +
        "   • Lạm dụng công nghệ AI (Deepfake) giả mạo hình ảnh và giọng nói để tạo thông tin sai sự thật.\n" +
        "   • Xâm phạm nghiêm trọng quyền hình ảnh, bí mật đời tư, uy tín, danh dự và nhân phẩm của lớp trưởng cũng như giáo viên.\n" +
        "   • Vi phạm chuẩn mực đạo đức giao tiếp số và quy định pháp luật (Luật An ninh mạng về đưa tin sai sự thật, vu khống, xúc phạm người khác).\n\n" +
        "b) Cách xử lí văn minh và nhân văn:\n" +
        "   • Tuyệt đối không chia sẻ lại video/ảnh cắt ghép, không bình luận miệt thị hay hùa theo đám đông làm sự việc lan rộng.\n" +
        "   • Kịp thời hỏi thăm, động viên để lớp trưởng giữ bình tĩnh; trao đổi thẳng thắn với giáo viên chủ nhiệm để làm rõ sự thật cho tập thể.\n" +
        "   • Hướng dẫn lớp trưởng lưu giữ bằng chứng (link bài viết, ảnh chụp màn hình), sử dụng tính năng Báo cáo vi phạm (Report) của mạng xã hội để gỡ bỏ nội dung giả mạo và nhờ nhà trường, gia đình hoặc cơ quan công an can thiệp nếu nghiêm trọng."
    }
  ],
  exams: [
    {
      id: "tin-de1",
      code: "ĐỀ MẪU 01 • 45 PHÚT",
      name: "Đề Ôn Tập Cuối HK1 Tin Học 12 (ICT) — Đề Số 01",
      subtitle: "Đúng ma trận THPT Nguyễn Hữu Cảnh: 12 TN (3,0đ) + 4 Đúng/Sai (4,0đ) + 3 Tự luận viết bảng/sửa lỗi/tình huống (3,0đ).",
      badge: "Chuẩn Công văn 7991",
      duration_min: 45,
      mc_ids: [
        "tin_mc1", "tin_mc4", "tin_mc8", "tin_mc13", "tin_mc17", "tin_mc20",
        "tin_mc25", "tin_mc27", "tin_mc33", "tin_mc36", "tin_mc38", "tin_mc43"
      ],
      tf_ids: ["tin_tf1", "tin_tf2", "tin_tf5", "tin_tf7"],
      essay_ids: ["tin_es1", "tin_es4", "tin_es8"]
    },
    {
      id: "tin-de2",
      code: "ĐỀ MẪU 02 • 45 PHÚT",
      name: "Đề Ôn Tập Cuối HK1 Tin Học 12 (ICT) — Đề Số 02",
      subtitle: "Tập trung nâng cao AGI, Router/DNS, Văn hóa số, thiết kế Biểu mẫu Form HTML, sửa lỗi radio/checkbox & tình huống mạng.",
      badge: "Chống bẫy toàn diện",
      duration_min: 45,
      mc_ids: [
        "tin_mc3", "tin_mc6", "tin_mc9", "tin_mc14", "tin_mc18", "tin_mc21",
        "tin_mc26", "tin_mc28", "tin_mc34", "tin_mc39", "tin_mc41", "tin_mc45"
      ],
      tf_ids: ["tin_tf3", "tin_tf4", "tin_tf6", "tin_tf8"],
      essay_ids: ["tin_es2", "tin_es5", "tin_es7"]
    }
  ]
};
