/* ==========================================================================
   Lịch sử 12 (KNTT) — Automatic Essay Analyzer, Red-Pen Detector & Fixer
   Bám sát 100% 4 câu Tự luận Đề cương 12A5 (Bài 6: Cách mạng tháng Tám 1945)
   100% Client-Side (offline & Vercel static compatible, zero external APIs)
   Attaches window.SU12_ESSAY_GRADER
   ========================================================================== */
(function () {
  "use strict";

  const DIACRITIC_RE = /[\u0300-\u036f]/;

  function stripDiacritics(str) {
    return String(str == null ? "" : str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function expandShorthand(stripped) {
    return String(stripped == null ? "" : stripped)
      .replace(/[−–—]/g, "-")
      .replace(/\b(?:ko|k0|khg|hok)\b/g, "khong")
      .replace(/\bk\b(?=\s+(?:co|bi|duoc|phai|can|the|phan|chi))/g, "khong")
      .replace(/\bdc\b/g, "duoc")
      .replace(/\bvs\b/g, "voi")
      .replace(/\bcmt8\b/g, "cach mang thang tam")
      .replace(/\bcttg\s*(?:thu\s*)?(?:2|ii)\b/g, "chien tranh the gioi thu hai")
      .replace(/\bcttg\s*(?:thu\s*)?(?:1|i)\b/g, "chien tranh the gioi thu nhat")
      .replace(/\bvndcch\b/g, "viet nam dan chu cong hoa")
      .replace(/\bxhcn\b/g, "xa hoi chu nghia")
      .replace(/\bdcs\b/g, "dang cong san")
      .replace(/\bdcsdd\b/g, "dang cong san dong duong")
      .replace(/\bhcm\b/g, "ho chi minh")
      .replace(/\bdna\b/g, "dong nam a")
      .replace(/\bmttq(?:\s*vn)?\b/g, "mat tran to quoc viet nam")
      .replace(/\bpk\b/g, "phong kien")
      .replace(/\btd\b/g, "thuc dan")
      .replace(/\bpx\b/g, "phat xit")
      .replace(/\bddk\b/g, "dai doan ket")
      .replace(/\bdt\b/g, "dan toc")
      .replace(/\bnd\b/g, "nhan dan")
      .replace(/\bvn\b/g, "viet nam")
      .replace(/\bnn\b/g, "nguyen nhan")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normHist(str) {
    return expandShorthand(stripDiacritics(str));
  }

  // 1-to-1 parallel stripped string + raw character index maps
  function buildStripIndex(raw) {
    const chars = [];
    const startMap = [];
    const endMap = [];
    let i = 0;
    while (i < raw.length) {
      const code = raw.codePointAt(i);
      const step = code > 0xffff ? 2 : 1;
      const ch = raw.slice(i, i + step);

      if (ch.length === 1 && DIACRITIC_RE.test(ch)) {
        if (endMap.length > 0) endMap[endMap.length - 1] = i + step;
        i += step;
        continue;
      }

      const normCh = ch
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase();

      if (normCh.length === 0) {
        if (endMap.length > 0) endMap[endMap.length - 1] = i + step;
      } else {
        for (let k = 0; k < normCh.length; k++) {
          chars.push(normCh[k]);
          startMap.push(i);
          endMap.push(i + step);
        }
      }
      i += step;
    }
    return { text: chars.join(""), startMap, endMap };
  }

  function mapSpan(idxObj, sStart, sEnd) {
    if (sEnd <= sStart || sStart < 0 || sEnd > idxObj.startMap.length) return null;
    return { start: idxObj.startMap[sStart], end: idxObj.endMap[sEnd - 1] };
  }

  function hasAny(norm, patterns) {
    return patterns.some((re) => re.test(norm));
  }

  // =========================================================================
  // 4 RUBRICS — EXACTLY MATCHING ĐỀ CƯƠNG 12A5 (BÀI 6)
  // =========================================================================
  const RUBRICS = {
    "es-1": {
      id: "es-1",
      maxPoints: 2.0,
      mnemonic: "1 Khách quan + 4 Chủ quan: Yêu nước • Đảng & Bác • 15 năm • Toàn dân & chớp thời cơ",
      criteria: [
        {
          id: "es1-kq",
          title: "Khách quan: Chiến thắng của phe Đồng minh trong CTTG thứ hai",
          points: 0.4,
          hint: "Nêu rõ 'khách quan': chiến thắng của phe Đồng minh trong Chiến tranh thế giới thứ hai (Nhật đầu hàng Đồng minh 15/8/1945).",
          modelLine: "- Nguyên nhân khách quan: Chiến thắng của phe Đồng minh trong Chiến tranh thế giới thứ hai.",
          fullCheck: (t) =>
            /(khach quan)/.test(t) &&
            /(dong minh|nhat.{0,18}dau hang)/.test(t) &&
            /(chien tranh the gioi.{0,12}(thu hai|2|ii)|nhat.{0,18}dau hang.{0,22}(khong dieu kien|dong minh))/.test(t),
          partialCheck: (t) =>
            /(khach quan|dong minh|chien tranh the gioi|nhat.{0,15}dau hang)/.test(t),
        },
        {
          id: "es1-yn",
          title: "Chủ quan 1: Truyền thống yêu nước, đấu tranh chống ngoại xâm",
          points: 0.4,
          hint: "Nhắc cụm 'truyền thống yêu nước' và 'đấu tranh chống ngoại xâm' của nhân dân.",
          modelLine: "- Truyền thống yêu nước, đấu tranh chống ngoại xâm của nhân dân.",
          fullCheck: (t) =>
            /(truyen thong.{0,12}yeu nuoc|yeu nuoc.{0,18}chong ngoai xam)/.test(t) &&
            /(chong ngoai xam|dau tranh|kien cuong|bat khuat)/.test(t),
          partialCheck: (t) => /(yeu nuoc|chong ngoai xam|truyen thong dau tranh)/.test(t),
        },
        {
          id: "es1-dang",
          title: "Chủ quan 2: Sự lãnh đạo đúng đắn của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh",
          points: 0.4,
          hint: "Phải có cả 2 vế: 'lãnh đạo đúng đắn của Đảng' + 'đứng đầu là Chủ tịch Hồ Chí Minh'.",
          modelLine: "- Sự lãnh đạo đúng đắn của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh.",
          fullCheck: (t) =>
            /(lanh dao.{0,25}dang|dang.{0,20}lanh dao)/.test(t) &&
            /(ho chi minh|bac ho)/.test(t),
          partialCheck: (t) =>
            /(lanh dao.{0,20}dang|dang cong san|ho chi minh|bac ho)/.test(t),
        },
        {
          id: "es1-15nam",
          title: "Chủ quan 3: Quá trình chuẩn bị chu đáo trong suốt 15 năm",
          points: 0.4,
          hint: "Ghi rõ con số 'chuẩn bị chu đáo' + '15 năm' (1930–1945).",
          modelLine: "- Quá trình chuẩn bị chu đáo cho Cách mạng tháng Tám trong suốt 15 năm.",
          fullCheck: (t) =>
            /(chuan bi)/.test(t) &&
            /(15 nam|muoi lam nam|1930.{0,6}1945)/.test(t),
          partialCheck: (t) => /(chuan bi chu dao|15 nam|suot 15)/.test(t),
        },
        {
          id: "es1-chop",
          title: "Chủ quan 4: Đồng lòng toàn dân & chỉ đạo linh hoạt chớp thời cơ",
          points: 0.4,
          hint: "Gồm: 'đồng lòng/đoàn kết toàn dân' + 'chỉ đạo linh hoạt của các cấp bộ Đảng, Việt Minh' + 'chớp thời cơ'.",
          modelLine: "- Sự đồng lòng của toàn dân; chỉ đạo linh hoạt của các cấp bộ Đảng, Việt Minh để chớp thời cơ giành chính quyền.",
          fullCheck: (t) =>
            /(dong long|doan ket|nhat tri|chung suc).{0,25}(toan dan|nhan dan|dan toc)/.test(t) &&
            /(chop thoi co|linh hoat|viet minh|cac cap bo dang)/.test(t),
          partialCheck: (t) =>
            /(dong long|doan ket toan dan|chop thoi co|linh hoat|viet minh|gianh chinh quyen)/.test(t),
        },
      ],
    },

    "es-2": {
      id: "es-2",
      maxPoints: 2.0,
      mnemonic: "4 Trụ cột Ý nghĩa: Pháp–Nhật–PK • VNDCCH • Đảng & Dân làm chủ • Kỉ nguyên độc lập",
      criteria: [
        {
          id: "es2-ach",
          title: "Phá tan ách thống trị Pháp (>80 năm), Nhật (~5 năm), chấm dứt quân chủ (>1000 năm)",
          points: 0.5,
          hint: "Đủ 3 đối tượng: Pháp (hơn 80 năm) + Nhật (gần 5 năm) + quân chủ chuyên chế (hơn 1000 năm).",
          modelLine: "- Phá tan ách thống trị của thực dân Pháp (hơn 80 năm) và phát xít Nhật (gần 5 năm); chấm dứt chế độ quân chủ chuyên chế kéo dài hơn một nghìn năm ở Việt Nam.",
          fullCheck: (t) =>
            /(phap)/.test(t) &&
            /(nhat)/.test(t) &&
            /(quan chu|phong kien)/.test(t) &&
            /(80 nam|1000 nam|nghin nam|5 nam)/.test(t),
          partialCheck: (t) =>
            /(pha tan|lat do|cham dut|danh do)/.test(t) &&
            /(phap|nhat|quan chu|phong kien)/.test(t),
        },
        {
          id: "es2-nuoc",
          title: "Thành lập nước VNDCCH — nhà nước dân chủ nhân dân đầu tiên ở ĐNA",
          points: 0.5,
          hint: "Đủ 2 ý: 'Việt Nam Dân chủ Cộng hòa' + 'nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á'.",
          modelLine: "- Thành lập nước Việt Nam Dân chủ Cộng hòa – nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á.",
          fullCheck: (t) =>
            /(viet nam dan chu cong hoa)/.test(t) &&
            /(dau tien.{0,20}dong nam a|dan chu nhan dan)/.test(t),
          partialCheck: (t) =>
            /(viet nam dan chu cong hoa|nha nuoc dan chu nhan dan|dau tien o dong nam a)/.test(t),
        },
        {
          id: "es2-dang",
          title: "Đưa Đảng CS Đông Dương cầm quyền; nhân dân từ nô lệ thành người làm chủ",
          points: 0.5,
          hint: "Đủ 2 vế: 'Đảng bí mật → cầm quyền' + 'nhân dân nô lệ → làm chủ đất nước'.",
          modelLine: "- Đưa Đảng Cộng sản Đông Dương từ một đảng hoạt động bí mật trở thành đảng cầm quyền; chuyển nhân dân ta từ địa vị nô lệ thành người làm chủ đất nước.",
          fullCheck: (t) =>
            /(dang.{0,35}cam quyen|cam quyen)/.test(t) &&
            /(no le.{0,25}lam chu|lam chu dat nuoc|nguoi lam chu)/.test(t),
          partialCheck: (t) =>
            /(cam quyen|bi mat|no le|lam chu dat nuoc|dia vi no le)/.test(t),
        },
        {
          id: "es2-ky",
          title: "Bước tiến nhảy vọt, mở ra kỉ nguyên độc lập, tự do & chuẩn bị thắng lợi tiếp theo",
          points: 0.5,
          hint: "Có cụm 'bước tiến nhảy vọt', 'mở ra kỉ nguyên độc lập, tự do' và 'điều kiện cho những thắng lợi tiếp theo'.",
          modelLine: "- Đánh dấu bước tiến nhảy vọt trong lịch sử dân tộc, mở ra kỉ nguyên độc lập, tự do và phát triển dưới chế độ dân chủ cộng hòa; chuẩn bị điều kiện cho những thắng lợi tiếp theo của cách mạng Việt Nam.",
          fullCheck: (t) =>
            /(ki nguyen|ky nguyen).{0,25}(doc lap|tu do)/.test(t) &&
            /(nhay vot|buoc ngoat|thang loi tiep theo|chuan bi dieu kien)/.test(t),
          partialCheck: (t) =>
            /(ki nguyen|ky nguyen|nhay vot|buoc ngoat|thang loi tiep theo)/.test(t),
        },
      ],
    },

    "es-3": {
      id: "es-3",
      maxPoints: 1.0,
      mnemonic: "4 Tính chất (mỗi ý 0,25đ): Dân tộc • Nhân dân rộng lớn • Triệt để • Nhân văn",
      criteria: [
        {
          id: "es3-dt",
          title: "Tính dân tộc: đánh đổ thực dân, phong kiến, giành độc lập",
          points: 0.25,
          hint: "Giải thích: 'dân tộc' vì đánh đổ thực dân, phong kiến để giành độc lập cho dân tộc.",
          modelLine: "- Là một cuộc cách mạng mang tính dân tộc bởi nó đã thành công trong việc đánh đổ thực dân, phong kiến, giành độc lập cho dân tộc.",
          fullCheck: (t) =>
            /(tinh dan toc|mang tinh dan toc)/.test(t) &&
            /(doc lap|thuc dan|phong kien|danh do)/.test(t),
          partialCheck: (t) => /(tinh dan toc|danh do thuc dan)/.test(t),
        },
        {
          id: "es3-nd",
          title: "Tính nhân dân rộng lớn: mọi tầng lớp tham gia, không phân biệt giai cấp/tôn giáo",
          points: 0.25,
          hint: "Giải thích: 'nhân dân rộng lớn' vì mọi tầng lớp tham gia, không phân biệt giai cấp, địa vị, tôn giáo.",
          modelLine: "- Là một cuộc cách mạng nhân dân rộng lớn vì có sự tham gia của mọi tầng lớp, không phân biệt giai cấp, địa vị, tôn giáo.",
          fullCheck: (t) =>
            /(nhan dan rong lon|tinh nhan dan)/.test(t) &&
            /(moi tang lop|khong phan biet|giai cap|dia vi|ton giao|toan dan)/.test(t),
          partialCheck: (t) => /(nhan dan rong lon|moi tang lop|khong phan biet)/.test(t),
        },
        {
          id: "es3-td",
          title: "Tính triệt để: lật đổ hoàn toàn hệ thống áp bức, lập nhà nước VNDCCH",
          points: 0.25,
          hint: "Giải thích: 'triệt để' vì lật đổ hoàn toàn hệ thống cai trị áp bức, mở đường lập nước VNDCCH.",
          modelLine: "- Là một cuộc cách mạng triệt để, vì đã lật đổ hoàn toàn hệ thống cai trị áp bức, mở đường cho sự ra đời của nhà nước Việt Nam Dân chủ Cộng hòa.",
          fullCheck: (t) =>
            /(triet de)/.test(t) &&
            /(lat do hoan toan|he thong cai tri|ap buc|viet nam dan chu cong hoa|mo duong)/.test(t),
          partialCheck: (t) => /(triet de)/.test(t),
        },
        {
          id: "es3-nv",
          title: "Tính nhân văn: hướng tới xã hội công bằng, dân chủ, tôn trọng quyền con người",
          points: 0.25,
          hint: "Giải thích: 'nhân văn' vì hướng tới xã hội công bằng, dân chủ, tôn trọng và phát huy quyền con người.",
          modelLine: "- Cuộc cách mạng này mang đậm tính nhân văn vì nó không chỉ giải phóng dân tộc, mà còn hướng đến mục tiêu xây dựng một xã hội công bằng, dân chủ, nơi quyền con người được tôn trọng và phát huy.",
          fullCheck: (t) =>
            /(nhan van)/.test(t) &&
            /(quyen con nguoi|cong bang|dan chu|ton trong|phat huy)/.test(t),
          partialCheck: (t) => /(nhan van)/.test(t),
        },
      ],
    },

    "es-4": {
      id: "es-4",
      maxPoints: 1.0,
      mnemonic: "3 Ý vận dụng hiện nay: Đảng + MTTQ • Gắn kết mọi tầng lớp & kiều bào • Trách nhiệm thế hệ trẻ",
      criteria: [
        {
          id: "es4-mttq",
          title: "Củng cố khối đại đoàn kết dưới sự lãnh đạo của Đảng & nòng cốt MTTQ Việt Nam",
          points: 0.35,
          hint: "Có 'khối đại đoàn kết toàn dân tộc' + 'lãnh đạo của Đảng' + vai trò nòng cốt của 'Mặt trận Tổ quốc Việt Nam'.",
          modelLine: "- Củng cố và tăng cường khối đại đoàn kết toàn dân tộc dưới sự lãnh đạo của Đảng và vai trò nòng cốt của Mặt trận Tổ quốc Việt Nam.",
          fullCheck: (t) =>
            /(dai doan ket|doan ket toan dan)/.test(t) &&
            /(dang)/.test(t) &&
            /(mat tran to quoc)/.test(t),
          partialCheck: (t) =>
            /(dai doan ket|mat tran to quoc|doan ket toan dan)/.test(t),
        },
        {
          id: "es4-th",
          title: "Tập hợp mọi tầng lớp, dân tộc, tôn giáo & người VN ở nước ngoài vì mục tiêu chung",
          points: 0.35,
          hint: "Nêu 'tập hợp mọi tầng lớp, dân tộc, tôn giáo, người Việt Nam ở nước ngoài (kiều bào)' + mục tiêu 'dân giàu, nước mạnh, dân chủ, công bằng, văn minh'.",
          modelLine: "- Tập hợp, gắn kết rộng rãi mọi tầng lớp nhân dân, đồng bào các dân tộc, tôn giáo và người Việt Nam ở nước ngoài hướng tới mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh.",
          fullCheck: (t) =>
            /(tap hop|gan ket|ket noi).{0,35}(moi tang lop|dan toc|ton giao|nuoc ngoai|kieu bao)/.test(t) &&
            /(dan giau|nuoc manh|cong bang|van minh|muc tieu)/.test(t),
          partialCheck: (t) =>
            /(moi tang lop|ton giao|nguoi viet nam o nuoc ngoai|kieu bao|dan giau|nuoc manh)/.test(t),
        },
        {
          id: "es4-tre",
          title: "Phát huy đồng thuận, trách nhiệm công dân (thế hệ trẻ): lao động, văn hóa, chủ quyền",
          points: 0.3,
          hint: "Nêu 'đồng thuận/trách nhiệm công dân (thế hệ trẻ/học sinh)' gắn với 'lao động sáng tạo', 'bản sắc văn hóa' hoặc 'bảo vệ chủ quyền Tổ quốc'.",
          modelLine: "- Phát huy tinh thần đồng thuận, trách nhiệm công dân của mỗi cá nhân (đặc biệt là thế hệ trẻ) trong lao động sáng tạo, giữ gìn bản sắc văn hóa và bảo vệ vững chắc chủ quyền Tổ quốc.",
          fullCheck: (t) =>
            /(dong thuan|trach nhiem cong dan|the he tre|hoc sinh|gioi tre|moi ca nhan)/.test(t) &&
            /(lao dong sang tao|hoc tap|ban sac van hoa|chu quyen|bao ve.{0,12}to quoc)/.test(t),
          partialCheck: (t) =>
            /(trach nhiem cong dan|the he tre|hoc sinh|dong thuan|ban sac van hoa|chu quyen)/.test(t),
        },
      ],
    },
  };

  // =========================================================================
  // HISTORICAL & PHRASING ERROR DETECTORS (with exact raw spans!)
  // =========================================================================
  const ERROR_RULES = [
    {
      id: "err-cttg1",
      essays: ["es-1"],
      severity: "error",
      regex: /(?:chien tranh the gioi|cttg)\s*(?:thu\s*)?(?:nhat|mot|1\b|i\b)/g,
      fix: "Chiến tranh thế giới thứ hai",
      title: "Nhầm cuộc chiến tranh thế giới!",
      note: "Cách mạng tháng Tám năm 1945 diễn ra vào giai đoạn kết thúc Chiến tranh thế giới THỨ HAI (1939–1945), không phải thứ nhất!",
    },
    {
      id: "err-kq-quyetdinh",
      essays: ["es-1"],
      severity: "error",
      regex: /khach quan[^.\n;]{0,35}quyet dinh/g,
      fix: null,
      title: "Nhầm nguyên nhân quyết định!",
      note: "Chiến thắng của Đồng minh chỉ là điều kiện KHÁCH QUAN thuận lợi. Nguyên nhân QUYẾT ĐỊNH phải là nguyên nhân chủ quan (sự lãnh đạo đúng đắn của Đảng, đứng đầu là Chủ tịch Hồ Chí Minh).",
    },
    {
      id: "err-prep-years",
      essays: ["es-1"],
      severity: "error",
      regex: /chuan bi[^.\n;]{0,28}\b(?:5|10|20|25)\s*nam\b/g,
      fix: null,
      title: "Sai số năm chuẩn bị!",
      note: "Quá trình chuẩn bị cho Cách mạng tháng Tám kéo dài suốt **15 năm** (1930–1945), không phải 5/10/20 năm.",
    },
    {
      id: "err-phap-5nam",
      essays: ["es-2"],
      severity: "error",
      regex: /phap\s*\(?\s*(?:gan\s*)?5\s*nam\s*\)?/g,
      fix: "Pháp (hơn 80 năm)",
      title: "Tráo ngược số năm thống trị của Pháp và Nhật!",
      note: "Thực dân Pháp đô hộ nước ta **hơn 80 năm**, còn phát xít Nhật là **gần 5 năm**.",
    },
    {
      id: "err-nhat-80nam",
      essays: ["es-2"],
      severity: "error",
      regex: /nhat\s*\(?\s*(?:hon\s*)?80\s*nam\s*\)?/g,
      fix: "Nhật (gần 5 năm)",
      title: "Tráo ngược số năm thống trị của Nhật và Pháp!",
      note: "Phát xít Nhật thống trị **gần 5 năm** (1940–1945), còn thực dân Pháp là **hơn 80 năm**.",
    },
    {
      id: "err-xhcn-1945",
      essays: ["es-2", "es-3"],
      severity: "error",
      regex: /(?:nha nuoc\s+)?(?:cong hoa\s+)?xa hoi chu nghia\s+(?:viet nam|dau tien)/g,
      fix: "Việt Nam Dân chủ Cộng hòa — nhà nước dân chủ nhân dân đầu tiên ở Đông Nam Á",
      title: "Sai tên nước / tính chất nhà nước năm 1945!",
      note: "Năm 1945 khai sinh nước **Việt Nam Dân chủ Cộng hòa** (nhà nước dân chủ nhân dân đầu tiên ở ĐNA), chưa phải Cộng hòa XHCN Việt Nam (1976).",
    },
    {
      id: "warn-dcsvn-1945",
      essays: ["es-2"],
      severity: "warning",
      regex: /dang cong san viet nam/g,
      fix: "Đảng Cộng sản Đông Dương",
      title: "Nên dùng đúng tên lịch sử năm 1945!",
      note: "Giai đoạn 1930–1951 (bao gồm CMT8 năm 1945), tên gọi chuẩn trong SGK & đề cương là **Đảng Cộng sản Đông Dương**.",
    },
    {
      id: "err-vietminh-now",
      essays: ["es-4"],
      severity: "error",
      regex: /mat tran viet minh/g,
      fix: "Mặt trận Tổ quốc Việt Nam",
      title: "Nhầm tổ chức Mặt trận hiện nay!",
      note: "Thời kỳ hiện nay phải ghi **Mặt trận Tổ quốc Việt Nam** (Mặt trận Việt Minh là giai đoạn 1941–1951).",
    },
    {
      id: "warn-shorthand",
      essays: ["es-1", "es-2", "es-3", "es-4"],
      severity: "warning",
      regex: /\b(?:ko|k0|khg|hok|dc|vs)\b/g,
      fix: null,
      title: "Từ viết tắt không nên dùng khi viết giấy!",
      note: "Khi đi thi thật hãy viết đầy đủ (không, được, với...) để tránh bị giáo viên trừ điểm trình bày.",
    },
  ];

  function detectErrors(essayId, rawText) {
    const idxObj = buildStripIndex(rawText);
    const errors = [];
    const seenSpan = new Set();

    ERROR_RULES.forEach((rule) => {
      if (!rule.essays.includes(essayId)) return;
      rule.regex.lastIndex = 0;
      let m;
      while ((m = rule.regex.exec(idxObj.text)) !== null) {
        const sp = mapSpan(idxObj, m.index, m.index + m[0].length);
        if (!sp) continue;
        const key = `${sp.start}:${sp.end}:${rule.id}`;
        if (seenSpan.has(key)) continue;
        seenSpan.add(key);
        errors.push({
          id: rule.id,
          severity: rule.severity,
          start: sp.start,
          end: sp.end,
          matched: rawText.slice(sp.start, sp.end),
          fix: rule.fix,
          title: rule.title,
          note: rule.note,
        });
      }
    });

    errors.sort((a, b) => a.start - b.start || b.end - a.end);
    return errors;
  }

  function analyze(essayId, rawText) {
    const rubric = RUBRICS[essayId];
    if (!rubric) return null;
    const raw = String(rawText || "");
    const normAll = normHist(raw);
    const errors = detectErrors(essayId, raw);

    // Per-line breakdown
    const rawLines = raw.split(/\r?\n/);
    let cursor = 0;
    const lineAnalysis = rawLines.map((lineText, idx) => {
      const start = cursor;
      const end = cursor + lineText.length;
      cursor = end + 1;
      const normLine = normHist(lineText);
      const lineErrors = errors.filter((er) => er.start >= start && er.start <= end);
      const matchedIds = [];
      if (normLine.length >= 4) {
        rubric.criteria.forEach((c) => {
          if (c.fullCheck(normLine) || c.partialCheck(normLine)) {
            matchedIds.push(c.id);
          }
        });
      }
      return {
        index: idx,
        text: lineText,
        start,
        end,
        errors: lineErrors,
        matchedIds,
        isEmpty: !lineText.trim(),
      };
    });

    // Score each criterion on full essay text
    let score = 0;
    let fullCount = 0;
    let partialCount = 0;
    let missingCount = 0;
    const criteriaResults = rubric.criteria.map((c) => {
      let status = "missing";
      let earned = 0;
      if (normAll.length > 0 && c.fullCheck(normAll)) {
        status = "full";
        earned = c.points;
        fullCount++;
      } else if (normAll.length > 0 && c.partialCheck(normAll)) {
        status = "partial";
        earned = Math.round(c.points * 0.5 * 100) / 100;
        partialCount++;
      } else {
        missingCount++;
      }
      score += earned;
      return {
        id: c.id,
        title: c.title,
        points: c.points,
        earned,
        status,
        hint: c.hint,
        modelLine: c.modelLine,
      };
    });

    score = Math.round(score * 100) / 100;
    const score10 = rubric.maxPoints > 0 ? Math.round((score / rubric.maxPoints) * 100) / 10 : 0;

    // Gentle penalty notice for critical historical errors
    const criticalCount = errors.filter((e) => e.severity === "error").length;
    const fixableCritical = errors.filter((e) => e.severity === "error" && e.fix !== null).length;

    let verdict = "Chưa đủ ý — bám công thức từ khóa & bấm chèn ý thiếu để học thuộc nhanh!";
    if (score >= rubric.maxPoints * 0.92 && criticalCount === 0) {
      verdict = "Đỉnh chóp! Đủ trọn ý ăn max điểm — đi thi viết gọn như vậy là 10 điểm!";
    } else if (score >= rubric.maxPoints * 0.7 && criticalCount === 0) {
      verdict = "Rất ổn rồi! Bổ sung thêm 1 ý nhỏ còn thiếu là hốt trọn điểm!";
    } else if (criticalCount > 0) {
      verdict =
        fixableCritical > 0
          ? `Có ${criticalCount} lỗi kiến thức đỏ cần sửa ngay! Bấm "Sửa tất cả lỗi câu chữ" bên dưới.`
          : `Có ${criticalCount} lỗi diễn đạt/kiến thức đỏ cần tự sửa lại theo khung đỏ bên dưới!`;
    } else if (score >= rubric.maxPoints * 0.45) {
      verdict = "Đi đúng hướng rồi đó! Mở gợi ý từ khóa và chèn các ý còn thiếu để đủ barem.";
    }

    // Build non-duplicate insertion slots (place missing items after the last non-empty line)
    const lastNonEmpty = lineAnalysis.reduce((acc, ln) => (!ln.isEmpty ? ln.index : acc), -1);
    const insertionSlots = criteriaResults
      .filter((cr) => cr.status !== "full")
      .map((cr) => ({
        criterionId: cr.id,
        title: cr.title,
        status: cr.status,
        modelLine: cr.modelLine,
        afterLineIdx: lastNonEmpty,
      }));

    return {
      essayId,
      maxPoints: rubric.maxPoints,
      score,
      score10,
      fullCount,
      partialCount,
      missingCount,
      totalCriteria: rubric.criteria.length,
      criticalCount,
      criteriaResults,
      errors,
      lineAnalysis,
      insertionSlots,
      verdict,
      keywordHint: rubric.mnemonic,
    };
  }

  function applyAllFixes(essayId, rawText) {
    const raw = String(rawText || "");
    const errs = detectErrors(essayId, raw).filter((e) => e.fix !== null);
    if (!errs.length) return raw;
    // Apply from end to start to keep offsets valid
    errs.sort((a, b) => b.start - a.start);
    let out = raw;
    let lastStart = Infinity;
    errs.forEach((e) => {
      if (e.end > lastStart) return;
      out = out.slice(0, e.start) + e.fix + out.slice(e.end);
      lastStart = e.start;
    });
    return out;
  }

  function insertIdea(essayId, rawText, criterionId) {
    const rubric = RUBRICS[essayId];
    if (!rubric) return String(rawText || "");
    const crit = rubric.criteria.find((c) => c.id === criterionId);
    if (!crit) return String(rawText || "");
    const raw = String(rawText || "").trimEnd();
    if (normHist(raw).includes(normHist(crit.modelLine).slice(0, 28))) return raw;
    return raw ? `${raw}\n${crit.modelLine}` : crit.modelLine;
  }

  function insertAllMissing(essayId, rawText) {
    const res = analyze(essayId, rawText);
    if (!res) return String(rawText || "");
    let out = String(rawText || "").trimEnd();
    res.criteriaResults.forEach((cr) => {
      if (cr.status === "missing") {
        out = out ? `${out}\n${cr.modelLine}` : cr.modelLine;
      }
    });
    return out;
  }

  function getKeywordHint(essayId) {
    return RUBRICS[essayId] ? RUBRICS[essayId].mnemonic : "";
  }

  window.SU12_ESSAY_GRADER = {
    analyze,
    applyAllFixes,
    insertIdea,
    insertAllMissing,
    getKeywordHint,
  };
})();
