/* ==========================================================================
   Sinh học 12 (KNTT) — Automatic Essay Analyzer, Error Detector & Fixer
   100% Client-Side (offline & Vercel static compatible, zero external APIs)
   Attaches window.BIO12_ESSAY_GRADER
   ========================================================================== */
(function () {
  "use strict";

  const DIACRITIC_RE = /[\u0300-\u036f]/;
  const VN_ACCENT_TEST = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripDiacritics(str) {
    return String(str == null ? "" : str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function normAlleleSymbols(str) {
    return String(str == null ? "" : str)
      .replace(/ᴴ/g, "^H")
      .replace(/ʰ/g, "^h")
      .replace(/ᴬ/g, "^A")
      .replace(/ᵃ/g, "^a")
      .replace(/([Xx])\s*\^\s*\(\s*([HhAa])\s*\)/g, "$1^$2")
      .replace(/([Xx])\s*_\s*([HhAa])(?=$|[^A-Za-z0-9])/g, "$1^$2");
  }

  function normBio(str) {
    return expandStudentShorthand(stripDiacritics(normAlleleSymbols(str)))
      .replace(/[−–—]/g, "-")
      .replace(/[×·]/g, "x")
      .replace(/x\s*\^\s*([hyab])/g, "x$1")
      .replace(/(x[hyab])\s+(x[hyab])/g, "$1$2")
      .replace(/(x[hyab])\s+(y)/g, "$1$2")
      .replace(/(\d)\s*:\s*(\d)/g, "$1:$2")
      .replace(/(\d)\s*,\s*(\d)/g, "$1.$2")
      .replace(/(\d)\s*\/\s*(\d)/g, "$1/$2")
      .replace(/(\d)\s*%/g, "$1%")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Expand common Vietnamese student shorthand ONLY for rubric comprehension
  // (raw text & error detectors still see original shorthand so they can warn!)
  function expandStudentShorthand(stripped) {
    return String(stripped == null ? "" : stripped)
      .replace(/\b(?:ko|k0|khg|hok)\b/g, "khong")
      .replace(/\bk\b(?=\s+(?:co|lien|tuong|bi|the|phai|can|mang|xay|mac|duoc|binh|nam|bieu|truyen))/g, "khong")
      .replace(/\bdc\b/g, "duoc")
      .replace(/\b(?:bth|bt)\b/g, "binh thuong")
      .replace(/\bvs\b/g, "voi")
      .replace(/\bxs\b/g, "xac suat")
      .replace(/\bkg\b/g, "kieu gene")
      .replace(/\bslts\b/g, "sang loc truoc sinh")
      .replace(/\bslss\b/g, "sang loc so sinh")
      .replace(/\bdtyh\b/g, "di truyen y hoc")
      .replace(/\b(?:dttv|tvdt)\b/g, "di truyen tu van")
      .replace(/\bgp\b/g, "giam phan")
      .replace(/\bnp\b/g, "nguyen phan")
      .replace(/\bnsx\b/g, "nst")
      .replace(/\bnhiem\s+sac\s+the\b/g, "nst")
      .replace(/\bdan\s+ong\b/g, "nam gioi")
      .replace(/\bphu\s+nu\b/g, "nu gioi")
      .replace(/\bbieu\s+hinh(?=\s+(?:ra|thanh|kieu|o))/g, "bieu hien")
      .replace(/\bbao\s+la\s+gom\b/g, "bao gom")
      .replace(/\ballele\s+tuong\s+dong\b/g, "allele tuong ung");
  }

  // Build 1-to-1 parallel stripped string + raw index maps so any match on
  // stripped text slices the exact original substring in rawText.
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
        if (endMap.length > 0) {
          endMap[endMap.length - 1] = i + step;
        }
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
        if (endMap.length > 0) {
          endMap[endMap.length - 1] = i + step;
        }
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
    return {
      start: idxObj.startMap[sStart],
      end: idxObj.endMap[sEnd - 1],
    };
  }

  function clauseBefore(strippedText, pos) {
    const slice = strippedText.slice(Math.max(0, pos - 48), pos);
    const sep = Math.max(
      slice.lastIndexOf("."),
      slice.lastIndexOf(";"),
      slice.lastIndexOf("\n"),
      slice.lastIndexOf("?"),
      slice.lastIndexOf("!")
    );
    return sep >= 0 ? slice.slice(sep + 1) : slice;
  }

  function stripBenignNegations(str) {
    return String(str == null ? "" : str)
      .replace(/\b(?:vung\s+)?khong\s+tuong\s+dong\b/g, " ")
      .replace(/\bkhong\s+lien\s+quan\b/g, " ")
      .replace(/\bkhong\s+(?:bi\s+|mac\s+)?benh(?:\s+pku|\s+mau\s+kho\s+dong)?\b/g, " ")
      .replace(/\bkhong\s+mang\b/g, " ")
      .replace(/\bkhong\s+co\s+(?:allele|alen|gene?)\s+tuong\s+(?:ung|dong)\b/g, " ")
      .replace(/\bkhong\s+hoan\s+toan\b/g, " ")
      .replace(/\bxet\s+nghiem\b/g, " ")
      .replace(/\b(?:1|2|hai|mot|cac|nhieu|moi|so|nhung)\s+loai\b/g, " ");
  }

  function hasNegativeContext(strippedText, pos) {
    const ctx = stripBenignNegations(clauseBefore(strippedText, pos));
    return /\b(khong|chang|neu|gia su|gia thiet|xet\s+(?:truong\s+hop|gene?|benh)|truong hop|loai\s+(?:tru|bo|ra|di)|bi\s+loai|da\s+loai|nen\s+loai|cung\s+loai|mau thuan|vo li|vo ly|trai nguoc|sai|nham|khong the|tranh|khac voi)\b/.test(ctx);
  }

  function hasNegationInside(strippedSlice) {
    const cleaned = stripBenignNegations(strippedSlice);
    return /\b(khong|chang|neu|gia su|loai\s+(?:tru|bo|ra|di)|bi\s+loai|da\s+loai|nen\s+loai|cung\s+loai|mau thuan|vo li|vo ly|trai nguoc|khong the|tranh|khac voi)\b/.test(cleaned);
  }

  function hasContradictionAfter(strippedText, endPos) {
    const slice = strippedText.slice(endPos, endPos + 70);
    const sep = [slice.indexOf("."), slice.indexOf(";"), slice.indexOf("\n"), slice.indexOf("?"), slice.indexOf("!")]
      .filter((i) => i >= 0);
    const end = sep.length ? Math.min(...sep) : slice.length;
    const after = stripBenignNegations(slice.slice(0, end));
    return /\b(mau thuan|vo li|vo ly|loai\s+(?:tru|bo|ra|di)|bi\s+loai|da\s+loai|nen\s+loai|cung\s+loai|khong thoa|sai|khong the)\b/.test(after);
  }

  // Case-preserving helper for single-word replacements at start of sentence
  function matchCase(original, replacement) {
    if (!original || !replacement) return replacement;
    if (original === original.toUpperCase() && original.length <= 4 && replacement.length <= 6) {
      return replacement.toUpperCase();
    }
    if (
      original[0] &&
      original[0] === original[0].toUpperCase() &&
      original[0] !== original[0].toLowerCase() &&
      replacement[0] &&
      replacement[0] === replacement[0].toLowerCase()
    ) {
      return replacement[0].toUpperCase() + replacement.slice(1);
    }
    return replacement;
  }

  // ==========================================================================
  // GLOBAL WORDING, SPELLING & KNTT TERMINOLOGY RULES
  // Run on raw text so accented distinctions remain accurate (no false alarms
  // on unaccented typing or correct KNTT model answers).
  // ==========================================================================
  const GLOBAL_WORDING_RULES = [
    {
      id: "w_nst_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(nhi[êễểệe]m\s*s[ăắặ]t\s*th[êểe]|nhi[ểẻ]\s*m\s*s[ắa]c\s*th[ểe])(?=$|[^\p{L}])/giu,
      fixTo: "nhiễm sắc thể",
      label: "Sai chính tả thuật ngữ NST",
      reason: "Viết đúng phải là “nhiễm sắc thể” (sắc chứ không phải sắt).",
    },
    {
      id: "w_sangloc_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(s[àáảãạa]n\s*l[ọoôộ]c|sàng\s*lộ[ck]|sàng\s*lộc)(?=$|[^\p{L}])/giu,
      fixTo: "sàng lọc",
      label: "Sai chính tả: “sàng lọc”",
      reason: "Viết đúng chính tả là “sàng lọc” (có chữ g ở cuối tiếng “sàng”).",
    },
    {
      id: "w_ditruyen_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(di\s+tuy[ềèéẻẽẹêếềểễệ]n|di\s+truyên)(?=$|[^\p{L}])/giu,
      fixTo: "di truyền",
      label: "Sai chính tả: “di truyền”",
      reason: "Viết đúng là “di truyền” (truyền có dấu huyền, phụ âm tr).",
    },
    {
      id: "w_giamphan_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))gi[ảa]m\s+phần(?=$|[^\p{L}])/giu,
      fixTo: "giảm phân",
      label: "Sai dấu: “giảm phân”",
      reason: "Phải viết là “giảm phân” (phân chia), không phải “giảm phần”.",
    },
    {
      id: "w_nguyenphan_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))nguy[êe]n\s+phần(?=$|[^\p{L}])/giu,
      fixTo: "nguyên phân",
      label: "Sai dấu: “nguyên phân”",
      reason: "Phải viết là “nguyên phân” (phân chia), không phải “nguyên phần”.",
    },
    {
      id: "w_phahe_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))ph[ảa]\s+h[êéèẻẽ](?=$|[^\p{L}])/giu,
      fixTo: "phả hệ",
      label: "Sai dấu: “phả hệ”",
      reason: "Viết đúng là “phả hệ” (hệ có dấu nặng).",
    },
    {
      id: "w_giapha",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))s[ơo]\s+đ[ồo]\s+gia\s+ph[ảa](?=$|[^\p{L}])/giu,
      fixTo: "sơ đồ phả hệ",
      label: "Diễn đạt chuẩn thuật ngữ Sinh 12",
      reason: "Trong Sinh học 12 dùng chuẩn thuật ngữ “sơ đồ phả hệ” thay cho “sơ đồ gia phả”.",
    },
    {
      id: "w_xacsuat_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(x[áa]t\s*su[ấa]t|x[áa]c\s*xu[ấa]t|x[áa]t\s*xu[ấa]t)(?=$|[^\p{L}])/giu,
      fixTo: "xác suất",
      label: "Sai chính tả: “xác suất”",
      reason: "Lỗi cực hay gặp khi đi thi! Viết đúng là “xác suất” (c…s…), không phải “xác xuất”.",
    },
    {
      id: "w_alen",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))alen(?=$|[^\p{L}])/giu,
      fixTo: "allele",
      label: "Thuật ngữ cũ “alen” → “allele”",
      reason: "SGK Sinh học 12 Kết nối tri thức mới viết chuẩn quốc tế là “allele” thay cho “alen”.",
    },
    {
      id: "w_gen",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))gen(?=$|[^\p{L}])/giu,
      fixTo: "gene",
      label: "Thuật ngữ cũ “gen” → “gene”",
      reason: "SGK Sinh học 12 Kết nối tri thức mới dùng “gene” thay cho “gen”.",
    },
    {
      id: "w_axit_amin",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(?:axit|a[\s-]*x[ií]t)\s+amin(?=$|[^\p{L}])/giu,
      fixTo: "amino acid",
      label: "Thuật ngữ cũ “axit amin” → “amino acid”",
      reason: "SGK Sinh học 12 KNTT mới dùng chuẩn “amino acid”.",
    },
    {
      id: "w_cromatit",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))cr[ôo]matit(?=$|[^\p{L}])/giu,
      fixTo: "chromatid",
      label: "Thuật ngữ cũ “crômatit” → “chromatid”",
      reason: "SGK Sinh học 12 KNTT mới dùng chuẩn “chromatid”.",
    },
    {
      id: "w_pku_old",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))ph[êe]nink[êe]t[ôo]\s*ni[ệe]u(?=$|[^\p{L}])/giu,
      fixTo: "phenylketonuria (PKU)",
      label: "Thuật ngữ cũ → chuẩn KNTT",
      reason: "SGK Sinh học 12 KNTT dùng tên chuẩn quốc tế “phenylketonuria (PKU)”.",
    },
    {
      id: "w_colloquial_birth",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))đẻ\s+(?:ra|con)(?=$|[^\p{L}])/giu,
      fixTo: "sinh con",
      label: "Diễn đạt đời thường → học thuật",
      reason: "Trong bài thi tự luận nên dùng từ học thuật “sinh con” thay cho cách nói đời thường.",
    },
    {
      id: "w_tivandung_nst_gioi",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))k[ểe]\s*chuy[ệe]n\s*di\s*truy[ềe]n(?=$|[^\p{L}])/giu,
      fixTo: "di truyền",
      label: "Diễn đạt chưa học thuật",
      reason: "Dùng thuật ngữ ngắn gọn, chính xác “di truyền”.",
    },
    {
      id: "w_lay_truyen",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))lây\s+(?:truyền|nhiễm)(?=\s+(?:bệnh|cho|sang|từ|qua))/giu,
      fixTo: "di truyền",
      label: "Sai diễn đạt: “di truyền” ≠ “lây truyền”",
      reason: "Bệnh di truyền được truyền qua gene từ bố mẹ sang con — dùng từ “di truyền”, không dùng “lây truyền” như bệnh truyền nhiễm!",
    },
    {
      id: "w_nsx_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))nsx(?=$|[^\p{L}])/giu,
      fixTo: "NST",
      label: "Gõ nhầm “NSX” → “NST”",
      reason: "NSX là “nhà sản xuất” rồi 😅 — trong Sinh học viết đúng là “NST” (nhiễm sắc thể) nhé!",
    },
    {
      id: "w_bieuhinh_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))bi[ểe]u\s+h[ìi]nh(?=\s+(?:ra|th[àa]nh|ki[ểe]u|[ởo]))/giu,
      fixTo: "biểu hiện",
      label: "Gõ nhầm “biểu hình” → “biểu hiện”",
      reason: "Động từ chuẩn là “biểu hiện” (biểu hiện ra kiểu hình), không phải “biểu hình” nhé!",
    },
    {
      id: "w_baolagom",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))bao\s+l[àa]\s+g[ồo]m(?=$|[^\p{L}])/giu,
      fixTo: "bao gồm",
      label: "Thừa chữ “bao là gồm” → “bao gồm”",
      reason: "Bỏ chữ “là” để câu văn gọn, mượt và chuẩn xác hơn.",
    },
    {
      id: "w_allele_tuongdong",
      category: "expression",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(?:allele|alen)\s+t[ươu][ơo]ng\s+đ[ồo]ng(?=$|[^\p{L}])/giu,
      fixTo: "allele tương ứng",
      label: "Chưa chuẩn diễn đạt: “allele tương ứng”",
      reason: "Cặp NST mới gọi là “tương đồng”, còn allele đối diện trên NST kia trong SGK KNTT gọi chuẩn là “allele tương ứng”.",
    },
    {
      id: "w_short_ko",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(?:ko|k0|khg)(?=$|[^\p{L}])/giu,
      fixTo: "không",
      label: "Viết tắt “ko” → “không”",
      reason: "Hệ thống vẫn hiểu ý bạn viết tắt, nhưng khi làm bài tự luận trên giấy thi nhớ viết đầy đủ “không” nhé!",
    },
    {
      id: "w_short_dc",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))(?:đc|dc)(?=$|[^\p{L}])/giu,
      fixTo: "được",
      label: "Viết tắt “đc” → “được”",
      reason: "Nên viết đầy đủ “được” trong bài thi tự luận để đảm bảo hình thức trình bày.",
    },
    {
      id: "w_short_bth",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))bth(?=$|[^\p{L}])/giu,
      fixTo: "bình thường",
      label: "Viết tắt “bth” → “bình thường”",
      reason: "Nên viết đầy đủ “bình thường” trong bài thi tự luận.",
    },
    {
      id: "w_thutinh_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))th[ụu]\s+t[ìi]nh(?=$|[^\p{L}])/giu,
      fixTo: "thụ tinh",
      label: "Gõ nhầm “thụ tình” → “thụ tinh”",
      reason: "Viết đúng thuật ngữ Sinh học là “thụ tinh” (không dấu huyền ở tiếng “tinh”).",
    },
    {
      id: "w_tinhtrang_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))t[íi]nh\s+tr[ạa]n(?=$|[^\p{L}])/giu,
      fixTo: "tính trạng",
      label: "Gõ thiếu chữ: “tính trạng”",
      reason: "Viết đúng là “tính trạng” (có chữ g ở cuối tiếng “trạng”).",
    },
    {
      id: "w_dotbien_typo",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))đ[ộo]t\s+bi[ếe]ng(?=$|[^\p{L}])/giu,
      fixTo: "đột biến",
      label: "Sai chính tả: “đột biến”",
      reason: "Viết đúng là “đột biến” (biến, không có chữ g ở cuối).",
    },
    {
      id: "w_short_vs",
      category: "spelling",
      mode: "raw",
      regex: /(?:^|(?<=[^\p{L}]))vs(?=$|[^\p{L}])/giu,
      fixTo: "với",
      label: "Viết tắt “vs” → “với”",
      reason: "Nên viết đầy đủ “với” trong bài thi tự luận để giữ văn phong học thuật.",
    },
  ];

  // ==========================================================================
  // PER-ESSAY FACTUAL ERROR DETECTORS + RUBRICS (pdf_es142 .. pdf_es147)
  // ==========================================================================
  const ESSAY_SPECS = {
    pdf_es142: {
      title: "NST giới tính & đặc điểm di truyền trên vùng không tương đồng X, Y",
      hints: [
        {
          title: "Mức 1 • Khung sườn ý chính",
          body: "1) Nêu định nghĩa NST giới tính (có 2 loại gene gì?).\n2) Nêu quy luật di truyền & hướng truyền của gene trên vùng không tương đồng NST X.\n3) Giải thích vì sao nam giới (XY) dễ biểu hiện tính trạng lặn trên X.\n4) Nêu quy luật di truyền của gene trên vùng không tương đồng NST Y.",
        },
        {
          title: "Mức 2 • Từ khóa mồi chuẩn SGK KNTT",
          body: "• gene xác định giới tính • tính trạng liên quan/không liên quan giới tính\n• di truyền chéo (bố → con gái, mẹ → con trai)\n• nam giới (XY), chỉ cần 1 allele lặn trên X, trên Y không có allele tương ứng\n• di truyền thẳng, bố → 100% con trai, chỉ biểu hiện ở nam giới",
        },
        {
          title: "Mức 3 • Khung điền khuyết (bấm nút bên dưới để chép tự điền)",
          body: "- NST giới tính mang gene ___ và các gene quy định ___.\n- Gene vùng không tương đồng NST X: có hiện tượng ___ (bố truyền X cho ___, mẹ truyền X cho ___). Ở nam giới (XY), chỉ cần ___ trên X đã biểu hiện vì trên Y không có ___.\n- Gene vùng không tương đồng NST Y: có hiện tượng ___ từ bố cho ___ (chỉ biểu hiện ở ___).",
        },
      ],
      blankTemplate: "- NST giới tính là loại NST mang gene ___ và các gene quy định những tính trạng ___.\n- Đặc điểm di truyền của gene trên vùng không tương đồng của NST X: có hiện tượng ___ (bố truyền NST X cho ___, mẹ truyền NST X cho ___). Ở nam giới (XY), chỉ cần mang ___ allele lặn trên X đã biểu hiện vì trên Y không có ___.\n- Đặc điểm di truyền của gene trên vùng không tương đồng của NST Y: có hiện tượng ___ từ bố cho ___ (chỉ biểu hiện ở ___).",
      factualRules: [
        {
          id: "f142_only_sex",
          mode: "stripped",
          regex: /chi\s+(?:mang|chua)\s+gene?\s+(?:xac\s+dinh|quy\s+dinh)\s+gioi\s+tinh/gi,
          fixTo: "mang gene xác định giới tính và các gene quy định những tính trạng liên quan hoặc không liên quan đến giới tính",
          label: "Thiếu bản chất khái niệm NST giới tính",
          reason: "NST giới tính KHÔNG chỉ mang gene xác định giới tính — nó còn mang cả các gene quy định tính trạng thường/tính trạng liên quan hoặc không liên quan đến giới tính (ví dụ: gene quy định đông máu, phân biệt màu sắc…).",
        },
        {
          id: "f142_x_thang",
          mode: "stripped",
          regex: /(?:gene?\s+(?:tren|nam\s+tren)\s+(?:vung\s+khong\s+tuong\s+dong\s+(?:cua\s+)?)?(?:nst\s+(?:gioi\s+tinh\s+)?)?x\b)(?:(?![.,;\n]|\by\b|cheo).){0,32}(di\s+truyen\s+thang)/gi,
          groupFix: 1,
          fixTo: "di truyền chéo",
          label: "Nhầm ngược quy luật NST X với Y!",
          reason: "Gene trên vùng không tương đồng của NST X có hiện tượng DI TRUYỀN CHÉO (bố truyền X cho con gái, mẹ truyền X cho con trai), KHÔNG phải di truyền thẳng (đó là NST Y).",
        },
        {
          id: "f142_y_cheo",
          mode: "stripped",
          regex: /(?:gene?\s+(?:tren|nam\s+tren)\s+(?:vung\s+khong\s+tuong\s+dong\s+(?:cua\s+)?)?(?:nst\s+(?:gioi\s+tinh\s+)?)?y\b)(?:(?![.,;\n]|\bx\b|thang).){0,32}(di\s+truyen\s+cheo)/gi,
          groupFix: 1,
          fixTo: "di truyền thẳng",
          label: "Nhầm ngược quy luật NST Y với X!",
          reason: "Gene trên vùng không tương đồng của NST Y có hiện tượng DI TRUYỀN THẲNG từ bố cho 100% con trai (vì chỉ nam có Y), KHÔNG phải di truyền chéo (đó là NST X).",
        },
        {
          id: "f142_bo_x_trai",
          mode: "stripped",
          regex: /bo\s+truyen\s+(?:nst\s+)?x\s+cho\s+con\s+trai/gi,
          fixTo: "bố truyền NST X cho con gái",
          label: "Sai chiều di truyền của bố",
          reason: "Bố (XY) luôn truyền NST Y cho con trai (XY) và truyền NST X cho con gái (XX) — không truyền X cho con trai!",
        },
        {
          id: "f142_bo_y_gai",
          mode: "stripped",
          regex: /bo\s+truyen\s+(?:nst\s+)?y\s+cho\s+con\s+gai/gi,
          fixTo: "bố truyền NST X cho con gái",
          label: "Sai chiều di truyền của bố",
          reason: "Bố (XY) truyền NST X cho con gái (XX) và truyền NST Y cho con trai (XY) — không truyền Y cho con gái!",
        },
        {
          id: "f142_trai_x_bo",
          mode: "stripped",
          regex: /con\s+trai\s+nhan\s+(?:nst\s+)?x\s+tu\s+bo/gi,
          fixTo: "con trai nhận NST X từ mẹ",
          label: "Sai nguồn gốc NST X ở con trai",
          reason: "Con trai (XY) nhận NST Y từ bố và nhận NST X từ MẸ (không nhận X từ bố).",
        },
        {
          id: "f142_gai_y_bo",
          mode: "stripped",
          regex: /con\s+gai\s+nhan\s+(?:nst\s+)?y\s+tu\s+bo/gi,
          fixTo: "con gái nhận NST X từ bố",
          label: "Sai: con gái (XX) không nhận NST Y",
          reason: "Con gái có cặp NST XX nên nhận 1 NST X từ bố và 1 NST X từ mẹ — không nhận Y từ bố.",
        },
        {
          id: "f142_y_has_allele",
          mode: "stripped",
          guardNoContradiction: true,
          regex: /tren\s+(?:nst\s+)?y\s+co\s+(?:allele|alen|gene?)\s+tuong\s+(?:ung|dong)/gi,
          fixTo: "trên Y không có allele tương ứng",
          label: "Sai: vùng không tương đồng trên Y không có allele tương ứng",
          reason: "Gene nằm trên vùng không tương đồng của NST X thì trên NST Y KHÔNG có allele tương ứng.",
        },
        {
          id: "f142_me_y",
          mode: "stripped",
          regex: /me\s+truyen\s+(?:nst\s+)?y\b/gi,
          fixTo: "bố truyền NST Y",
          label: "Sai: mẹ không có NST Y",
          reason: "Nữ giới có cặp NST XX nên mẹ hoàn toàn KHÔNG có NST Y để truyền. Chỉ có bố (XY) mới truyền NST Y cho con trai.",
        },
        {
          id: "f142_nam_2_allele",
          mode: "stripped",
          regex: /(?:nam\s+gioi|o\s+nam(?:\s+gioi)?)(?:(?![.,;\n]|\bnu\b|con\s+gai|\bxx\b|chi\s+can\s+(?:1|mot)).){0,36}(?:can\s+2|phai\s+co\s+2|dong\s+hop\s+lan)(?:\s*(?:allele|alen|gene?)\s*lan\s*(?:moi\s+bieu\s+hien)?)?/gi,
          fixTo: "ở nam giới (XY), chỉ cần mang 1 allele lặn trên vùng không tương đồng của X đã biểu hiện thành kiểu hình",
          label: "Sai số lượng allele ở nam giới (XY)",
          reason: "Nam giới chỉ có 1 NST X (cặp XY) và trên Y không có allele tương ứng, nên CHỈ CẦN 1 allele lặn trên X đã biểu hiện thành kiểu hình bệnh/tính trạng lặn.",
        },
        {
          id: "f142_trao_doi_cheo",
          mode: "stripped",
          regex: /trao\s+doi\s+cheo/gi,
          fixTo: "di truyền chéo",
          label: "Nhầm thuật ngữ: “trao đổi chéo” ≠ “di truyền chéo”!",
          reason: "“Trao đổi chéo” là cơ chế hoán vị gene ở kì đầu giảm phân I; còn đặc điểm của gene trên vùng không tương đồng của NST X phải gọi chuẩn là “di truyền chéo” (bố → con gái, mẹ → con trai) nhé!",
        },
        {
          id: "f142_y_both_sex",
          mode: "stripped",
          regex: /(?:(?:nam\s+)?tren\s+(?:vung\s+khong\s+tuong\s+dong\s+(?:cua\s+)?)?(?:nst\s+(?:gioi\s+tinh\s+)?)?y\b)(?:(?![.,;\n]|\bx\b|khong\s+co\s+(?:allele|alen|gene?)).){0,50}(?:bieu\s+hien\s+o\s+ca\s+nam\s+va\s+nu|truyen\s+cho\s+con\s+gai)/gi,
          fixTo: "trên vùng không tương đồng của NST Y: di truyền thẳng từ bố cho 100% con trai (chỉ biểu hiện ở nam giới)",
          label: "Sai đối tượng biểu hiện của NST Y",
          reason: "Con gái (XX) không nhận NST Y từ bố, nên gene nằm trên vùng không tương đồng của NST Y CHỈ biểu hiện ở nam giới.",
        },
      ],
      wordingRules: [
        {
          id: "w142_truyen_thang",
          category: "expression",
          mode: "raw",
          regex: /(?<!di\s)(?:^|(?<=[^\p{L}]))truy[ềe]n\s+th[ẳa]ng(?=$|[^\p{L}])/giu,
          fixTo: "di truyền thẳng",
          label: "Nên viết đủ cụm “di truyền thẳng”",
          reason: "Ý đúng rồi! Viết đầy đủ cụm chuẩn SGK là “di truyền thẳng” cho chắc điểm nhé.",
        },
        {
          id: "w142_truyen_het",
          category: "expression",
          mode: "raw",
          regex: /(?:^|(?<=[^\p{L}]))truy[ềe]n\s+h[ếe]t\s+cho\s+con\s+trai(?=$|[^\p{L}])/giu,
          fixTo: "di truyền thẳng từ bố cho 100% con trai",
          label: "Diễn đạt chuẩn SGK hơn",
          reason: "Nên diễn đạt chuẩn học thuật là “di truyền thẳng từ bố cho 100% con trai”.",
        },
      ],
      rubric: [
        {
          id: "c142_def",
          shortName: "Định nghĩa NST giới tính",
          label: "Định nghĩa NST giới tính (mang gene xác định giới tính + gene tính trạng khác)",
          weight: 2.5,
          hint: "Cần nêu đủ 2 vế: mang gene xác định giới tính VÀ các gene quy định tính trạng khác (liên quan/không liên quan giới tính).",
          sampleSentence: "- Nhiễm sắc thể giới tính là loại nhiễm sắc thể mang gene xác định giới tính và các gene quy định những tính trạng liên quan hoặc không liên quan đến giới tính.",
          starter: "NST giới tính mang gene ___ và các gene quy định những tính trạng ___.",
          matchGroups: [
            { tag: "gene xác định giới tính", re: /(xac dinh gioi tinh|quy dinh gioi tinh|qui dinh gioi tinh)/ },
            { tag: "gene quy định tính trạng khác", re: /(tinh trang (?:lien quan|khong lien quan|thuong|khac)|cac gene khac|lien quan.*khong lien quan|gene\s+(?:quy dinh|qui dinh|khac)\s+(?:cac\s+|nhung\s+)?tinh trang)/ },
          ],
        },
        {
          id: "c142_x_cheo",
          shortName: "Gene NST X (di truyền chéo)",
          label: "Gene vùng không tương đồng X: di truyền chéo (bố → con gái, mẹ → con trai)",
          weight: 2.5,
          hint: "Nêu rõ cụm 'di truyền chéo' và hướng truyền: bố truyền X cho con gái, mẹ truyền X cho con trai.",
          sampleSentence: "- Đặc điểm di truyền của gene trên vùng không tương đồng của NST X: Có hiện tượng di truyền chéo (bố truyền NST X cho con gái, mẹ truyền NST X cho con trai).",
          starter: "Gene trên vùng không tương đồng của NST X có hiện tượng ___ (bố truyền X cho ___, mẹ truyền X cho ___).",
          matchGroups: [
            { tag: "cụm 'di truyền chéo'", re: /(di truyen cheo|truyen cheo)/ },
            { tag: "hướng truyền bố → con gái, mẹ → con trai", re: /(bo[^.\n;]{0,30}(?:con gai|nu)|me[^.\n;]{0,30}(?:con trai|nam))/ },
          ],
        },
        {
          id: "c142_x_male",
          shortName: "Biểu hiện ở nam (XY)",
          label: "Biểu hiện ở nam giới (XY): chỉ cần 1 allele lặn trên X đã biểu hiện",
          weight: 2.5,
          hint: "Phải nhấn mạnh ở nam (XY) chỉ cần 1 allele lặn trên X đã biểu hiện vì trên Y không có allele tương ứng.",
          sampleSentence: "- Ở nam giới (XY), chỉ cần mang 1 allele lặn trên vùng không tương đồng của X đã biểu hiện thành kiểu hình (vì trên Y không có allele tương ứng).",
          starter: "Ở nam giới (XY), chỉ cần mang ___ allele lặn trên X đã biểu hiện vì trên Y không có ___.",
          matchGroups: [
            { tag: "đối tượng nam giới (XY)", re: /\b(nam gioi|gioi nam|o nam|o con trai|xy)\b|nam\s*\(/ },
            { tag: "chỉ cần 1 allele lặn trên X / Y không có allele tương ứng", re: /(chi can\s*(?:1|mot)?\s*(?:mang\s*)?(?:allele|alen|gene?)\s*lan|1\s*(?:allele|alen|gene?)\s*lan|mot\s*(?:allele|alen|gene?)\s*lan|khong co\s*(?:allele|alen|gene?)\s*tuong\s*(?:ung|dong)|tren y khong co|y khong co)/ },
          ],
        },
        {
          id: "c142_y_thang",
          shortName: "Gene NST Y (di truyền thẳng)",
          label: "Gene vùng không tương đồng Y: di truyền thẳng từ bố cho 100% con trai",
          weight: 2.5,
          hint: "Nêu rõ cụm 'di truyền thẳng', bố → 100% con trai, chỉ biểu hiện ở nam giới.",
          sampleSentence: "- Đặc điểm di truyền của gene trên vùng không tương đồng của NST Y: Có hiện tượng di truyền thẳng từ bố cho 100% con trai (chỉ biểu hiện ở nam giới).",
          starter: "Gene trên vùng không tương đồng của NST Y có hiện tượng ___ từ bố cho ___ (chỉ biểu hiện ở ___).",
          matchGroups: [
            { tag: "di truyền thẳng", re: /(di truyen thang|truyen thang)/ },
            { tag: "bố → 100% con trai / chỉ ở nam", re: /(100%[^.\n;]{0,28}(?:con trai|nam|bo)|toan bo con trai|tat ca con trai|chi[^.\n;]{0,20}(?:nam|con trai)|bo[^.\n;]{0,25}con trai)/ },
          ],
        },
      ],
    },

    pdf_es143: {
      title: "Di truyền y học, tư vấn di truyền và ý nghĩa sàng lọc trước sinh",
      hints: [
        {
          title: "Mức 1 • Khung sườn ý chính",
          body: "1) Nêu khái niệm di truyền y học (ứng dụng vào y học làm gì?).\n2) Nêu khái niệm di truyền tư vấn (3 việc chính).\n3) Kể đúng thứ tự 3 bước quy trình tư vấn di truyền.\n4) Nêu ý nghĩa của sàng lọc trước sinh (làm lúc nào & để làm gì?).",
        },
        {
          title: "Mức 2 • Từ khóa mồi chuẩn SGK KNTT",
          body: "• giải thích nguyên nhân, chẩn đoán, phòng ngừa, điều trị\n• cung cấp thông tin, dự đoán nguy cơ ở đời con, lời khuyên\n• B1: thu thập thông tin, lập phả hệ, xét nghiệm → B2: quy luật, tính xác suất/nguy cơ → B3: lời khuyên hôn nhân/sinh sản\n• phát hiện sớm bất thường NST/gene của thai nhi trong bụng mẹ, hạn chế trẻ dị tật nặng",
        },
        {
          title: "Mức 3 • Khung điền khuyết",
          body: "- Di truyền y học: ứng dụng di truyền học người vào y học để ___, ___, ___ và ___ bệnh, tật di truyền.\n- Di truyền tư vấn: cung cấp ___, dự đoán ___ ở đời con và đưa ra ___.\n- 3 bước: (1) ___ → (2) ___ → (3) ___.\n- Sàng lọc trước sinh: phát hiện sớm ___ của thai nhi ngay từ ___, giúp hạn chế ___.",
        },
      ],
      blankTemplate: "- Di truyền y học: Là ngành ứng dụng hiểu biết về di truyền học người vào y học để giải thích ___, ___, ___ và ___ bệnh, tật di truyền.\n- Di truyền tư vấn: Là lĩnh vực cung cấp ___, dự đoán ___ ở đời con và đưa ra ___ cho cá nhân, gia đình.\n- Quy trình 3 bước: (1) Thu thập ___, lập ___ và xét nghiệm → (2) Xác định ___, tính ___ ở đời con → (3) Đưa ra ___ về hôn nhân, sinh sản và chăm sóc.\n- Ý nghĩa sàng lọc trước sinh: Phát hiện sớm các bất thường về ___ của thai nhi ngay từ ___, kịp thời tư vấn/điều trị và hạn chế sinh ra trẻ ___.",
      factualRules: [
        {
          id: "f143_slts_cure",
          mode: "stripped",
          regex: /sang\s+loc\s+truoc\s+sinh[^.\n,;]{0,48}(?:chua\s+khoi|chua\s+dut|sua\s+chua\s+gene?|(?:thuc\s+hien|tien\s+hanh|lam)\s+(?:sau\s+(?:khi\s+)?sinh|khi\s+tre\s+(?:moi\s+)?(?:chao\s+doi|ra\s+doi|sinh\s+ra)))/gi,
          fixTo: "sàng lọc trước sinh giúp phát hiện sớm các bất thường về NST hoặc gene của thai nhi ngay từ trong bụng mẹ để kịp thời tư vấn, điều trị sớm hoặc chăm sóc phù hợp",
          label: "Hiểu sai vai trò sàng lọc trước sinh",
          reason: "Sàng lọc TRƯỚC SINH là thực hiện khi thai còn trong bụng mẹ nhằm PHÁT HIỆN SỚM bất thường NST/gene để tư vấn và can thiệp kịp thời — không phải tự chữa khỏi/sửa chữa gene hay làm sau khi sinh.",
        },
        {
          id: "f143_tv_cure",
          mode: "stripped",
          regex: /(?:tu\s+van\s+di\s+truyen|di\s+truyen\s+tu\s+van)[^.\n,;]{0,36}(?:phau\s+thuat|ke\s+thuoc|chua\s+benh\s+truc\s+tiep)/gi,
          fixTo: "di truyền tư vấn cung cấp thông tin, dự đoán nguy cơ mắc bệnh/tật di truyền ở đời con và đưa ra lời khuyên phù hợp",
          label: "Hiểu sai chức năng di truyền tư vấn",
          reason: "Di truyền tư vấn chủ yếu cung cấp thông tin khoa học, tính nguy cơ và đưa ra lời khuyên (không phải phẫu thuật hay kê thuốc trực tiếp).",
        },
      ],
      rubric: [
        {
          id: "c143_yhoc",
          shortName: "Khái niệm di truyền y học",
          label: "Khái niệm di truyền y học (nguyên nhân, chẩn đoán, phòng ngừa, điều trị)",
          weight: 2.5,
          hint: "Cần nêu: ứng dụng hiểu biết di truyền học người vào y học để giải thích nguyên nhân, chẩn đoán, phòng ngừa và điều trị bệnh/tật di truyền.",
          sampleSentence: "- Di truyền y học: Là ngành khoa học ứng dụng các hiểu biết về di truyền học người vào y học để giải thích nguyên nhân, chẩn đoán, phòng ngừa và điều trị các bệnh, tật di truyền.",
          starter: "Di truyền y học ứng dụng di truyền học người vào y học để giải thích ___, chẩn đoán, ___ và điều trị bệnh di truyền.",
          matchGroups: [
            { tag: "khái niệm di truyền y học", re: /(di truyen y hoc|y hoc)/ },
            { tag: "chẩn đoán/phòng ngừa/điều trị/nguyên nhân", re: /(chan doan|phong ngua|dieu tri|nguyen nhan|chua tri)/ },
          ],
        },
        {
          id: "c143_tuvan",
          shortName: "Khái niệm di truyền tư vấn",
          label: "Khái niệm di truyền tư vấn (thông tin, dự đoán nguy cơ, lời khuyên)",
          weight: 2.0,
          hint: "Nêu rõ 3 việc: cung cấp thông tin, dự đoán nguy cơ ở đời con và đưa ra lời khuyên cho cá nhân/gia đình.",
          sampleSentence: "- Di truyền tư vấn: Là lĩnh vực cung cấp thông tin, dự đoán nguy cơ mắc bệnh/tật di truyền ở đời con và đưa ra lời khuyên phù hợp cho cá nhân, gia đình.",
          starter: "Di truyền tư vấn giúp cung cấp ___, dự đoán ___ ở đời con và đưa ra ___.",
          matchGroups: [
            { tag: "di truyền tư vấn", re: /(di truyen tu van|tu van di truyen)/ },
            { tag: "dự đoán nguy cơ/xác suất", re: /(du doan|nguy co|xac suat|kha nang)/ },
            { tag: "đưa ra lời khuyên", re: /(loi khuyen|khuyen)/ },
          ],
        },
        {
          id: "c143_3steps",
          shortName: "3 bước quy trình tư vấn",
          label: "Đủ 3 bước quy trình tư vấn (thu thập/phả hệ → xác định nguy cơ → lời khuyên)",
          weight: 3.0,
          hint: "Liệt kê rõ đủ 3 bước: (1) Thu thập thông tin, lập phả hệ, xét nghiệm; (2) Xác định nguyên nhân, quy luật, tính xác suất nguy cơ; (3) Đưa lời khuyên.",
          sampleSentence: "- Quy trình 3 bước: (1) Thu thập thông tin, lập phả hệ và làm xét nghiệm chẩn đoán → (2) Xác định nguyên nhân, quy luật di truyền và tính xác suất/nguy cơ mắc bệnh ở đời con → (3) Đưa ra lời khuyên phù hợp về hôn nhân, sinh sản và chăm sóc.",
          starter: "Bước 1: Thu thập ___, lập ___ và xét nghiệm → Bước 2: Xác định ___, tính ___ → Bước 3: Đưa ra ___.",
          matchGroups: [
            { tag: "Bước 1: thu thập/phả hệ/xét nghiệm", re: /(thu thap|pha he|xet nghiem|hoi benh)/ },
            { tag: "Bước 2: xác định nguyên nhân/tính nguy cơ", re: /(nguyen nhan|quy luat|xac suat|nguy co)/ },
            { tag: "Bước 3: lời khuyên hôn nhân/sinh sản", re: /(loi khuyen|hon nhan|ket hon|sinh san|cham soc|sinh con)/ },
          ],
        },
        {
          id: "c143_slts",
          shortName: "Ý nghĩa sàng lọc trước sinh",
          label: "Ý nghĩa sàng lọc trước sinh (phát hiện sớm bất thường thai nhi, hạn chế dị tật)",
          weight: 2.5,
          hint: "Nhấn mạnh phát hiện sớm bất thường NST/gene ngay từ trong bụng mẹ → tư vấn/điều trị/hạn chế trẻ dị tật bẩm sinh nặng.",
          sampleSentence: "- Ý nghĩa sàng lọc trước sinh: Giúp phát hiện sớm các bất thường về NST hoặc gene của thai nhi ngay từ trong bụng mẹ để kịp thời tư vấn, điều trị sớm hoặc có biện pháp chăm sóc phù hợp, hạn chế sinh ra trẻ bị dị tật bẩm sinh nặng.",
          starter: "Sàng lọc trước sinh giúp phát hiện sớm bất thường ___ của ___ ngay trong bụng mẹ, hạn chế trẻ ___.",
          matchGroups: [
            { tag: "phát hiện sớm bất thường", re: /(phat hien som|phat hien truoc|bat thuong|benh tat)/ },
            { tag: "thai nhi trong bụng mẹ", re: /(thai nhi|bao thai|thai|trong bung me|truoc sinh)/ },
            { tag: "hạn chế dị tật / tư vấn / điều trị", re: /(di tat|dieu tri|tu van|cham soc|giam thieu|han che|can thiep)/ },
          ],
        },
      ],
    },

    pdf_es144: {
      title: "Cơ chế tế bào học xác định giới tính và tỉ lệ nam : nữ ≈ 1 : 1 ở người",
      hints: [
        {
          title: "Mức 1 • Khung sườn ý chính",
          body: "1) Nêu bộ NST 2n ở người và cặp NST giới tính của nữ, nam.\n2) Mô tả quá trình GIẢM PHÂN tạo trứng và tinh trùng (mỗi giới tạo mấy loại?).\n3) Viết sự kết hợp lúc thụ tinh tạo hợp tử nào thành nữ, hợp tử nào thành nam.\n4) Giải thích vì sao tỉ lệ sinh nam : nữ xấp xỉ 1 : 1.",
        },
        {
          title: "Mức 2 • Từ khóa mồi chuẩn SGK KNTT",
          body: "• 2n = 46 (22 cặp thường + 1 cặp giới tính) • nữ XX, nam XY\n• giảm phân (không phải nguyên phân!): nữ 1 loại trứng X; nam 2 loại tinh trùng X, Y (1 : 1)\n• thụ tinh ngẫu nhiên: X + X → XX (nữ), X + Y → XY (nam)\n• số lượng tinh trùng X và Y ngang nhau + xác suất như nhau → xấp xỉ 1 : 1",
        },
        {
          title: "Mức 3 • Khung điền khuyết",
          body: "- Bộ NST người 2n = ___ gồm ___ cặp thường và ___ cặp giới tính (nữ: ___, nam: ___).\n- Khi ___: nữ tạo ___ loại trứng (___); nam tạo ___ loại tinh trùng (___) tỉ lệ ___.\n- Khi thụ tinh ___: X + X → ___ (nữ); X + Y → ___ (nam).\n- Vì tinh trùng X và Y có số lượng ___ và thụ tinh ___ nên tỉ lệ nam : nữ xấp xỉ ___.",
        },
      ],
      blankTemplate: "- Ở người, bộ NST lưỡng bội 2n = ___ gồm ___ cặp NST thường và ___ cặp NST giới tính: nữ có cặp ___, nam có cặp ___.\n- Khi ___: nữ chỉ tạo ___ loại trứng mang NST ___; nam tạo ___ loại tinh trùng mang NST ___ và ___ với tỉ lệ ___.\n- Khi thụ tinh ___: trứng (X) kết hợp tinh trùng (X) tạo hợp tử ___ (nữ); trứng (X) kết hợp tinh trùng (Y) tạo hợp tử ___ (nam).\n- Vì số lượng tinh trùng X và Y ___ và sự thụ tinh diễn ra ___ với xác suất như nhau nên tỉ lệ nam : nữ xấp xỉ ___.",
      factualRules: [
        {
          id: "f144_nu_xy",
          mode: "stripped",
          regex: /(?<!cua\s+(?:nguoi\s+)?)(?<!tu\s+(?:nguoi\s+)?)\b(?:(?:nguoi|gioi)\s+)?(?:nu(?:\s+gioi)?|me)\s*(?:thi\s+)?(?:co\s+(?:cap\s+)?(?:nst\s+(?:gioi\s+tinh\s+)?)?(?:la\s+)?|mang\s+(?:cap\s+)?(?:nst\s+(?:gioi\s+tinh\s+)?)?|la\s+|[:=]\s*)(xy)\b/gi,
          groupFix: 1,
          fixTo: "XX",
          label: "Nhầm ngược cặp NST của nữ giới!",
          reason: "Ở người, NỮ giới là XX, còn NAM giới là XY.",
        },
        {
          id: "f144_nam_xx",
          mode: "stripped",
          regex: /(?<!cua\s+(?:nguoi\s+)?)(?<!tu\s+(?:nguoi\s+)?)(?<!co\s+)\b(?:(?:nguoi|gioi)\s+)?(?:nam(?:\s+gioi)?|bo(?!\s*(?:nst|nhiem)))\s*(?:thi\s+)?(?:co\s+(?:cap\s+)?(?:nst\s+(?:gioi\s+tinh\s+)?)?(?:la\s+)?|mang\s+(?:cap\s+)?(?:nst\s+(?:gioi\s+tinh\s+)?)?|la\s+|[:=]\s*)(xx)\b/gi,
          groupFix: 1,
          fixTo: "XY",
          label: "Nhầm ngược cặp NST của nam giới!",
          reason: "Ở người, NAM giới là XY, còn NỮ giới là XX.",
        },
        {
          id: "f144_2n_wrong",
          mode: "stripped",
          regex: /2n\s*=\s*(?:44|48|23|45|47)\b/gi,
          fixTo: "2n = 46",
          label: "Sai số lượng NST bình thường ở người",
          reason: "Bộ NST lưỡng bội bình thường ở người là 2n = 46 (gồm 22 cặp NST thường + 1 cặp NST giới tính).",
        },
        {
          id: "f144_23_thuong",
          mode: "stripped",
          regex: /23\s*cap\s*nst\s*thuong/gi,
          fixTo: "22 cặp NST thường và 1 cặp NST giới tính",
          label: "Sai số cặp NST thường ở người",
          reason: "Người có 23 cặp NST tổng cộng, trong đó là 22 cặp NST thường + 1 cặp NST giới tính (không phải 23 cặp thường).",
        },
        {
          id: "f144_nguyenphan",
          mode: "stripped",
          regex: /nguyen\s+phan\s*(?:tao|sinh)\s*(?:giao\s+tu|trung|tinh\s+trung)/gi,
          fixTo: "giảm phân tạo giao tử",
          label: "Nhầm “nguyên phân” với “giảm phân”!",
          reason: "Tạo giao tử (trứng và tinh trùng) phải là quá trình GIẢM PHÂN (để giảm bộ NST từ 2n còn n), KHÔNG phải nguyên phân.",
        },
        {
          id: "f144_nu_2_trung",
          mode: "stripped",
          regex: /(?<!cua\s+(?:nguoi\s+)?)\b(?:(?:nguoi|gioi)\s+)?(?:nu(?:\s+gioi)?|me)\s*(?:thi\s+)?(?:giam\s+phan\s+|chi\s+){0,2}(?:tao(?:\s+ra)?|cho(?:\s+ra)?|sinh(?:\s+ra)?)\s*(?:la\s+)?((?:2|hai)\s*loai\s+(?!tinh\s+)trung(?:\s+(?:mang\s+(?:nst\s+)?)?x\s*(?:va|,|&)\s*y)?)/gi,
          groupFix: 1,
          fixTo: "1 loại trứng mang NST X",
          label: "Sai loại giao tử ở nữ",
          reason: "Nữ (XX) chỉ tạo duy nhất 1 loại trứng mang NST X, không có trứng mang Y.",
        },
        {
          id: "f144_trung_y",
          mode: "raw",
          regex: /(?<!tinh\s+)(?:^|(?<=[^\p{L}]))(tr[ứu]ng\s*(?:mang\s*(?:nst\s*)?|ch[ứu]a\s*(?:nst\s*)?|l[àa]\s*|\(\s*)y(?:\s*\))?)(?=$|[^\p{L}])/giu,
          fixTo: "trứng mang NST X",
          label: "Sai loại giao tử ở nữ",
          reason: "Nữ (XX) chỉ tạo duy nhất 1 loại trứng mang NST X, không có trứng mang Y.",
        },
        {
          id: "f144_nam_1_tt",
          mode: "stripped",
          regex: /(?<!cua\s+(?:nguoi\s+)?)(?<!co\s+)\b(?:(?:nguoi|gioi)\s+)?(?:nam(?:\s+gioi)?|bo(?!\s*(?:nst|nhiem)))\s*(?:thi\s+)?(?:giam\s+phan\s+)?((?:chi\s+)?(?:tao(?:\s+ra)?|cho(?:\s+ra)?|sinh(?:\s+ra)?)\s*(?:la\s+)?(?:1|mot)\s*loai\s+tinh\s+trung)/gi,
          groupFix: 1,
          fixTo: "tạo 2 loại tinh trùng mang NST X và NST Y (tỉ lệ 1 : 1)",
          label: "Sai loại giao tử ở nam",
          reason: "Nam (XY) giảm phân tạo 2 loại tinh trùng mang NST X và NST Y với tỉ lệ 1 : 1.",
        },
        {
          id: "f144_xx_nam_swap",
          mode: "stripped",
          regex: /(?:hop\s+tu\s+xx\s+|\bxx\s*(?:\(\s*|(?:phat\s+trien\s+)?thanh\s+|la\s+|->\s*|→\s*|=>\s*))(nam(?:\s+gioi)?|con\s+trai|trai)\b(?!\s*(?:la|co|mang|tao|cho|thi|[:=]|xy))/gi,
          groupFix: 1,
          fixTo: "nữ",
          label: "Ghi ngược giới tính của hợp tử!",
          reason: "Hợp tử XX phát triển thành NỮ; hợp tử XY phát triển thành NAM.",
        },
        {
          id: "f144_xy_nu_swap",
          mode: "stripped",
          regex: /(?:hop\s+tu\s+xy\s+|\bxy\s*(?:\(\s*|(?:phat\s+trien\s+)?thanh\s+|la\s+|->\s*|→\s*|=>\s*))(nu(?:\s+gioi)?|con\s+gai|gai)\b(?!\s*(?:la|co|mang|tao|cho|thi|[:=]|xx))/gi,
          groupFix: 1,
          fixTo: "nam",
          label: "Ghi ngược giới tính của hợp tử!",
          reason: "Hợp tử XX phát triển thành NỮ; hợp tử XY phát triển thành NAM.",
        },
        {
          id: "f144_trai_xx_swap",
          mode: "stripped",
          regex: /(?:sinh\s+ra|tao\s+(?:ra\s+)?|phat\s+trien\s+thanh)\s*(?:con\s+)?(?:trai|nam)\s+(?:la\s+|mang\s+|co\s+)?(xx)\b/gi,
          groupFix: 1,
          fixTo: "XY",
          label: "Ghi ngược cặp NST của con trai!",
          reason: "Con trai mang cặp NST giới tính XY, còn con gái mang cặp XX.",
        },
        {
          id: "f144_gai_xy_swap",
          mode: "stripped",
          regex: /(?:sinh\s+ra|tao\s+(?:ra\s+)?|phat\s+trien\s+thanh)\s*(?:con\s+)?(?:gai|nu)\s+(?:la\s+|mang\s+|co\s+)?(xy)\b/gi,
          groupFix: 1,
          fixTo: "XX",
          label: "Ghi ngược cặp NST của con gái!",
          reason: "Con gái mang cặp NST giới tính XX, còn con trai mang cặp XY.",
        },
        {
          id: "f144_me_quyet_dinh",
          mode: "stripped",
          guardNoContradiction: true,
          regex: /(?:nguoi\s+)?(?:me|nu(?:\s+gioi)?)\s+(?:la\s+(?:nguoi\s+)?)?quyet\s+dinh\s+gioi\s+tinh(?:\s+(?:cua\s+)?con)?/gi,
          fixTo: "người bố (XY) quyết định giới tính của con",
          label: "Nhầm đối tượng quyết định giới tính!",
          reason: "Mẹ (XX) chỉ tạo 1 loại trứng X; còn bố (XY) tạo 2 loại tinh trùng X và Y nên người BỐ mới là người quyết định giới tính của con.",
        },
        {
          id: "f144_thu_tinh_chon_loc",
          mode: "stripped",
          regex: /thu\s+tinh\s+(?:co\s+chon\s+loc|chon\s+loc)/gi,
          fixTo: "thụ tinh ngẫu nhiên",
          label: "Sai bản chất quá trình thụ tinh",
          reason: "Sự kết hợp giữa trứng X với tinh trùng X hoặc Y diễn ra NGẪU NHIÊN với xác suất như nhau, không có chọn lọc.",
        },
        {
          id: "f144_46_cap",
          mode: "stripped",
          regex: /46\s*cap\s*(?:nst|nhiem\s+sac\s+the)/gi,
          fixTo: "23 cặp NST (2n = 46)",
          label: "Nhầm 46 chiếc thành 46 cặp NST!",
          reason: "Người có 2n = 46 chiếc NST, tức là 23 cặp NST (22 cặp thường + 1 cặp giới tính), không phải 46 cặp.",
        },
      ],
      rubric: [
        {
          id: "c144_2n",
          shortName: "Bộ NST người (2n = 46)",
          label: "Bộ NST người 2n = 46 (22 cặp thường + 1 cặp giới tính; nữ XX, nam XY)",
          weight: 2.5,
          hint: "Cần nêu đủ 2n = 46 (22 cặp NST thường + 1 cặp NST giới tính) và nữ XX, nam XY.",
          sampleSentence: "- Ở người, bộ NST lưỡng bội 2n = 46 gồm 22 cặp NST thường và 1 cặp NST giới tính: nữ giới có cặp NST giới tính XX, nam giới có cặp NST giới tính XY.",
          starter: "Người có 2n = ___ gồm ___ cặp NST thường và 1 cặp giới tính (nữ: ___, nam: ___).",
          matchGroups: [
            { tag: "2n = 46 (22 cặp thường)", re: /(2n\s*=\s*46|46\s*nst|22\s*cap)/ },
            { tag: "nữ XX", re: /(?:nu|con gai|me)[^.\n;]{0,38}xx|xx[^.\n;]{0,24}(?:nu|con gai)/ },
            { tag: "nam XY", re: /(?:nam|con trai|bo)[^.\n;]{0,38}xy|xy[^.\n;]{0,24}(?:nam|con trai)/ },
          ],
        },
        {
          id: "c144_meiosis",
          shortName: "Giảm phân tạo giao tử",
          label: "Giảm phân tạo giao tử: nữ 1 loại trứng X; nam 2 loại tinh trùng X, Y (1 : 1)",
          weight: 2.5,
          hint: "Ghi rõ quá trình 'giảm phân': nữ tạo 1 loại trứng X; nam tạo 2 loại tinh trùng X và Y tỉ lệ 1 : 1.",
          sampleSentence: "- Khi giảm phân: nữ chỉ tạo 1 loại trứng mang NST X; nam tạo 2 loại tinh trùng mang NST X và NST Y với tỉ lệ ngang nhau 1 : 1.",
          starter: "Khi ___: nữ tạo 1 loại trứng ___; nam tạo 2 loại tinh trùng ___ và ___ tỉ lệ 1 : 1.",
          matchGroups: [
            { tag: "quá trình giảm phân", re: /giam phan/ },
            { tag: "nữ tạo 1 loại trứng X", re: /(1\s*loai\s*trung|mot\s*loai\s*trung|trung[^.\n;]{0,22}\bx\b)/ },
            { tag: "nam tạo 2 loại tinh trùng X, Y", re: /(2\s*loai\s*tinh trung|hai\s*loai\s*tinh trung|tinh trung[^.\n;]{0,25}x[^.\n;]{0,15}y)/ },
          ],
        },
        {
          id: "c144_fert",
          shortName: "Thụ tinh tạo XX / XY",
          label: "Thụ tinh tạo hợp tử: X + X → XX (nữ) và X + Y → XY (nam)",
          weight: 2.5,
          hint: "Mô tả sự kết hợp giữa trứng X với tinh trùng X tạo hợp tử XX (nữ), và với tinh trùng Y tạo hợp tử XY (nam).",
          sampleSentence: "- Khi thụ tinh ngẫu nhiên: Trứng (X) kết hợp với tinh trùng (X) tạo hợp tử XX (phát triển thành nữ); Trứng (X) kết hợp với tinh trùng (Y) tạo hợp tử XY (phát triển thành nam).",
          starter: "Khi thụ tinh: X + X → hợp tử ___ (___); X + Y → hợp tử ___ (___).",
          matchGroups: [
            { tag: "sự thụ tinh", re: /thu tinh/ },
            { tag: "hợp tử XX (nữ)", re: /(hop tu\s*(?:la\s*)?xx|\bxx\b[^.\n;]{0,24}(?:nu|con gai|gai)|(?:sinh ra|tao ra|tao thanh|cho ra|phat trien thanh)[^.\n;]{0,20}(?:nu|con gai|gai)[^.\n;]{0,14}\bxx\b|tinh trung\s*\(?x\)?[^.\n;]{0,42}\bxx\b|x\s*\+\s*x\s*(?:->|→|=)\s*xx)/ },
            { tag: "hợp tử XY (nam)", re: /(hop tu\s*(?:la\s*)?xy|\bxy\b[^.\n;]{0,24}(?:nam|con trai|trai)|(?:sinh ra|tao ra|tao thanh|cho ra|phat trien thanh)[^.\n;]{0,20}(?:nam|con trai|trai)[^.\n;]{0,14}\bxy\b|tinh trung\s*\(?y\)?[^.\n;]{0,42}\bxy\b|x\s*\+\s*y\s*(?:->|→|=)\s*xy)/ },
          ],
        },
        {
          id: "c144_ratio",
          shortName: "Giải thích tỉ lệ 1 : 1",
          label: "Giải thích tỉ lệ xấp xỉ 1 : 1 (tinh trùng X = Y & thụ tinh ngẫu nhiên)",
          weight: 2.5,
          hint: "Phải giải thích vì sao gần 1:1: số lượng tinh trùng X và Y ngang nhau + thụ tinh ngẫu nhiên với xác suất như nhau.",
          sampleSentence: "- Vì số lượng tinh trùng X và Y tương đương nhau và sự thụ tinh diễn ra ngẫu nhiên với xác suất như nhau nên tỉ lệ nam : nữ khi sinh xấp xỉ 1 : 1.",
          starter: "Vì số lượng tinh trùng X và Y ___ và thụ tinh diễn ra ___ nên tỉ lệ nam : nữ xấp xỉ ___.",
          matchGroups: [
            { tag: "tinh trùng X và Y ngang nhau", re: /(tuong duong|ngang nhau|bang nhau|nhu nhau|dong deu|deu nhau|ngang bang|1\s*:\s*1|50%\s*[:\-/]\s*50%|50\s*:\s*50|xac suat nhu nhau)/ },
            { tag: "thụ tinh ngẫu nhiên", re: /(ngau nhien)/ },
            { tag: "tỉ lệ xấp xỉ 1 : 1", re: /(1\s*:\s*1|50%\s*[:\-/]\s*50%|50\s*:\s*50|xap xi)/ },
          ],
        },
      ],
    },

    pdf_es145: {
      title: "Khái niệm di truyền tư vấn và 3 bước quy trình tư vấn di truyền y học",
      hints: [
        {
          title: "Mức 1 • Khung sườn ý chính",
          body: "1) Định nghĩa di truyền tư vấn (làm những gì, cho ai?).\n2) Bước 1: Chuẩn bị dữ liệu & chẩn đoán ban đầu.\n3) Bước 2: Phân tích quy luật & tính nguy cơ.\n4) Bước 3: Tư vấn & đưa lời khuyên hành động.",
        },
        {
          title: "Mức 2 • Từ khóa mồi chuẩn SGK KNTT",
          body: "• cung cấp thông tin, dự đoán khả năng xuất hiện/tái xuất hiện bệnh tật ở đời sau, đưa lời khuyên\n• B1: thu thập thông tin, lập sơ đồ phả hệ, xét nghiệm\n• B2: quy luật di truyền, tính xác suất/nguy cơ, thông báo cho gia đình\n• B3: kết hôn, sinh con, sàng lọc trước sinh, điều trị/chăm sóc",
        },
        {
          title: "Mức 3 • Khung điền khuyết",
          body: "- Di truyền tư vấn là lĩnh vực cung cấp ___, dự đoán ___ và đưa ra ___ cho gia đình về bệnh di truyền ở đời sau.\n- Bước 1: Thu thập ___, lập ___ và xét nghiệm ___.\n- Bước 2: Xác định ___, tính ___ mắc bệnh ở đời con và thông báo cho ___.\n- Bước 3: Đưa ra ___ về kết hôn, sinh con, sàng lọc trước sinh và ___.",
        },
      ],
      blankTemplate: "- Di truyền tư vấn là lĩnh vực cung cấp ___, dự đoán và đưa ra ___ cho các cặp vợ chồng/gia đình về khả năng xuất hiện bệnh, tật di truyền ở thế hệ sau.\n- Bước 1: Thu thập ___, lập ___ và làm xét nghiệm để chẩn đoán.\n- Bước 2: Xác định ___, tính toán ___ mắc bệnh ở đời con và thông báo cho ___.\n- Bước 3: Đưa ra ___ phù hợp về kết hôn, sinh con, sàng lọc trước sinh và ___.",
      factualRules: [
        {
          id: "f145_wrong_step_cnt",
          mode: "stripped",
          regex: /(?:gom|co)\s*(?:2|4|5)\s*buoc(?:\s+co\s+ban)?/gi,
          fixTo: "gồm 3 bước cơ bản",
          label: "Sai số bước quy trình tư vấn",
          reason: "Theo đề cương và SGK, quy trình tư vấn di truyền y học gồm ĐÚNG 3 bước cơ bản.",
        },
        {
          id: "f145_tv_cure",
          mode: "stripped",
          regex: /(?:tu\s+van\s+di\s+truyen|di\s+truyen\s+tu\s+van)[^.\n,;]{0,36}(?:phau\s+thuat|ke\s+thuoc|chua\s+benh\s+truc\s+tiep)/gi,
          fixTo: "di truyền tư vấn cung cấp thông tin, dự đoán và đưa ra lời khuyên về khả năng xuất hiện các bệnh, tật di truyền ở thế hệ sau",
          label: "Hiểu sai vai trò di truyền tư vấn",
          reason: "Di truyền tư vấn là cung cấp thông tin, dự đoán nguy cơ và đưa ra lời khuyên (không phải phẫu thuật/kê thuốc).",
        },
      ],
      rubric: [
        {
          id: "c145_def",
          shortName: "Khái niệm di truyền tư vấn",
          label: "Định nghĩa chính xác di truyền tư vấn",
          weight: 2.5,
          hint: "Cần nêu: cung cấp thông tin, dự đoán và đưa ra lời khuyên về khả năng xuất hiện/tái xuất hiện bệnh, tật di truyền ở đời sau.",
          sampleSentence: "- Di truyền tư vấn là lĩnh vực cung cấp thông tin, dự đoán và đưa ra lời khuyên cho các cặp vợ chồng hoặc gia đình về khả năng xuất hiện hay tái xuất hiện các bệnh, tật di truyền ở thế hệ sau.",
          starter: "Di truyền tư vấn cung cấp ___, dự đoán khả năng xuất hiện bệnh ở đời sau và đưa ra ___.",
          matchGroups: [
            { tag: "cung cấp thông tin", re: /(cung cap thong tin|cung cap|linh vuc)/ },
            { tag: "dự đoán nguy cơ", re: /(du doan|kha nang xuat hien|nguy co|xac suat)/ },
            { tag: "đưa lời khuyên", re: /(loi khuyen|khuyen)/ },
          ],
        },
        {
          id: "c145_b1",
          shortName: "Bước 1 (thu thập, phả hệ)",
          label: "Bước 1: Thu thập thông tin, lập sơ đồ phả hệ, xét nghiệm chẩn đoán",
          weight: 2.5,
          hint: "Ghi đủ: thu thập thông tin gia đình, lập sơ đồ phả hệ và làm xét nghiệm chẩn đoán.",
          sampleSentence: "  • Bước 1: Thu thập thông tin gia đình, lập sơ đồ phả hệ và tiến hành các xét nghiệm di truyền/sinh hóa cần thiết để chẩn đoán chính xác.",
          starter: "Bước 1: Thu thập thông tin gia đình, lập ___ và tiến hành ___ để chẩn đoán.",
          matchGroups: [
            { tag: "thu thập thông tin", re: /(thu thap|thong tin gia dinh|hoi benh)/ },
            { tag: "lập sơ đồ phả hệ", re: /(pha he)/ },
            { tag: "xét nghiệm/chẩn đoán", re: /(xet nghiem|chan doan)/ },
          ],
        },
        {
          id: "c145_b2",
          shortName: "Bước 2 (tính nguy cơ)",
          label: "Bước 2: Xác định quy luật, tính xác suất/nguy cơ ở đời con, thông báo gia đình",
          weight: 2.5,
          hint: "Nêu việc tính xác suất/nguy cơ mắc bệnh ở đời con và cung cấp thông tin cho gia đình.",
          sampleSentence: "  • Bước 2: Xác định quy luật di truyền, tính toán nguy cơ/xác suất mắc bệnh ở đời con và cung cấp đầy đủ thông tin khoa học cho gia đình.",
          starter: "Bước 2: Xác định ___, tính ___ mắc bệnh ở đời con và thông báo cho ___.",
          matchGroups: [
            { tag: "xác định quy luật/tính toán", re: /(quy luat|tinh toan|xac dinh|\btinh\b)/ },
            { tag: "xác suất/nguy cơ đời con", re: /(xac suat|nguy co)/ },
            { tag: "thông báo gia đình", re: /(gia dinh|thong bao|cung cap|vo chong)/ },
          ],
        },
        {
          id: "c145_b3",
          shortName: "Bước 3 (lời khuyên)",
          label: "Bước 3: Đưa ra lời khuyên về hôn nhân, sinh sản, sàng lọc trước sinh & chăm sóc",
          weight: 2.5,
          hint: "Nêu đưa ra lời khuyên về kết hôn/sinh con, sàng lọc trước sinh và điều trị/chăm sóc.",
          sampleSentence: "  • Bước 3: Đưa ra lời khuyên phù hợp về kết hôn, sinh con, áp dụng kĩ thuật sàng lọc trước sinh và biện pháp điều trị, chăm sóc.",
          starter: "Bước 3: Đưa ra ___ về kết hôn, sinh con, ___ và chăm sóc.",
          matchGroups: [
            { tag: "đưa ra lời khuyên", re: /(loi khuyen|khuyen)/ },
            { tag: "hôn nhân/sinh sản/sàng lọc/chăm sóc", re: /(ket hon|hon nhan|sinh con|sinh san|sang loc|dieu tri|cham soc)/ },
          ],
        },
      ],
    },

    pdf_es146: {
      title: "Bài toán phả hệ 1: Bệnh máu khó đông (NST giới tính X)",
      hints: [
        {
          title: "Mức 1 • Khung sườn ý chính",
          body: "a) Lần từ thế hệ I xuống III: bám dữ kiện bà I2 KHÔNG mang allele bệnh và ông I1 bị bệnh.\n• Xác định lần lượt: I1, I2 → II2, II3, II1 → III2, III1 (chú ý III1 có 2 khả năng!).\nb) Viết phép lai II1 × II2, đếm số tổ hợp là con trai bình thường.",
        },
        {
          title: "Mức 2 • Mẹo suy luận nhanh",
          body: "• Nam bị bệnh = X^h Y, nam bình thường = X^H Y (dễ nhất, ghi trước!).\n• Bà I2 không mang allele bệnh ⇒ X^H X^H.\n• Con gái II2 nhận X^h từ bố I1 và X^H từ mẹ I2 ⇒ dị hợp.\n• Phép lai X^H Y × X^H X^h cho 4 tổ hợp bằng nhau (chú ý đề hỏi con TRAI không bệnh trên TỔNG 4 tổ hợp!).",
        },
        {
          title: "Mức 3 • Khung điền khuyết",
          body: "a) I1: ___; I2: ___; II1: ___; II2: ___; II3: ___; III2: ___; III1: ___ hoặc ___.\nb) Phép lai: II1 (___) × II2 (___) → F: 1/4 ___ : 1/4 ___ : 1/4 ___ : 1/4 ___.\n→ Xác suất con trai không mắc bệnh (X^H Y) = ___ = ___%.",
        },
      ],
      blankTemplate: "a) Xác định kiểu gene:\n- I1: ___; I2 (không mang allele bệnh): ___\n- II1: ___; II2 (nhận X^h từ bố I1): ___; II3: ___\n- III2: ___; III1: ___ hoặc ___\nb) Tính xác suất:\n- Phép lai: II1 (___) × II2 (___) → đời con: 1/4 ___ : 1/4 ___ : 1/4 ___ : 1/4 ___\n- Vậy xác suất sinh con trai không mắc bệnh (X^H Y) = ___ = ___%.",
      factualRules: [
        {
          id: "f146_i2_het",
          mode: "raw",
          regex: /(?<![IVXivx])I\s*2\s*(?:[:=–-]|là|mang\s+kiểu\s+gene?)?\s*X\s*\^?\s*H\s*X\s*\^?\s*h/g,
          fixTo: "I2: X^H X^H",
          label: "Sai kiểu gene của bà I2!",
          reason: "Đề bài ghi rõ “bà I2 không mang allele gây bệnh”, nên kiểu gene của I2 CHẮC CHẮN là X^H X^H (không phải dị hợp X^H X^h).",
        },
        {
          id: "f146_i2_het_word",
          mode: "stripped",
          regex: /(?<![ivx])(?<!tu\s+(?:me\s+|ba\s+)?)i\s*2\s*(?:la|co\s+kieu\s+gene?|mang\s+kieu\s+gene?|[:=–-])\s*(?:kieu\s+gene?\s+)?di\s+hop/gi,
          fixTo: "I2: X^H X^H",
          label: "Sai kiểu gene của bà I2!",
          reason: "Đề bài ghi rõ “bà I2 không mang allele gây bệnh”, nên kiểu gene của I2 CHẮC CHẮN là X^H X^H (không phải dị hợp).",
        },
        {
          id: "f146_ii2_hom",
          mode: "raw",
          regex: /(?<![IVXivx])II\s*2\s*(?:[:=–-]|là|mang\s+kiểu\s+gene?)?\s*X\s*\^?\s*H\s*X\s*\^?\s*H(?!\s*(?:hoặc|hay|\/))/g,
          fixTo: "II2: X^H X^h",
          label: "Sai kiểu gene của người mẹ II2!",
          reason: "Bố của II2 là ông I1 bị bệnh (X^h Y) nên bố chắc chắn truyền X^h cho con gái II2. Vậy II2 bình thường phải là dị hợp X^H X^h.",
        },
        {
          id: "f146_wrong_type",
          mode: "stripped",
          guardNoContradiction: true,
          regex: /(?:benh(?:\s+mau\s+kho\s+dong)?[^.\n,;]{0,24}(?:do\s+(?:allele|alen|gene?)\s+troi|nam\s+tren\s+nst\s+thuong)|(?:do|boi)\s+(?:allele|alen|gene?)\s+troi\s+gay\s+benh)/gi,
          fixTo: "bệnh máu khó đông do allele lặn (h) nằm trên vùng không tương đồng của NST giới tính X",
          label: "Sai quy luật di truyền của bệnh",
          reason: "Đề bài đã cho sẵn bệnh máu khó đông do allele lặn (h) nằm trên vùng không tương đồng của NST giới tính X.",
        },
        {
          id: "f146_wrong_prob",
          mode: "stripped",
          regex: /(?:con\s+thu\s+ba|con\s+trai\s+(?:khong|binh\s+thuong)|ket\s+qua|dap\s+an|dap\s+so|vay\s+xac\s+suat[^.\n;]{0,40}(?:con\s+trai\s+(?:khong|binh)|thu\s+ba|khong\s+(?:mac|bi)\s+benh))[^.\n;]{0,70}(=\s*(?:1\/2|50%|1\/8|12[.,]5%|3\/4|75%|1\/3))(?![\s]*(?:[×x*·:=]|nhan\b|\d))/gi,
          groupFix: 1,
          fixTo: "= 1/4 = 25%",
          label: "Sai đáp số xác suất!",
          reason: "Phép lai II1 (X^H Y) × II2 (X^H X^h) cho 4 tổ hợp bằng nhau: 1/4 X^H X^H : 1/4 X^H X^h : 1/4 X^H Y : 1/4 X^h Y. Con trai bình thường (X^H Y) chiếm ĐÚNG 1/4 = 25%!",
        },
      ],
      rubric: [
        {
          id: "c146_gen1",
          shortName: "Kiểu gene thế hệ I",
          label: "Xác định đúng thế hệ I: I1 (X^h Y) và I2 (X^H X^H)",
          weight: 2.0,
          hint: "Ghi rõ I1: X^h Y (nam bị bệnh) và I2: X^H X^H (bà không mang allele bệnh).",
          sampleSentence: "  • I1 (nam bị bệnh): X^h Y; I2 (bình thường, không mang allele gây bệnh): X^H X^H.",
          starter: "I1 (nam bệnh): ___; I2 (không mang allele bệnh): ___.",
          matchGroups: [
            { tag: "I1: X^h Y", re: /i1/ },
            { tag: "I2: X^H X^H", re: /i2/ },
          ],
          checkEs146: true,
        },
        {
          id: "c146_gen2",
          shortName: "Kiểu gene thế hệ II",
          label: "Xác định đúng thế hệ II: II1 (X^H Y), II2 (X^H X^h), II3 (X^H Y)",
          weight: 2.5,
          hint: "Ghi đủ cả 3 người: II1: X^H Y; II2: X^H X^h (nhận X^h từ bố I1); II3: X^H Y.",
          sampleSentence: "  • II1: X^H Y; II2: X^H X^h (nhận X^h từ bố I1 và X^H từ mẹ I2); II3: X^H Y.",
          starter: "II1: ___; II2 (nhận X^h từ bố I1): ___; II3: ___.",
          matchGroups: [
            { tag: "II1: X^H Y", re: /ii1/ },
            { tag: "II2: X^H X^h", re: /ii2/ },
            { tag: "II3: X^H Y", re: /ii3/ },
          ],
          checkEs146: true,
        },
        {
          id: "c146_gen3",
          shortName: "Kiểu gene thế hệ III",
          label: "Xác định đúng thế hệ III: III2 (X^h Y) và III1 (X^H X^H hoặc X^H X^h)",
          weight: 2.0,
          hint: "Ghi rõ III2: X^h Y và III1 có thể là X^H X^H hoặc X^H X^h (tỉ lệ 1/2 : 1/2).",
          sampleSentence: "  • III2 (con trai bị bệnh): X^h Y; III1 (con gái bình thường): có thể mang kiểu gene X^H X^H hoặc X^H X^h (xác suất 1/2 : 1/2).",
          starter: "III2 (nam bệnh): ___; III1 (nữ bình thường): ___ hoặc ___.",
          matchGroups: [
            { tag: "III2: X^h Y", re: /iii2/ },
            { tag: "III1 đủ 2 khả năng (X^H X^H hoặc X^H X^h)", re: /iii1/ },
          ],
          checkEs146: true,
        },
        {
          id: "c146_cross",
          shortName: "Sơ đồ lai II1 × II2",
          label: "Lập đúng sơ đồ lai II1 (X^H Y) × II2 (X^H X^h)",
          weight: 1.5,
          hint: "Viết rõ phép lai giữa II1 (X^H Y) và II2 (X^H X^h) cùng 4 tổ hợp F: 1/4 X^H X^H : 1/4 X^H X^h : 1/4 X^H Y : 1/4 X^h Y.",
          sampleSentence: "  • Phép lai II1 (X^H Y) × II2 (X^H X^h) cho đời con: 1/4 X^H X^H : 1/4 X^H X^h : 1/4 X^H Y : 1/4 X^h Y.",
          starter: "Phép lai II1 (___) × II2 (___) → 4 tổ hợp bằng nhau.",
          matchGroups: [
            { tag: "phép lai X^H Y × X^H X^h", re: /(xhy[^.\n;]{0,24}(?:x|lai(?:\s+voi)?|voi)[^.\n;]{0,24}xhxh|xhxh[^.\n;]{0,24}(?:x|lai(?:\s+voi)?|voi)[^.\n;]{0,24}xhy)/ },
          ],
          checkBioNorm: true,
        },
        {
          id: "c146_prob",
          shortName: "Đáp số xác suất 1/4",
          label: "Tính đúng xác suất con trai bình thường (X^H Y) = 1/4 = 25%",
          weight: 2.0,
          hint: "Chốt đáp số xác suất con trai không mắc bệnh máu khó đông (X^H Y) = 1/4 = 25%.",
          sampleSentence: "  • Vậy xác suất sinh người con thứ ba là con trai không mắc bệnh máu khó đông (X^H Y) = 1/4 = 25%.",
          starter: "Vậy xác suất con trai bình thường (X^H Y) = ___ = ___%.",
          matchGroups: [
            { tag: "đáp số 1/4 (25% / 0,25)", re: /(1\/4|25%|0\.25)/ },
          ],
          checkBioNorm: true,
        },
      ],
    },

    pdf_es147: {
      title: "Bài toán phả hệ 2: Bệnh Phenylketonuria (PKU)",
      hints: [
        {
          title: "Mức 1 • Khung sườn ý chính",
          body: "a) Tìm cặp bố mẹ bình thường sinh con bị bệnh (con trai II1 ở nhà trái, con gái II4 ở nhà phải) → kết luận allele lặn.\n• Nhìn con gái bị bệnh (II4, tròn đen) và bố (I3, vuông trắng) → loại NST X, Y → kết luận NST thường (lưu ý: không dùng con trai II1 để loại X!).\nb) Xác định tỉ lệ kiểu gene của II2 và II3 (cẩn thận bẫy 1/2!).\n• Tính xác suất con BỊ bệnh (aa) trước → lấy 1 trừ đi để ra KHÔNG bị bệnh.\n• Đưa lời khuyên tư vấn di truyền.",
        },
        {
          title: "Mức 2 • Công thức & tránh bẫy kinh điển",
          body: "• Bố mẹ bình thường (Aa × Aa) sinh con bình thường ⇒ đã loại aa → tỉ lệ là 1/3 AA : 2/3 Aa (KHÔNG phải 1/2!).\n• Tỉ lệ giao tử mỗi người = 2/3 A : 1/3 a.\n• XS bị bệnh (aa) = (1/3) × (1/3) → XS KHÔNG bị bệnh = 1 − XS bị bệnh.\n• Lời khuyên: xét nghiệm gene, sàng lọc sơ sinh, ăn ít phenylalanine.",
        },
        {
          title: "Mức 3 • Khung điền khuyết",
          body: "a) Bố mẹ bình thường (I1 × I2; I3 × I4) sinh con bị bệnh → bệnh do allele ___.\n• Nữ II4 bị bệnh nhưng bố I3 ___ → loại NST X, Y → nằm trên NST ___.\nb) II2 và II3 có tỉ lệ ___ AA : ___ Aa (giao tử a = ___).\n• XS con bị bệnh (aa) = ___ → XS KHÔNG bị bệnh = 1 − ___ = ___ (≈ ___%).\n• Lời khuyên: nên ___ và sàng lọc sơ sinh, ăn ít ___.",
        },
      ],
      blankTemplate: "a) Quy luật di truyền:\n- Bố mẹ bình thường (I1 × I2 và I3 × I4) sinh con bị bệnh → bệnh do allele ___ quy định.\n- Nữ II4 bị bệnh nhưng bố I3 ___ → không thể nằm trên vùng không tương đồng NST X hoặc Y → gene nằm trên NST ___.\nb) Tính xác suất & tư vấn:\n- Cả II2 và II3 bình thường (từ Aa × Aa) có tỉ lệ kiểu gene ___ AA : ___ Aa → giao tử a = ___.\n- Xác suất con đầu lòng bị bệnh (aa) = ___ × ___ = ___.\n- Vậy xác suất con KHÔNG bị bệnh PKU = 1 − ___ = ___ (≈ ___%).\n- Lời khuyên tư vấn: Cặp vợ chồng nên ___; khám sàng lọc sơ sinh và áp dụng chế độ ăn ít ___.",
      factualRules: [
        {
          id: "f147_dominant",
          mode: "stripped",
          guardNoContradiction: true,
          regex: /(?:benh(?:\s+pku)?|pku)\s*(?:la\s+)?(?:do|boi)\s+(?:(?:allele|alen|gene?)\s+)?troi\b/gi,
          fixTo: "bệnh PKU do allele lặn",
          label: "Sai trội/lặn của bệnh PKU!",
          reason: "Thấy rõ cặp bố mẹ bình thường (I1 × I2 và I3 × I4) sinh con bị bệnh (II1, II4) ⇒ bệnh PHẢI do allele LẶN quy định!",
        },
        {
          id: "f147_sex_linked",
          mode: "stripped",
          guardNoNeg: true,
          guardNoContradiction: true,
          regex: /(?:nam\s+tren|thuoc)\s*nst\s*gioi\s*tinh|(?:nam\s+tren|lien\s+ket)\s*(?:nst\s*)?(?:x|y)\b(?!\s*(?:khong|neu|thi|hoac))/gi,
          fixTo: "nằm trên NST thường",
          label: "Sai vị trí gene bệnh PKU!",
          reason: "Người con gái II4 bị bệnh nhưng bố I3 bình thường ⇒ không thể nằm trên vùng không tương đồng của NST X hay Y. Gene phải nằm trên NST THƯỜNG!",
        },
        {
          id: "f147_trap_half_aa",
          mode: "raw",
          regex: /(?:II\s*2|II\s*3)(?:(?![.,;\n]|1\/4|2\/3|1\/3).){0,36}(1\/2\s*Aa|50%\s*Aa)(?![^.\n]{0,45}(?:2\/3|1\/3))/g,
          groupFix: 1,
          fixTo: "2/3 Aa",
          label: "Dính bẫy kinh điển 1/2 Aa!",
          reason: "Bố mẹ Aa × Aa sinh ra 1 AA : 2 Aa : 1 aa. Nhưng II2 và II3 đã biết KHÔNG bị bệnh (đã loại aa), nên chỉ còn 3 phần ⇒ tỉ lệ kiểu gene là 1/3 AA : 2/3 Aa (không phải 1/2 Aa)!",
        },
        {
          id: "f147_wrong_final",
          mode: "stripped",
          regex: /khong\s+(?:bi\s+|mac\s+)?benh(?:(?![.,;\n]|\baa\b|(?<!khong\s+)bi\s+benh|(?<!khong\s+)mac\s+benh).){0,28}(=\s*(?:3\/4|75%|1\/9|11[.,]1\d*%|1\/4|25%))(?![\s]*(?:[×x*·=]|-\s*\d))(?![^.\n]{0,40}(?:8\/9|88[.,][89]))/gi,
          groupFix: 1,
          fixTo: "= 1 − 1/9 = 8/9 (≈ 88,89%)",
          label: "Sai xác suất sinh con không bị bệnh!",
          reason: "II2 và II3 đều có giao tử a = 1/3 ⇒ xác suất con BỊ bệnh (aa) = 1/3 × 1/3 = 1/9. Đề hỏi KHÔNG bị bệnh ⇒ lấy 1 − 1/9 = 8/9 (≈ 88,89%)!",
        },
        {
          id: "f147_tyrosine_excess",
          mode: "stripped",
          guardNoContradiction: true,
          regex: /(?:du\s+thua|tich\s+tu|u\s+dong|kieng|an\s+it|giam)\s+(tyrosine|tirozin)/gi,
          groupFix: 1,
          fixTo: "phenylalanine",
          label: "Nhầm chất tích tụ: PKU là dư thừa phenylalanine!",
          reason: "Bệnh PKU do thiếu enzyme chuyển hóa phenylalanine → tyrosine nên gây DƯ THỪA PHENYLALANINE (không phải tyrosine); người bệnh phải ăn ít phenylalanine!",
        },
        {
          id: "f147_ii1_ii4_wrong",
          mode: "raw",
          guardNoContradiction: true,
          regex: /(?<![IVXivx])(II\s*[14])(?!\d)\s*(?:(?:\([^)]{1,24}\)\s*)?(?:[:=–\-→]|là|có\s+kiểu\s+gene?(?:\s+là)?|mang\s+kiểu\s+gene?(?:\s+là)?))\s*(AA|Aa)\b/g,
          groupFix: 2,
          fixTo: "aa",
          label: "Sai kiểu gene người bị bệnh (II1 / II4)!",
          reason: "II1 và II4 đều bị bệnh PKU (do allele lặn a) nên kiểu gene chắc chắn là đồng hợp lặn aa.",
        },
        {
          id: "f147_i1234_wrong",
          mode: "raw",
          guardNoContradiction: true,
          regex: /(?<![IVXivx])(I\s*[1-4])(?!\d)\s*(?:(?:\([^)]{1,24}\)\s*)?(?:[:=–\-→]|là|có\s+kiểu\s+gene?(?:\s+là)?|mang\s+kiểu\s+gene?(?:\s+là)?))\s*(AA|aa)\b/g,
          groupFix: 2,
          fixTo: "Aa",
          label: "Sai kiểu gene thế hệ I (I1–I4)!",
          reason: "Cả I1, I2, I3, I4 đều bình thường nhưng sinh con bị bệnh (aa) nên cả 4 người đều có kiểu gene dị hợp Aa.",
        },
        {
          id: "f147_trap_gamete_half",
          mode: "stripped",
          guardNoContradiction: true,
          regex: /(?:ii\s*[23]|hai\s+nguoi|moi\s+nguoi|vo\s+chong)[^.\n;]{0,42}giao\s+tu\s+a\s*(?:=|la|chiem|co\s+ti\s+le)\s*(1\/2|50%|1\/4|25%)(?![\s]*[×x*·])/gi,
          groupFix: 1,
          fixTo: "1/3",
          label: "Sai tỉ lệ giao tử a của II2 / II3!",
          reason: "II2 và II3 có tỉ lệ 1/3 AA : 2/3 Aa ⇒ tỉ lệ giao tử a = 2/3 × 1/2 = 1/3 (không phải 1/2 hay 1/4).",
        },
      ],
      rubric: [
        {
          id: "c147_recessive",
          shortName: "Chứng minh allele lặn",
          label: "Lập luận bệnh do allele lặn (bố mẹ bình thường sinh con bị bệnh)",
          weight: 2.0,
          hint: "Chỉ ra cặp I1 × I2 (hoặc I3 × I4) bình thường sinh con bị bệnh (II1, II4) ⇒ bệnh do allele lặn.",
          sampleSentence: "a) Quy luật di truyền: Bố mẹ bình thường (I1 – I2 sinh con trai II1 bị bệnh; I3 – I4 sinh con gái II4 bị bệnh) → bệnh do allele lặn quy định (A: bình thường, a: bị bệnh PKU).",
          starter: "Bố mẹ bình thường (I1 × I2, I3 × I4) sinh con bị bệnh → bệnh do allele ___.",
          matchGroups: [
            { tag: "bố mẹ bình thường sinh con bị bệnh", re: /(bo me (?:binh thuong|khong bi benh|khong mac benh)|i1[^.\n;]{0,12}i2|i3[^.\n;]{0,12}i4|bo me[^.\n;]{0,20}sinh con[^.\n;]{0,20}benh)/ },
            { tag: "kết luận allele lặn", re: /\blan\b/ },
          ],
        },
        {
          id: "c147_autosome",
          shortName: "Chứng minh NST thường",
          label: "Lập luận gene trên NST thường (nữ II4 bệnh nhưng bố I3 bình thường ⇒ loại X, Y)",
          weight: 2.0,
          hint: "Chỉ ra con gái II4 bị bệnh nhưng bố I3 bình thường ⇒ loại NST X và Y ⇒ nằm trên NST thường.",
          sampleSentence: "  • Người con gái II4 bị bệnh mà bố I3 bình thường → gene không thể nằm trên vùng không tương đồng của NST X hoặc Y → vậy gene nằm trên NST thường.",
          starter: "Nữ II4 bị bệnh nhưng bố I3 ___ → loại X, Y → gene nằm trên NST ___.",
          matchGroups: [
            { tag: "dẫn chứng nữ II4 bệnh, bố I3 bình thường", re: /(ii4|nu[^.\n;]{0,18}benh|con gai[^.\n;]{0,18}benh|gai[^.\n;]{0,18}benh)/ },
            { tag: "kết luận NST thường", re: /(nst thuong)/ },
          ],
        },
        {
          id: "c147_ratio_ii",
          shortName: "Tỉ lệ 1/3 AA : 2/3 Aa",
          label: "Xác định kiểu gene II2 và II3: tỉ lệ 1/3 AA : 2/3 Aa (giao tử a = 1/3)",
          weight: 2.0,
          hint: "Cẩn thận bẫy 1/2! Bố mẹ Aa × Aa → con bình thường là 1/3 AA : 2/3 Aa → giao tử a = 1/3, A = 2/3.",
          sampleSentence: "b) Cả II2 và II3 đều bình thường (sinh ra từ bố mẹ Aa × Aa) có tỉ lệ kiểu gene là 1/3 AA : 2/3 Aa (cho giao tử a = 1/3; giao tử A = 2/3).",
          starter: "II2 và II3 bình thường (từ Aa × Aa) có tỉ lệ ___ AA : ___ Aa → giao tử a = ___.",
          matchGroups: [
            { tag: "tỉ lệ 1/3 AA : 2/3 Aa", re: /(1\/3\s*aa|2\/3\s*aa|1\s*aa\s*:\s*2\s*aa|ti\s*le\s*1\s*:\s*2)/ },
            { tag: "giao tử a = 1/3 (hoặc 2/3 × 2/3 × 1/4)", re: /(giao tu[^.\n;]{0,26}1\/3|1\/3\s*a(?![a])|1\/3\s*x\s*1\/3|2\/3\s*x\s*2\/3\s*x\s*1\/4|1\/3\s*aa[^.\n;]{0,12}2\/3\s*aa)/ },
          ],
          checkBioNorm: true,
        },
        {
          id: "c147_prob",
          shortName: "Xác suất 1/9 & 8/9",
          label: "Tính xác suất bị bệnh = 1/9 và KHÔNG bị bệnh PKU = 8/9 (≈ 88,89%)",
          weight: 2.5,
          hint: "Nhớ lấy phần bù: bị bệnh = 1/3 × 1/3 = 1/9 ⇒ KHÔNG bị bệnh = 1 − 1/9 = 8/9 (≈ 88,89%).",
          sampleSentence: "  • Xác suất con đầu lòng bị bệnh (aa) = 1/3 × 1/3 = 1/9 → xác suất sinh con đầu lòng KHÔNG bị bệnh PKU = 1 − 1/9 = 8/9 (≈ 88,89%).",
          starter: "XS con bị bệnh (aa) = ___ → XS KHÔNG bị bệnh = 1 − ___ = ___.",
          matchGroups: [
            { tag: "bị bệnh = 1/9", re: /(1\/9|11\.1|0\.11)/ },
            { tag: "không bị bệnh = 8/9 (88,89%)", re: /(8\/9|88\.89|88\.9|88\.88|0\.889|0\.89)/ },
          ],
          checkBioNorm: true,
        },
        {
          id: "c147_advice",
          shortName: "Lời khuyên tư vấn PKU",
          label: "Lời khuyên tư vấn (xét nghiệm gene, sàng lọc sơ sinh, chế độ ăn ít phenylalanine)",
          weight: 1.5,
          hint: "Gợi ý xét nghiệm gene để xác định kiểu gene vợ chồng, sàng lọc sơ sinh và chế độ ăn ít phenylalanine.",
          sampleSentence: "  • Lời khuyên tư vấn: Cặp vợ chồng nên xét nghiệm gene để biết có cùng mang allele bệnh (Aa) hay không; đồng thời khám sàng lọc sơ sinh ngay khi trẻ chào đời để phát hiện sớm và áp dụng chế độ ăn ít phenylalanine.",
          starter: "Lời khuyên: nên ___, sàng lọc sơ sinh và ăn ít ___.",
          matchGroups: [
            { tag: "tư vấn / xét nghiệm / sàng lọc / ăn kiêng", re: /(xet nghiem|sang loc|che do an|kieng\s+phenylalanine|phenylalanine|tu van)/ },
          ],
        },
      ],
    },
  };

  // ==========================================================================
  // CORE ANALYZER
  // ==========================================================================
  function collectRuleMatches(rule, raw, idxObj, severity) {
    const found = [];
    const target = rule.mode === "stripped" ? idxObj.text : raw;
    let flags = rule.regex.flags.includes("g") ? rule.regex.flags : rule.regex.flags + "g";
    let re;
    try {
      const withD = flags.includes("d") ? flags : flags + "d";
      re = new RegExp(rule.regex.source, withD);
    } catch (_e) {
      re = new RegExp(rule.regex.source, flags);
    }
    let m;
    while ((m = re.exec(target)) !== null) {
      if (m[0].length === 0) {
        re.lastIndex++;
        continue;
      }
      const sPos =
        rule.mode === "stripped"
          ? m.index
          : buildStripIndex(raw.slice(0, m.index)).text.length;
      const sEndPos =
        rule.mode === "stripped"
          ? m.index + m[0].length
          : buildStripIndex(raw.slice(0, m.index + m[0].length)).text.length;

      if (severity === "factual" && !rule.noNegGuard) {
        if (hasNegativeContext(idxObj.text, sPos)) continue;
        if (hasNegationInside(idxObj.text.slice(sPos, sEndPos))) continue;
        if (rule.guardNoContradiction && hasContradictionAfter(idxObj.text, sEndPos)) continue;
      } else if (rule.guardNoNeg && hasNegativeContext(idxObj.text, sPos)) {
        continue;
      }

      let mStart = m.index;
      let mEnd = m.index + m[0].length;
      if (rule.groupFix && m[rule.groupFix]) {
        if (m.indices && m.indices[rule.groupFix]) {
          mStart = m.indices[rule.groupFix][0];
          mEnd = m.indices[rule.groupFix][1];
        } else {
          const subOffset = m[0].lastIndexOf(m[rule.groupFix]);
          if (subOffset >= 0) {
            mStart = m.index + subOffset;
            mEnd = mStart + m[rule.groupFix].length;
          }
        }
      }
      const span = rule.mode === "stripped" ? mapSpan(idxObj, mStart, mEnd) : { start: mStart, end: mEnd };
      if (!span || span.end <= span.start) continue;

      const original = raw.slice(span.start, span.end);
      const preserveExactCase =
        severity === "factual" &&
        rule.mode === "raw" &&
        (/^[A-Za-z0-9^()_:\s]+$/.test(rule.fixTo) || /\^/.test(rule.fixTo));
      const fixTo =
        !preserveExactCase &&
        (severity === "wording" ||
          (original[0] &&
            original[0] === original[0].toUpperCase() &&
            original[0] !== original[0].toLowerCase() &&
            rule.fixTo[0] &&
            rule.fixTo[0] === rule.fixTo[0].toLowerCase()))
          ? matchCase(original, rule.fixTo)
          : rule.fixTo;

      // Skip if already identical to fixTo (preserve case for raw allele rules like X^H vs X^h)
      const isSame =
        severity === "factual" && rule.mode === "raw"
          ? original.trim() === fixTo.trim()
          : original.trim().toLowerCase() === fixTo.trim().toLowerCase();
      if (isSame) continue;

      found.push({
        ruleId: rule.id,
        severity,
        category: severity === "factual" ? "factual" : (rule.category || "expression"),
        start: span.start,
        end: span.end,
        original,
        fixTo,
        label: rule.label,
        reason: rule.reason,
      });
    }
    return found;
  }

  function dedupeOverlaps(issues) {
    // Prefer factual > wording, then longer span, then earlier start
    const sorted = issues.slice().sort((a, b) => {
      const sevDiff = (a.severity === "factual" ? 0 : 1) - (b.severity === "factual" ? 0 : 1);
      if (sevDiff !== 0) return sevDiff;
      const lenDiff = (b.end - b.start) - (a.end - a.start);
      if (lenDiff !== 0) return lenDiff;
      return a.start - b.start;
    });
    const kept = [];
    for (const cand of sorted) {
      const overlaps = kept.some((k) => cand.start < k.end && cand.end > k.start);
      if (!overlaps) kept.push(cand);
    }
    kept.sort((a, b) => a.start - b.start);
    return kept;
  }

  function buildAnnotatedHtml(raw, issues) {
    if (!raw) return "";
    let out = "";
    let cursor = 0;
    issues.forEach((iss, i) => {
      if (iss.start > cursor) {
        out += escHtml(raw.slice(cursor, iss.start));
      }
      const cls = iss.severity === "factual" ? "eg-mark-factual" : "eg-mark-wording";
      out += `<mark class="${cls}" title="${escHtml(iss.label + " — Gợi ý: " + iss.fixTo)}">${escHtml(raw.slice(iss.start, iss.end))}<sup class="eg-mark-num">${i + 1}</sup></mark>`;
      cursor = iss.end;
    });
    if (cursor < raw.length) {
      out += escHtml(raw.slice(cursor));
    }
    return out;
  }

  // Specialized smart genotype extractor & 7-member pedigree verifier for pdf_es146
  // (supports individual lines like "I1: X^hY", Unicode "XᴴY", AND grouped "I1, III2: X^hY")
  const ES146_PEDIGREE_ORDER = ["I1", "I2", "II1", "II2", "II3", "III1", "III2"];
  const ES146_PEDIGREE_SPEC = {
    I1: {
      allowed: ["XhY"],
      expected: "X^h Y",
      ruleId: "f146_geno_i1",
      label: "Sai kiểu gene của ông I1!",
      reason: "Ông I1 là NAM bị bệnh máu khó đông → kiểu gene chắc chắn là X^h Y.",
    },
    I2: {
      allowed: ["XHXH"],
      expected: "X^H X^H",
      ruleId: "f146_geno_i2",
      hetRuleId: "f146_i2_het",
      label: "Sai kiểu gene của bà I2!",
      reason: "Đề bài ghi rõ bà I2 không mang allele gây bệnh → kiểu gene chắc chắn là X^H X^H.",
    },
    II1: {
      allowed: ["XHY"],
      expected: "X^H Y",
      ruleId: "f146_geno_ii1",
      label: "Sai kiểu gene của II1!",
      reason: "Người chồng II1 là NAM bình thường → kiểu gene chắc chắn là X^H Y.",
    },
    II2: {
      allowed: ["XHXh"],
      expected: "X^H X^h",
      ruleId: "f146_geno_ii2",
      homRuleId: "f146_ii2_hom",
      label: "Sai kiểu gene của người mẹ II2!",
      reason: "Bố I1 bị bệnh (X^h Y) chắc chắn truyền X^h cho con gái II2, còn mẹ I2 truyền X^H → II2 dị hợp X^H X^h.",
    },
    II3: {
      allowed: ["XHY"],
      expected: "X^H Y",
      ruleId: "f146_geno_ii3",
      label: "Sai kiểu gene của II3!",
      reason: "Người con trai II3 bình thường → kiểu gene chắc chắn là X^H Y.",
    },
    III1: {
      allowed: ["XHXH", "XHXh"],
      expected: "X^H X^H hoặc X^H X^h",
      ruleId: "f146_geno_iii1",
      label: "Sai kiểu gene của con gái III1!",
      reason: "Con gái III1 bình thường (từ II1 X^H Y × II2 X^H X^h) chỉ có thể là X^H X^H hoặc X^H X^h.",
    },
    III2: {
      allowed: ["XhY"],
      expected: "X^h Y",
      ruleId: "f146_geno_iii2",
      label: "Sai kiểu gene của con trai III2!",
      reason: "Con trai III2 bị bệnh máu khó đông → kiểu gene chắc chắn là X^h Y.",
    },
  };

  function normPersonId(str) {
    return String(str || "").replace(/\s+/g, "").toUpperCase();
  }

  function parseXGenotypeToken(tok) {
    const s = normAlleleSymbols(tok).replace(/\s+/g, "");
    let m = /^([Xx])\^?([Hh])([Xx])\^?([Hh])$/.exec(s);
    if (m) {
      const a1 = m[2];
      const a2 = m[4];
      if (a1 === "H" && a2 === "H") return "XHXH";
      if (a1 === "h" && a2 === "h") return "XhXh";
      return "XHXh";
    }
    m = /^([Xx])\^?([Hh])[Yy]$/.exec(s);
    if (m) return m[2] === "H" ? "XHY" : "XhY";
    return null;
  }

  function execWithIndices(source, flags, text) {
    const out = [];
    let re;
    try {
      const f = flags.includes("d") ? flags : flags + "d";
      re = new RegExp(source, f);
    } catch (_e) {
      re = new RegExp(source, flags);
    }
    let m;
    while ((m = re.exec(text)) !== null) {
      if (m[0].length === 0) {
        re.lastIndex++;
        continue;
      }
      out.push(m);
    }
    return out;
  }

  function collectEs146PedigreeIssues(raw, idxObj) {
    const found = [];
    const seenSpan = new Set();
    const genoTokSrc = "([Xx]\\s*(?:\\^\\s*|\\(\\s*)?[Hhᴴʰ]\\s*\\)?\\s*(?:[Xx]\\s*(?:\\^\\s*|\\(\\s*)?[Hhᴴʰ]\\s*\\)?|[Yy]))";

    // 1. Grouped assignments FIRST so "I1, III2: X^H Y" emits one combined issue
    const groupSrc = `(?<![IVXivx])((?:(?:III\\s*[12]|II\\s*[123]|I\\s*[12])(?!\\d)\\s*(?:,|và|&)\\s*)+(?:III\\s*[12]|II\\s*[123]|I\\s*[12])(?!\\d))\\s*(?:[:=–\\-]|là|đều\\s+(?:là|có\\s+kiểu\\s+gene?(?:\\s+là)?|mang\\s+kiểu\\s+gene?(?:\\s+là)?))\\s*${genoTokSrc}`;
    for (const m of execWithIndices(groupSrc, "g", raw)) {
      const gTok = m[2];
      const parsed = parseXGenotypeToken(gTok);
      if (!parsed) continue;

      const sPos = buildStripIndex(raw.slice(0, m.index)).text.length;
      const sEndPos = buildStripIndex(raw.slice(0, m.index + m[0].length)).text.length;
      if (hasNegativeContext(idxObj.text, sPos)) continue;
      if (hasNegationInside(idxObj.text.slice(sPos, sEndPos))) continue;
      if (hasContradictionAfter(idxObj.text, sEndPos)) continue;

      const pidMatches = m[1].match(/III\s*[12]|II\s*[123]|I\s*[12]/g) || [];
      const badSpecs = [];
      pidMatches.forEach((rawPid) => {
        const pid = normPersonId(rawPid);
        const spec = ES146_PEDIGREE_SPEC[pid];
        if (spec && !spec.allowed.includes(parsed) && !badSpecs.some((b) => b.pid === pid)) {
          badSpecs.push({ pid, spec });
        }
      });
      if (!badSpecs.length) continue;

      let gStart;
      let gEnd;
      if (m.indices && m.indices[2]) {
        gStart = m.indices[2][0];
        gEnd = m.indices[2][1];
      } else {
        const sub = m[0].lastIndexOf(gTok);
        gStart = sub >= 0 ? m.index + sub : m.index;
        gEnd = gStart + gTok.length;
      }
      const key = `${gStart}:${gEnd}`;
      if (seenSpan.has(key)) continue;
      seenSpan.add(key);

      const first = badSpecs[0];
      const uniqueExpected = Array.from(new Set(badSpecs.map((b) => b.spec.expected)));
      const label =
        badSpecs.length === 1
          ? first.spec.label
          : `Sai kiểu gene của ${badSpecs.map((b) => b.pid).join(", ")}!`;
      const fixTo =
        uniqueExpected.length === 1
          ? uniqueExpected[0]
          : badSpecs.map((b) => `${b.pid}: ${b.spec.expected}`).join("; ");
      const reason = badSpecs.map((b) => `${b.pid}: ${b.spec.reason}`).join(" ");

      found.push({
        ruleId: first.spec.ruleId,
        pedigreeId: first.pid,
        pedigreeIds: badSpecs.map((b) => b.pid),
        severity: "factual",
        category: "factual",
        start: gStart,
        end: gEnd,
        original: raw.slice(gStart, gEnd),
        fixTo,
        label,
        reason,
      });
    }

    // 2. Direct assignments: "I1: X^H Y", "II3 (nam bt): X^h Y", "II1 (X^h Y)"
    const directSrc = `(?<![IVXivx])(III\\s*[12]|II\\s*[123]|I\\s*[12])(?!\\d)(?:\\s*\\([^)]{1,36}\\))?\\s*(?:[:=–\\-→]|là|có\\s+kiểu\\s+gene?(?:\\s+là)?|mang\\s+kiểu\\s+gene?(?:\\s+là)?|\\(\\s*)\\s*${genoTokSrc}`;
    for (const m of execWithIndices(directSrc, "g", raw)) {
      const pid = normPersonId(m[1]);
      const spec = ES146_PEDIGREE_SPEC[pid];
      if (!spec) continue;
      const gTok = m[2];
      const parsed = parseXGenotypeToken(gTok);
      if (!parsed || spec.allowed.includes(parsed)) continue;

      const sPos = buildStripIndex(raw.slice(0, m.index)).text.length;
      const sEndPos = buildStripIndex(raw.slice(0, m.index + m[0].length)).text.length;
      if (hasNegativeContext(idxObj.text, sPos)) continue;
      if (hasNegationInside(idxObj.text.slice(sPos, sEndPos))) continue;
      if (hasContradictionAfter(idxObj.text, sEndPos)) continue;

      let gStart;
      let gEnd;
      if (m.indices && m.indices[2]) {
        gStart = m.indices[2][0];
        gEnd = m.indices[2][1];
      } else {
        const sub = m[0].lastIndexOf(gTok);
        gStart = sub >= 0 ? m.index + sub : m.index;
        gEnd = gStart + gTok.length;
      }
      const key = `${gStart}:${gEnd}`;
      if (seenSpan.has(key)) continue;
      seenSpan.add(key);

      let ruleId = spec.ruleId;
      if (pid === "I2" && parsed === "XHXh") ruleId = spec.hetRuleId;
      if (pid === "II2" && parsed === "XHXH") ruleId = spec.homRuleId;

      found.push({
        ruleId,
        pedigreeId: pid,
        severity: "factual",
        category: "factual",
        start: gStart,
        end: gEnd,
        original: raw.slice(gStart, gEnd),
        fixTo: spec.expected,
        label: spec.label,
        reason: spec.reason,
      });
    }

    return found;
  }

  function personHasEs146(clean, personRe, genoRe) {
    // Direct form within one clause; refuse to cross a previous assignment into another person ("III1: X^HX^H, II2: ...")
    const otherAssignRe = /[:=]\s*[^,]+,\s*(?:III\s*[12]|II\s*[123]|I\s*[12])\s*(?:\([^)]{0,24}\)\s*)?[:=]/;
    const directRe = new RegExp(`(?<![IVXivx])${personRe.source}(?!\\d)([^.\\n;]{0,55})${genoRe.source}`);
    const dm = directRe.exec(clean);
    if (dm && !otherAssignRe.test(dm[1])) return true;
    // Grouped form: "I1, III2: X^hY" or "II1 và II3 là X^HY"
    const clauses = clean.split(/[.;\n]+/);
    for (const cl of clauses) {
      if (!genoRe.test(cl)) continue;
      const idxGeno = cl.search(genoRe);
      const before = cl.slice(0, idxGeno);
      const pRe = new RegExp(`(?<![IVXivx])${personRe.source}(?!\\d)`);
      if (pRe.test(before)) {
        const afterP = before.replace(new RegExp(`^[\\s\\S]*?(?<![IVXivx])${personRe.source}(?!\\d)`), "");
        if (!otherAssignRe.test(afterP)) return true;
      }
    }
    return false;
  }

  function evalEs146Rubric(raw, critId) {
    const clean = normAlleleSymbols(raw).replace(/\s+/g, " ");
    const gXhY_low = /[Xx]\s*\^?\s*h\s*[Yy]/;
    const gXHY_hi = /[Xx]\s*\^?\s*H\s*[Yy]/;
    const gXHXH = /[Xx]\s*\^?\s*H\s*[Xx]\s*\^?\s*H/;
    const gXHXh = /[Xx]\s*\^?\s*H\s*[Xx]\s*\^?\s*h|[Xx]\s*\^?\s*h\s*[Xx]\s*\^?\s*H/;

    if (critId === "c146_gen1") {
      return [
        personHasEs146(clean, /I\s*1/, gXhY_low),
        personHasEs146(clean, /I\s*2/, gXHXH),
      ];
    }
    if (critId === "c146_gen2") {
      return [
        personHasEs146(clean, /II\s*1/, gXHY_hi),
        personHasEs146(clean, /II\s*2/, gXHXh),
        personHasEs146(clean, /II\s*3/, gXHY_hi),
      ];
    }
    if (critId === "c146_gen3") {
      return [
        personHasEs146(clean, /III\s*2/, gXhY_low),
        personHasEs146(clean, /III\s*1/, gXHXH) && personHasEs146(clean, /III\s*1/, gXHXh),
      ];
    }
    return [];
  }

  function buildEs146PedigreeMatrix(raw, factualErrors) {
    const clean = normAlleleSymbols(raw).replace(/\s+/g, " ");
    const gXhY_low = /[Xx]\s*\^?\s*h\s*[Yy]/;
    const gXHY_hi = /[Xx]\s*\^?\s*H\s*[Yy]/;
    const gXHXH = /[Xx]\s*\^?\s*H\s*[Xx]\s*\^?\s*H/;
    const gXHXh = /[Xx]\s*\^?\s*H\s*[Xx]\s*\^?\s*h|[Xx]\s*\^?\s*h\s*[Xx]\s*\^?\s*H/;

    const wrongSet = new Set();
    (factualErrors || []).forEach((iss) => {
      if (iss.pedigreeId) wrongSet.add(iss.pedigreeId);
      if (Array.isArray(iss.pedigreeIds)) iss.pedigreeIds.forEach((p) => wrongSet.add(p));
      if (iss.ruleId === "f146_i2_het" || iss.ruleId === "f146_i2_het_word") wrongSet.add("I2");
      if (iss.ruleId === "f146_ii2_hom") wrongSet.add("II2");
    });

    const checks = {
      I1: () => personHasEs146(clean, /I\s*1/, gXhY_low),
      I2: () => personHasEs146(clean, /I\s*2/, gXHXH),
      II1: () => personHasEs146(clean, /II\s*1/, gXHY_hi),
      II2: () => personHasEs146(clean, /II\s*2/, gXHXh),
      II3: () => personHasEs146(clean, /II\s*3/, gXHY_hi),
      III2: () => personHasEs146(clean, /III\s*2/, gXhY_low),
    };

    return ES146_PEDIGREE_ORDER.map((id) => {
      const expected = ES146_PEDIGREE_SPEC[id].expected;
      if (wrongSet.has(id)) {
        return { id, expected, status: "wrong", detail: `Cần sửa thành ${expected}` };
      }
      if (id === "III1") {
        const hasHom = personHasEs146(clean, /III\s*1/, gXHXH);
        const hasHet = personHasEs146(clean, /III\s*1/, gXHXh);
        if (hasHom && hasHet) return { id, expected, status: "ok", detail: "Đủ 2 khả năng" };
        if (hasHom || hasHet) {
          return {
            id,
            expected,
            status: "partial",
            detail: hasHom ? "Thiếu khả năng X^H X^h" : "Thiếu khả năng X^H X^H",
          };
        }
        return { id, expected, status: "missing", detail: "Chưa xác định" };
      }
      if (checks[id]()) return { id, expected, status: "ok", detail: "Chính xác" };
      return { id, expected, status: "missing", detail: "Chưa xác định" };
    });
  }

  function computeExamWarnings(essayId, strippedExpanded, rub, pedigreeMatrix) {
    const warnings = [];
    const byId = Object.fromEntries((rub.rubricResults || []).map((c) => [c.id, c]));

    if (essayId === "pdf_es142") {
      if (rub.fullCount + rub.partialCount >= 2 && !/khong\s+tuong\s+dong/.test(strippedExpanded)) {
        warnings.push({
          code: "es142_non_homologous",
          severity: "tip",
          title: "Nên ghi rõ cụm “vùng không tương đồng”",
          detail: "Đề hỏi gene nằm trên vùng không tương đồng của NST X và Y — bổ sung cụm này giúp bài chặt chẽ, tránh mất điểm ý nhỏ.",
        });
      }
    }

    if (essayId === "pdf_es143" || essayId === "pdf_es145") {
      const stepRe = /(?:buoc\s*|\()\s*([123])\s*(?:\)|[:.\-–])/gi;
      const markers = [];
      let m;
      while ((m = stepRe.exec(strippedExpanded)) !== null) {
        markers.push({ num: Number(m[1]), pos: m.index, end: m.index + m[0].length });
      }
      if (markers.length >= 2) {
        const chunks = {};
        markers.forEach((mk, idx) => {
          const nextPos = idx + 1 < markers.length ? markers[idx + 1].pos : strippedExpanded.length;
          chunks[mk.num] = (chunks[mk.num] || "") + " " + strippedExpanded.slice(mk.end, nextPos);
        });
        const s1 = chunks[1] || "";
        const s3 = chunks[3] || "";
        const s1IsAdvice = /(loi khuyen|hon nhan|ket hon)/.test(s1) && !/(thu thap|pha he|xet nghiem)/.test(s1);
        const s3IsCollect = /(thu thap|pha he)/.test(s3) && !/(loi khuyen|khuyen)/.test(s3);
        if (s1IsAdvice || s3IsCollect) {
          warnings.push({
            code: "step_order",
            severity: "warn",
            title: "Thứ tự 3 bước tư vấn di truyền đang bị đảo!",
            detail: "Thứ tự đúng: Bước 1 (thu thập thông tin, lập phả hệ, xét nghiệm) → Bước 2 (xác định quy luật, tính nguy cơ) → Bước 3 (đưa ra lời khuyên).",
          });
        }
      }
    }

    if (essayId === "pdf_es146") {
      const iii1 = Array.isArray(pedigreeMatrix) ? pedigreeMatrix.find((p) => p.id === "III1") : null;
      if (iii1 && iii1.status === "partial") {
        warnings.push({
          code: "iii1_incomplete",
          severity: "warn",
          title: "Con gái III1 còn thiếu 1 khả năng kiểu gene!",
          detail: "Con gái III1 bình thường (từ X^H Y × X^H X^h) có 2 khả năng: X^H X^H hoặc X^H X^h (1/2 : 1/2). Ghi thiếu 1 khả năng dễ bị trừ điểm!",
        });
      }
      if (byId.c146_prob && byId.c146_prob.status === "full" && byId.c146_cross && byId.c146_cross.status === "missing") {
        warnings.push({
          code: "missing_cross",
          severity: "warn",
          title: "Có đáp số 1/4 nhưng thiếu sơ đồ phép lai!",
          detail: "Khi thi tự luận, hãy viết rõ phép lai II1 (X^H Y) × II2 (X^H X^h) → 4 tổ hợp để tránh bị giám khảo trừ 0.5 điểm bước lập luận.",
        });
      }
    }

    if (essayId === "pdf_es147") {
      if (byId.c147_prob && byId.c147_prob.status === "full" && byId.c147_ratio_ii && byId.c147_ratio_ii.status === "missing") {
        warnings.push({
          code: "missing_proof",
          severity: "warn",
          title: "Có đáp số 8/9 nhưng thiếu bước chứng minh 1/3 AA : 2/3 Aa!",
          detail: "Cần ghi rõ II2 và II3 bình thường từ Aa × Aa có tỉ lệ 1/3 AA : 2/3 Aa (giao tử a = 1/3) thì mới ăn trọn điểm câu b.",
        });
      }
    }

    return warnings;
  }

  function getExamBand(score10, factualCount, warningCount) {
    if (score10 >= 9.5 && factualCount === 0 && warningCount === 0) {
      return { label: "Chắc 9.5–10đ", cls: "is-top", icon: "🏆" };
    }
    if (score10 >= 8.0 && factualCount === 0) {
      return { label: "Mức Giỏi (8–9.5đ)", cls: "is-good", icon: "✅" };
    }
    if (score10 >= 6.0) {
      return { label: "Mức Khá (6–7.9đ)", cls: "is-warn", icon: "📝" };
    }
    return { label: "Cần củng cố (< 6đ)", cls: "is-danger", icon: "🚨" };
  }

  function evaluateRubric(essayId, spec, raw, idxObj) {
    const bioNorm = normBio(raw);
    const bioLowerNoGap = bioNorm.replace(/\s+/g, "");
    const strippedExpanded = expandStudentShorthand(idxObj.text);

    let totalWeight = 0;
    let earnedWeight = 0;
    let fullCount = 0;
    let partialCount = 0;
    let missingCount = 0;

    const rubricResults = spec.rubric.map((crit) => {
      totalWeight += crit.weight;
      let matchedFlags = [];

      if (essayId === "pdf_es146" && crit.checkEs146) {
        matchedFlags = evalEs146Rubric(raw, crit.id);
      } else {
        const hay = crit.checkBioNorm ? bioNorm : strippedExpanded;
        matchedFlags = crit.matchGroups.map((mg) => {
          const re = mg instanceof RegExp ? mg : mg.re;
          if (re.test(hay)) return true;
          if (crit.checkBioNorm && re.test(bioLowerNoGap)) return true;
          return false;
        });
      }

      const matchedTags = [];
      const missingTags = [];
      crit.matchGroups.forEach((mg, idx) => {
        const tag = mg instanceof RegExp ? null : mg.tag;
        if (!tag) return;
        if (matchedFlags[idx]) matchedTags.push(tag);
        else missingTags.push(tag);
      });

      const hit = matchedFlags.filter(Boolean).length;
      const total = matchedFlags.length;
      let status = "missing";
      let earned = 0;
      if (hit === total) {
        status = "full";
        earned = crit.weight;
        fullCount++;
      } else if (hit > 0) {
        status = "partial";
        earned = +(crit.weight * 0.5).toFixed(2);
        partialCount++;
      } else {
        missingCount++;
      }
      earnedWeight += earned;
      return {
        id: crit.id,
        shortName: crit.shortName || crit.label,
        label: crit.label,
        weight: crit.weight,
        earned,
        status,
        hit,
        total,
        matchedTags,
        missingTags,
        hint: crit.hint,
        starter: crit.starter || "",
        sampleSentence: crit.sampleSentence,
      };
    });

    const rawScore = totalWeight > 0 ? (earnedWeight / totalWeight) * 10 : 0;
    return {
      rubricResults,
      rawScore,
      fullCount,
      partialCount,
      missingCount,
      totalCriteria: spec.rubric.length,
    };
  }

  // ==========================================================================
  // LINE-BY-LINE RED-PEN ANALYZER & SMART POSITIONAL INSERTION PLANNER
  // ==========================================================================
  function splitStudentLines(raw) {
    const out = [];
    const s = String(raw == null ? "" : raw);
    let pos = 0;
    let displayNum = 0;
    while (pos <= s.length) {
      const nl = s.indexOf("\n", pos);
      const end = nl === -1 ? s.length : nl;
      const text = s.slice(pos, end);
      if (text.trim().length > 0) {
        out.push({
          lineIdx: out.length,
          displayNum: ++displayNum,
          start: pos,
          end,
          text,
        });
      }
      if (nl === -1) break;
      pos = nl + 1;
    }
    return out;
  }

  function matchCriteriaOnLine(essayId, spec, lineText) {
    const idxObj = buildStripIndex(lineText);
    const bioNorm = normBio(lineText);
    const bioLowerNoGap = bioNorm.replace(/\s+/g, "");
    const strippedExpanded = expandStudentShorthand(idxObj.text);
    const hits = [];
    spec.rubric.forEach((crit, orderIdx) => {
      let flags = [];
      if (essayId === "pdf_es146" && crit.checkEs146) {
        flags = evalEs146Rubric(lineText, crit.id);
      } else {
        const hay = crit.checkBioNorm ? bioNorm : strippedExpanded;
        flags = crit.matchGroups.map((mg) => {
          const re = mg instanceof RegExp ? mg : mg.re;
          if (re.test(hay)) return true;
          if (crit.checkBioNorm && re.test(bioLowerNoGap)) return true;
          return false;
        });
      }
      const hit = flags.filter(Boolean).length;
      if (hit > 0) {
        hits.push({
          id: crit.id,
          shortName: crit.shortName || crit.label,
          orderIdx,
          hit,
          total: flags.length,
          ratio: hit / Math.max(1, flags.length),
          isFull: hit === flags.length,
        });
      }
    });
    return hits;
  }

  function buildLineDiffHtml(lineText, lineStart, lineIssuesWithIdx, readOnly) {
    let out = "";
    let cursor = 0;
    lineIssuesWithIdx.forEach((wrap) => {
      const iss = wrap.issue;
      const relStart = Math.max(0, iss.start - lineStart);
      const relEnd = Math.min(lineText.length, iss.end - lineStart);
      if (relStart < cursor) return;
      if (relStart > cursor) {
        out += escHtml(lineText.slice(cursor, relStart));
      }
      const orig = lineText.slice(relStart, relEnd);
      const miniFix = readOnly
        ? ""
        : `<button type="button" class="eg-mini-fix" data-eg-fix-idx="${wrap.issueIndex}" title="Sửa chỗ này thành: ${escHtml(iss.fixTo)}">✓</button>`;
      out += `<span class="eg-inline-diff is-${iss.category}"><del class="eg-diff-del">${escHtml(orig)}</del><span class="eg-diff-ins">→ ${escHtml(iss.fixTo)}</span>${miniFix}</span>`;
      cursor = relEnd;
    });
    if (cursor < lineText.length) {
      out += escHtml(lineText.slice(cursor));
    }
    return out;
  }

  function analyzeLines(essayId, spec, raw, lines, allIssues, readOnly) {
    return lines.map((line) => {
      const lineIssuesWithIdx = [];
      allIssues.forEach((iss, issueIndex) => {
        if (iss.start >= line.start && iss.end <= line.end) {
          lineIssuesWithIdx.push({ issue: iss, issueIndex });
        }
      });

      const hasFactual = lineIssuesWithIdx.some((w) => w.issue.category === "factual");
      const hasExpr = lineIssuesWithIdx.some((w) => w.issue.category === "expression");
      const hasSpell = lineIssuesWithIdx.some((w) => w.issue.category === "spelling");

      const critHits = matchCriteriaOnLine(essayId, spec, line.text);

      const seenRule = new Set();
      const notes = [];
      lineIssuesWithIdx.forEach(({ issue }) => {
        if (seenRule.has(issue.ruleId)) return;
        seenRule.add(issue.ruleId);
        notes.push({
          category: issue.category,
          label: issue.label,
          reason: issue.reason,
        });
      });

      let lineTone = "ok";
      if (hasFactual) lineTone = "factual";
      else if (hasExpr) lineTone = "expression";
      else if (hasSpell) lineTone = "spelling";
      else if (critHits.length && !critHits.some((c) => c.isFull)) lineTone = "partial";

      return {
        lineIdx: line.lineIdx,
        displayNum: line.displayNum,
        start: line.start,
        end: line.end,
        text: line.text,
        issues: lineIssuesWithIdx,
        hasFactual,
        hasExpr,
        hasSpell,
        lineTone,
        critHits,
        notes,
        diffHtml: buildLineDiffHtml(line.text, line.start, lineIssuesWithIdx, readOnly),
      };
    });
  }

  function computeInsertionPlan(lines, lineAnalyses, rubricResults) {
    const anchorLine = {};
    const anchorScore = {};
    lineAnalyses.forEach((la) => {
      la.critHits.forEach((ch) => {
        const curBest = anchorScore[ch.id] || 0;
        if (ch.ratio >= curBest) {
          anchorScore[ch.id] = ch.ratio;
          anchorLine[ch.id] = la.lineIdx;
        }
      });
    });

    const slots = [];
    rubricResults.forEach((cr, orderIdx) => {
      if (cr.status === "full") return;
      const shortName = cr.shortName || cr.label;
      let afterLineIdx = lines.length - 1;
      let canReplaceLine = false;
      let positionLabel = "";

      if (cr.status === "partial" && anchorLine[cr.id] !== undefined) {
        afterLineIdx = anchorLine[cr.id];
        canReplaceLine = true;
        positionLabel = `Ngay sau dòng ${afterLineIdx + 1} — Hoàn thiện ý “${shortName}”`;
      } else {
        let foundPrev = -1;
        for (let j = orderIdx - 1; j >= 0; j--) {
          const prevId = rubricResults[j].id;
          if (anchorLine[prevId] !== undefined) {
            foundPrev = anchorLine[prevId];
            break;
          }
        }
        if (foundPrev >= 0) {
          afterLineIdx = foundPrev;
          if (foundPrev + 1 < lines.length) {
            positionLabel = `Giữa dòng ${foundPrev + 1} và dòng ${foundPrev + 2} — Bổ sung: “${shortName}”`;
          } else {
            positionLabel = `Cuối bài (sau dòng ${foundPrev + 1}) — Bổ sung: “${shortName}”`;
          }
        } else {
          let foundNext = -1;
          for (let j = orderIdx + 1; j < rubricResults.length; j++) {
            const nextId = rubricResults[j].id;
            if (anchorLine[nextId] !== undefined) {
              foundNext = anchorLine[nextId];
              break;
            }
          }
          if (foundNext >= 0) {
            afterLineIdx = foundNext - 1;
            positionLabel =
              foundNext === 0
                ? `Đầu bài (ngay trước dòng 1) — Bổ sung: “${shortName}”`
                : `Giữa dòng ${foundNext} và dòng ${foundNext + 1} — Bổ sung: “${shortName}”`;
          } else {
            afterLineIdx = lines.length - 1;
            positionLabel = lines.length
              ? `Cuối bài (sau dòng ${lines.length}) — Bổ sung: “${shortName}”`
              : `Thêm vào bài — “${shortName}”`;
          }
        }
      }

      slots.push({
        critId: cr.id,
        shortName,
        status: cr.status,
        afterLineIdx,
        canReplaceLine,
        positionLabel,
        missingTags: cr.missingTags || [],
        sampleSentence: cr.sampleSentence,
        starter: cr.starter || "",
        orderIdx,
      });
    });

    return slots;
  }

  function groupIssuesByRule(allIssues) {
    const map = new Map();
    allIssues.forEach((iss) => {
      const k = `${iss.ruleId}::${iss.original.toLowerCase()}`;
      if (!map.has(k)) {
        map.set(k, {
          ruleId: iss.ruleId,
          category: iss.category,
          label: iss.label,
          original: iss.original,
          fixTo: iss.fixTo,
          count: 0,
        });
      }
      map.get(k).count += 1;
    });
    return Array.from(map.values()).sort((a, b) => {
      const ord = { factual: 0, expression: 1, spelling: 2 };
      return (ord[a.category] ?? 3) - (ord[b.category] ?? 3);
    });
  }

  function analyze(essayId, rawText, opts) {
    const readOnly = !!(opts && opts.readOnly);
    const spec = ESSAY_SPECS[essayId];
    const raw = String(rawText == null ? "" : rawText);
    if (!spec) {
      return {
        supported: false,
        empty: !raw.trim(),
        score10: 0,
        rawRubricScore: 0,
        factualPenalty: 0,
        examBand: getExamBand(0, 0, 0),
        examWarnings: [],
        pedigreeMatrix: null,
        factualErrors: [],
        expressionIssues: [],
        spellingIssues: [],
        wordingIssues: [],
        allIssues: [],
        rubricResults: [],
        lineAnalyses: [],
        insertionPlan: [],
        fullCount: 0,
        partialCount: 0,
        missingCount: 0,
        totalCriteria: 0,
        annotatedHtml: escHtml(raw),
        noDiacriticsWarning: false,
      };
    }

    if (!raw.trim()) {
      return {
        supported: true,
        empty: true,
        title: spec.title,
        score10: 0,
        rawRubricScore: 0,
        factualPenalty: 0,
        examBand: getExamBand(0, 0, 0),
        examWarnings: [],
        pedigreeMatrix: essayId === "pdf_es146" ? buildEs146PedigreeMatrix("", []) : null,
        factualErrors: [],
        expressionIssues: [],
        spellingIssues: [],
        wordingIssues: [],
        allIssues: [],
        rubricResults: spec.rubric.map((c) => ({
          id: c.id,
          shortName: c.shortName || c.label,
          label: c.label,
          weight: c.weight,
          earned: 0,
          status: "missing",
          hit: 0,
          total: c.matchGroups.length,
          missingTags: [],
          hint: c.hint,
          starter: c.starter || "",
          sampleSentence: c.sampleSentence,
        })),
        lineAnalyses: [],
        insertionPlan: [],
        fullCount: 0,
        partialCount: 0,
        missingCount: spec.rubric.length,
        totalCriteria: spec.rubric.length,
        annotatedHtml: "",
        noDiacriticsWarning: false,
      };
    }

    const idxObj = buildStripIndex(raw);
    const noDiacriticsWarning = raw.trim().length >= 25 && !VN_ACCENT_TEST.test(raw);

    let candidates = [];
    for (const r of spec.factualRules) {
      candidates = candidates.concat(collectRuleMatches(r, raw, idxObj, "factual"));
    }
    if (essayId === "pdf_es146") {
      candidates = candidates.concat(collectEs146PedigreeIssues(raw, idxObj));
    }
    if (Array.isArray(spec.wordingRules)) {
      for (const r of spec.wordingRules) {
        candidates = candidates.concat(collectRuleMatches(r, raw, idxObj, "wording"));
      }
    }
    for (const r of GLOBAL_WORDING_RULES) {
      candidates = candidates.concat(collectRuleMatches(r, raw, idxObj, "wording"));
    }

    const allIssues = dedupeOverlaps(candidates);
    const factualErrors = allIssues.filter((i) => i.category === "factual");
    const expressionIssues = allIssues.filter((i) => i.category === "expression");
    const spellingIssues = allIssues.filter((i) => i.category === "spelling");
    const wordingIssues = allIssues.filter((i) => i.severity === "wording");
    const rub = evaluateRubric(essayId, spec, raw, idxObj);
    const lines = splitStudentLines(raw);
    const lineAnalyses = analyzeLines(essayId, spec, raw, lines, allIssues, readOnly);
    const insertionPlan = computeInsertionPlan(lines, lineAnalyses, rub.rubricResults);
    const pedigreeMatrix = essayId === "pdf_es146" ? buildEs146PedigreeMatrix(raw, factualErrors) : null;
    const strippedExpanded = expandStudentShorthand(idxObj.text);
    const examWarnings = computeExamWarnings(essayId, strippedExpanded, rub, pedigreeMatrix);

    const rawRubricScore = +rub.rawScore.toFixed(1);
    const factualPenalty = +(factualErrors.length * 1.0).toFixed(1);
    const score10 = Math.max(0, Math.min(10, +(rub.rawScore - factualPenalty).toFixed(1)));
    const examBand = getExamBand(score10, factualErrors.length, examWarnings.length);

    return {
      supported: true,
      empty: false,
      title: spec.title,
      score10,
      rawRubricScore,
      factualPenalty,
      examBand,
      examWarnings,
      pedigreeMatrix,
      factualErrors,
      expressionIssues,
      spellingIssues,
      wordingIssues,
      allIssues,
      rubricResults: rub.rubricResults,
      lineAnalyses,
      insertionPlan,
      fullCount: rub.fullCount,
      partialCount: rub.partialCount,
      missingCount: rub.missingCount,
      totalCriteria: rub.totalCriteria,
      annotatedHtml: buildAnnotatedHtml(raw, allIssues),
      noDiacriticsWarning,
    };
  }

  // ==========================================================================
  // ONE-CLICK AUTO-FIX, RULE FIX & EXACT POSITIONAL INSERT HELPERS
  // ==========================================================================
  function applyFixByIndex(essayId, rawText, issueIndex) {
    const raw = String(rawText == null ? "" : rawText);
    const res = analyze(essayId, raw);
    const iss = res.allIssues[issueIndex];
    if (!iss || iss.start < 0 || iss.end <= iss.start) return raw;
    return raw.slice(0, iss.start) + iss.fixTo + raw.slice(iss.end);
  }

  function applyAllFixesByRule(essayId, rawText, ruleId) {
    const raw = String(rawText == null ? "" : rawText);
    const res = analyze(essayId, raw);
    const targets = res.allIssues.filter((i) => i.ruleId === ruleId).sort((a, b) => b.start - a.start);
    if (!targets.length) return { text: raw, fixedCount: 0 };
    let out = raw;
    targets.forEach((iss) => {
      out = out.slice(0, iss.start) + iss.fixTo + out.slice(iss.end);
    });
    return { text: out, fixedCount: targets.length };
  }

  function applyAllFixes(essayId, rawText) {
    const raw = String(rawText == null ? "" : rawText);
    const res = analyze(essayId, raw);
    if (!res.allIssues.length) return { text: raw, fixedCount: 0 };

    const desc = res.allIssues.slice().sort((a, b) => b.start - a.start);
    let out = raw;
    let fixedCount = 0;
    for (const iss of desc) {
      if (iss.start >= 0 && iss.end > iss.start && iss.end <= out.length) {
        out = out.slice(0, iss.start) + iss.fixTo + out.slice(iss.end);
        fixedCount++;
      }
    }
    return { text: out, fixedCount };
  }

  function insertAtPosition(essayId, rawText, critId, afterLineIdx, mode) {
    const spec = ESSAY_SPECS[essayId];
    const raw = String(rawText == null ? "" : rawText);
    if (!spec) return raw;
    const crit = spec.rubric.find((c) => c.id === critId);
    if (!crit) return raw;

    const lines = splitStudentLines(raw);
    if (!lines.length) return crit.sampleSentence;

    const idx = Number(afterLineIdx);
    if (mode === "replace" && idx >= 0 && idx < lines.length) {
      const target = lines[idx];
      return raw.slice(0, target.start) + crit.sampleSentence + raw.slice(target.end);
    }
    if (idx < 0) {
      return `${crit.sampleSentence}\n${raw}`;
    }
    if (idx >= lines.length - 1) {
      return `${raw.trimEnd()}\n${crit.sampleSentence}`;
    }
    const anchor = lines[idx];
    return `${raw.slice(0, anchor.end)}\n${crit.sampleSentence}${raw.slice(anchor.end)}`;
  }

  function insertAllMissingSmart(essayId, rawText) {
    const spec = ESSAY_SPECS[essayId];
    const raw = String(rawText == null ? "" : rawText);
    if (!spec) return { text: raw, addedCount: 0 };
    const res = analyze(essayId, raw);
    if (!res.insertionPlan.length) return { text: raw, addedCount: 0 };

    const lines = splitStudentLines(raw);
    if (!lines.length) {
      const text = res.insertionPlan.map((s) => s.sampleSentence).join("\n");
      return { text, addedCount: res.insertionPlan.length };
    }

    const grouped = new Map();
    res.insertionPlan.forEach((slot) => {
      const k = slot.afterLineIdx;
      if (!grouped.has(k)) grouped.set(k, []);
      grouped.get(k).push(slot.sampleSentence);
    });

    const sortedKeys = Array.from(grouped.keys()).sort((a, b) => b - a);
    let out = raw;
    sortedKeys.forEach((afterIdx) => {
      const block = grouped.get(afterIdx).join("\n");
      if (afterIdx < 0) {
        out = `${block}\n${out}`;
      } else if (afterIdx >= lines.length - 1) {
        out = `${out.trimEnd()}\n${block}`;
      } else {
        const anchor = lines[afterIdx];
        out = `${out.slice(0, anchor.end)}\n${block}${out.slice(anchor.end)}`;
      }
    });
    return { text: out, addedCount: res.insertionPlan.length };
  }

  function appendCriterion(essayId, rawText, critId) {
    const spec = ESSAY_SPECS[essayId];
    if (!spec) return rawText;
    const crit = spec.rubric.find((c) => c.id === critId);
    if (!crit) return rawText;
    const base = String(rawText == null ? "" : rawText).trimEnd();
    return base ? `${base}\n${crit.sampleSentence}` : crit.sampleSentence;
  }

  function appendAllMissing(essayId, rawText) {
    return insertAllMissingSmart(essayId, rawText);
  }

  function applyOptimizeAll(essayId, rawText) {
    const f = applyAllFixes(essayId, rawText);
    const ins = insertAllMissingSmart(essayId, f.text);
    return {
      text: ins.text,
      fixedCount: f.fixedCount,
      addedCount: ins.addedCount,
    };
  }

  function renderLiveChecklistHtml(essayId, rawText) {
    const res = analyze(essayId, rawText);
    if (!res.supported) return "";
    const chips = res.rubricResults.map((cr) => {
      const icon = cr.status === "full" ? "✓" : cr.status === "partial" ? "◐" : "○";
      return `<span class="eg-live-chip is-${cr.status}" title="${escHtml(cr.label)}">${icon} ${escHtml(cr.shortName || cr.label)}</span>`;
    });
    if (essayId === "pdf_es146" && !res.empty && Array.isArray(res.pedigreeMatrix)) {
      const okCnt = res.pedigreeMatrix.filter((p) => p.status === "ok").length;
      const wrongCnt = res.pedigreeMatrix.filter((p) => p.status === "wrong").length;
      chips.push(
        `<span class="eg-live-chip is-pedigree ${wrongCnt > 0 ? "has-wrong" : okCnt === 7 ? "is-full" : ""}">🧬 Phả hệ: ${okCnt}/7${wrongCnt > 0 ? ` • ${wrongCnt} sai` : ""}</span>`
      );
    }
    return chips.join("");
  }

  // ==========================================================================
  // UI RENDERERS — RED-PEN PAPER VIEW + EXACT INSERTION SLOTS
  // ==========================================================================
  function renderLiveBadge(essayId, rawText) {
    const res = analyze(essayId, rawText);
    if (!res.supported) return "";
    if (res.empty) return "Chưa gõ bài";
    const fCnt = res.factualErrors.length;
    const eCnt = res.expressionIssues.length;
    const sCnt = res.spellingIssues.length;
    const parts = [`${res.fullCount}/${res.totalCriteria} ý đủ`];
    if (fCnt > 0) parts.push(`🔴 ${fCnt} kiến thức`);
    if (eCnt > 0) parts.push(`🟠 ${eCnt} diễn đạt`);
    if (sCnt > 0) parts.push(`🟡 ${sCnt} chính tả`);
    if (fCnt === 0 && eCnt === 0 && sCnt === 0 && res.fullCount === res.totalCriteria) {
      return `✨ ${res.fullCount}/${res.totalCriteria} ý • Chuẩn 10/10 ✓`;
    }
    return parts.join(" • ");
  }

  function getBadgeTone(res) {
    if (res.empty) return "neutral";
    if (res.factualErrors.length > 0 || res.score10 < 5) return "danger";
    if (res.wordingIssues.length > 0 || res.missingCount > 0 || res.partialCount > 0) return "warn";
    return "good";
  }

  function renderSlotHtml(slot, essayId, readOnly) {
    const isPartial = slot.status === "partial";
    return `
      <div class="eg-insert-slot ${isPartial ? "is-partial" : "is-missing"}">
        <div class="eg-slot-head">
          <span class="eg-slot-pos">📍 ${escHtml(slot.positionLabel)}</span>
          ${
            slot.missingTags && slot.missingTags.length
              ? `<span class="eg-slot-miss">Còn thiếu: <strong>${escHtml(slot.missingTags.join(", "))}</strong></span>`
              : ""
          }
        </div>
        <div class="eg-slot-preview">+ ${escHtml(slot.sampleSentence)}</div>
        ${
          readOnly
            ? ""
            : `<div class="eg-slot-actions">
                 <button type="button" class="btn btn-sm btn-primary eg-slot-btn"
                         data-eg-insert-pos="${escHtml(slot.critId)}"
                         data-after="${slot.afterLineIdx}"
                         data-mode="after"
                         data-eg-id="${escHtml(essayId)}">➕ Chèn vào vị trí này</button>
                 ${
                   slot.canReplaceLine
                     ? `<button type="button" class="btn btn-sm eg-slot-btn"
                                data-eg-insert-pos="${escHtml(slot.critId)}"
                                data-after="${slot.afterLineIdx}"
                                data-mode="replace"
                                data-eg-id="${escHtml(essayId)}">🔄 Nâng cấp dòng ${slot.afterLineIdx + 1} thành câu chuẩn</button>`
                     : ""
                 }
               </div>`
        }
      </div>
    `;
  }

  function renderPanelHtml(essayId, rawText, opts) {
    const readOnly = !!(opts && opts.readOnly);
    const canUndo = !!(opts && opts.canUndo);
    const res = analyze(essayId, rawText, { readOnly });
    if (!res.supported) return "";

    if (res.empty) {
      return `
        <div class="eg-panel">
          <div class="eg-empty-hint">
            ✍️ Bạn hãy gõ thử câu trả lời theo ý hiểu của mình vào ô trên (kể cả viết tắt hay chưa đúng hết cũng được), rồi bấm <strong>“🔍 Kiểm tra &amp; Sửa lỗi câu chữ”</strong> — hệ thống sẽ gạch lỗi trực tiếp trên từng dòng của bạn và chỉ rõ chỗ cần chèn ý thiếu!
          </div>
        </div>
      `;
    }

    const tone = getBadgeTone(res);
    const pct = Math.round(res.score10 * 10);
    const incompleteCount = res.missingCount + res.partialCount;
    const verdict =
      res.score10 >= 9.5 && res.factualErrors.length === 0
        ? "Xuất sắc! Diễn đạt mượt, đủ ý chuẩn SGK KNTT."
        : res.factualErrors.length > 0
        ? `Cẩn thận: có ${res.factualErrors.length} chỗ sai kiến thức cần sửa ngay!`
        : res.expressionIssues.length > 0
        ? "Ý đúng rồi! Chỉnh thêm vài chỗ diễn đạt Sinh học cho trọn điểm."
        : res.spellingIssues.length > 0
        ? "Ý ổn rồi, sửa nhanh chính tả / viết tắt là đẹp bài!"
        : "Khá ổn rồi, chèn thêm đúng vị trí các ý còn thiếu là 10 điểm!";

    const actionRowHtml =
      !readOnly && (res.allIssues.length > 0 || incompleteCount > 0 || canUndo)
        ? `
          <div class="eg-bulk-actions">
            ${
              res.allIssues.length > 0 && incompleteCount > 0
                ? `<button type="button" class="btn btn-sm btn-primary eg-opt-btn" data-eg-optimize-all="${escHtml(essayId)}">⚡ Tối ưu cả bài (Sửa + Chèn ý)</button>`
                : ""
            }
            ${
              res.allIssues.length > 0
                ? `<button type="button" class="btn btn-sm ${incompleteCount > 0 ? "" : "btn-primary"}" data-eg-fix-all="${escHtml(essayId)}">🪄 Sửa tất cả ${res.allIssues.length} lỗi câu chữ</button>`
                : ""
            }
            ${
              incompleteCount > 0
                ? `<button type="button" class="btn btn-sm" data-eg-insert-all="${escHtml(essayId)}">🧩 Chèn đúng vị trí ${incompleteCount} ý thiếu</button>`
                : ""
            }
            ${
              canUndo
                ? `<button type="button" class="btn btn-sm eg-undo-btn" data-eg-undo="${escHtml(essayId)}">↩️ Hoàn tác</button>`
                : ""
            }
          </div>
        `
        : "";

    const warningsHtml =
      res.examWarnings && res.examWarnings.length
        ? `
          <div class="eg-warnings-box">
            <div class="eg-block-title">⚠️ Cảnh báo giám khảo (dễ bị trừ điểm oan):</div>
            ${res.examWarnings
              .map(
                (w) => `
                <div class="eg-warning-item is-${w.severity}">
                  <strong>${w.severity === "warn" ? "⚠" : "💡"} ${escHtml(w.title)}:</strong>
                  <span>${escHtml(w.detail)}</span>
                </div>`
              )
              .join("")}
          </div>
        `
        : "";

    const pedigreeHtml =
      essayId === "pdf_es146" && Array.isArray(res.pedigreeMatrix)
        ? `
          <div class="eg-pedigree-box">
            <div class="eg-block-title">🧬 Bảng soi nhanh 7 thành viên phả hệ (${res.pedigreeMatrix.filter((p) => p.status === "ok").length}/7 chuẩn):</div>
            <div class="eg-pedigree-grid">
              ${res.pedigreeMatrix
                .map((p) => {
                  const icon = p.status === "ok" ? "✓" : p.status === "wrong" ? "✗" : p.status === "partial" ? "⚠" : "○";
                  return `
                    <div class="eg-ped-cell is-${p.status}">
                      <div class="eg-ped-head"><strong>${escHtml(p.id)}</strong><span class="eg-ped-ico">${icon}</span></div>
                      <div class="eg-ped-detail">${escHtml(p.detail)}</div>
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        `
        : "";

    const compareHtml = `
      <details class="eg-compare-box">
        <summary class="eg-compare-summary">📊 So sánh bài mình vs Đáp án chuẩn SGK KNTT (${res.fullCount}/${res.totalCriteria} ý trùng khớp)</summary>
        <div class="eg-compare-grid">
          <div class="eg-compare-col">
            <div class="eg-compare-col-title">✍️ Bài làm của bạn</div>
            <div class="eg-compare-student">${res.annotatedHtml}</div>
          </div>
          <div class="eg-compare-col">
            <div class="eg-compare-col-title">📘 Đáp án chuẩn theo barem SGK KNTT</div>
            <div class="eg-compare-std-list">
              ${res.rubricResults
                .map((cr) => {
                  const stLbl = cr.status === "full" ? "✅ Đã có ý này" : cr.status === "partial" ? "⚠ Còn sơ sài" : "➕ Còn thiếu";
                  const miss =
                    cr.status !== "full" && cr.missingTags && cr.missingTags.length
                      ? `<div class="eg-compare-miss">Thiếu: <strong>${escHtml(cr.missingTags.join(", "))}</strong></div>`
                      : "";
                  return `
                    <div class="eg-compare-item is-${cr.status}">
                      <div class="eg-compare-item-head">
                        <span>${stLbl}</span>
                        <em>${cr.earned}/${cr.weight}đ</em>
                      </div>
                      <div class="eg-compare-item-text">${escHtml(cr.sampleSentence)}</div>
                      ${miss}
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        </div>
      </details>
    `;

    const diacriticHtml = res.noDiacriticsWarning
      ? `<div class="eg-tip-banner">💡 <strong>Mẹo nhỏ:</strong> Bạn đang gõ tiếng Việt không dấu. Hệ thống vẫn chấm ý bình thường, nhưng đi thi nhớ viết đầy đủ dấu và đúng thuật ngữ KNTT nhé!</div>`
      : "";

    const slotsByAfter = new Map();
    res.insertionPlan.forEach((slot) => {
      if (!slotsByAfter.has(slot.afterLineIdx)) slotsByAfter.set(slot.afterLineIdx, []);
      slotsByAfter.get(slot.afterLineIdx).push(slot);
    });

    const catBadgeHtml = (la) => {
      if (la.hasFactual) return `<span class="eg-line-badge is-factual">🔴 Sai kiến thức</span>`;
      if (la.hasExpr) return `<span class="eg-line-badge is-expression">🟠 Sai / vụng diễn đạt</span>`;
      if (la.hasSpell) return `<span class="eg-line-badge is-spelling">🟡 Chính tả / viết tắt</span>`;
      const fullNames = la.critHits.filter((c) => c.isFull).map((c) => c.shortName);
      if (fullNames.length) return `<span class="eg-line-badge is-ok">✅ Đạt ý: ${escHtml(fullNames.join(", "))}</span>`;
      if (la.critHits.length) return `<span class="eg-line-badge is-partial">📝 Đang viết: ${escHtml(la.critHits.map((c) => c.shortName).join(", "))}</span>`;
      return `<span class="eg-line-badge is-neutral">Đã ghi nhận</span>`;
    };

    const topSlotsHtml = (slotsByAfter.get(-1) || [])
      .map((s) => renderSlotHtml(s, essayId, readOnly))
      .join("");

    const paperLinesHtml = res.lineAnalyses
      .map((la) => {
        const notesHtml = la.notes.length
          ? `<div class="eg-line-notes">${la.notes
              .map(
                (n) =>
                  `<div class="eg-line-note is-${n.category}"><strong>${
                    n.category === "factual" ? "🔴" : n.category === "expression" ? "🟠" : "🟡"
                  } ${escHtml(n.label)}:</strong> ${escHtml(n.reason)}</div>`
              )
              .join("")}</div>`
          : "";
        const afterSlotsHtml = (slotsByAfter.get(la.lineIdx) || [])
          .map((s) => renderSlotHtml(s, essayId, readOnly))
          .join("");
        return `
          <div class="eg-line-card is-${la.lineTone}">
            <div class="eg-line-head">
              <span class="eg-line-num">Dòng ${la.displayNum}</span>
              ${catBadgeHtml(la)}
            </div>
            <div class="eg-line-text">${la.diffHtml}</div>
            ${notesHtml}
          </div>
          ${afterSlotsHtml}
        `;
      })
      .join("");

    const grouped = groupIssuesByRule(res.allIssues);
    const groupedHtml = grouped.length
      ? `
        <div class="eg-block">
          <div class="eg-block-title">⚡ Tóm tắt lỗi theo nhóm (bấm sửa nhanh 1 lần):</div>
          <div class="eg-grouped-bar">
            ${grouped
              .map(
                (g) => `
                  <div class="eg-group-chip is-${g.category}">
                    <span class="eg-group-dot">${g.category === "factual" ? "🔴" : g.category === "expression" ? "🟠" : "🟡"}</span>
                    <span>“${escHtml(g.original)}” → <strong>“${escHtml(g.fixTo)}”</strong>${g.count > 1 ? ` <em>(×${g.count})</em>` : ""}</span>
                    ${
                      readOnly
                        ? ""
                        : `<button type="button" class="eg-group-fix-btn" data-eg-fix-rule="${escHtml(g.ruleId)}" data-eg-id="${escHtml(essayId)}">${g.count > 1 ? `Sửa cả ${g.count}` : "Sửa"}</button>`
                    }
                  </div>`
              )
              .join("")}
          </div>
        </div>
      `
      : `<div class="eg-clean-note">✅ Tuyệt vời! Không phát hiện lỗi kiến thức, lỗi diễn đạt hay chính tả/viết tắt nào!</div>`;

    const rubricHtml = `
      <div class="eg-block">
        <div class="eg-block-title">📋 Tổng kết từng ý ăn điểm (${res.fullCount}/${res.totalCriteria} ý đủ):</div>
        <div class="eg-crit-list">
          ${res.rubricResults
            .map((cr) => {
              const icon = cr.status === "full" ? "✓" : cr.status === "partial" ? "⚠" : "✗";
              const stLabel = cr.status === "full" ? "Đủ ý" : cr.status === "partial" ? "Còn sơ sài" : "Thiếu ý";
              return `
                <div class="eg-crit-item is-${cr.status}">
                  <div class="eg-crit-top">
                    <span class="eg-crit-icon">${icon}</span>
                    <div class="eg-crit-body">
                      <div class="eg-crit-title">
                        <strong>${escHtml(cr.label)}</strong>
                        <span class="eg-crit-pts">${cr.earned}/${cr.weight}đ • ${stLabel}</span>
                      </div>
                      ${
                        cr.status === "partial" && ((cr.matchedTags && cr.matchedTags.length) || (cr.missingTags && cr.missingTags.length))
                          ? `<div class="eg-crit-sub">${
                              cr.matchedTags.length ? `<span class="eg-sub-ok">✓ Đã có: <strong>${escHtml(cr.matchedTags.join(", "))}</strong></span>` : ""
                            }${
                              cr.matchedTags.length && cr.missingTags.length ? " • " : ""
                            }${
                              cr.missingTags.length ? `<span class="eg-sub-miss">⚠ Còn thiếu: <strong>${escHtml(cr.missingTags.join(", "))}</strong></span>` : ""
                            }</div>`
                          : ""
                      }
                      ${
                        cr.status === "full"
                          ? ""
                          : cr.starter
                          ? `<div class="eg-crit-starter">✍️ <span>Gợi ý tự viết:</span> <code>${escHtml(cr.starter)}</code></div>`
                          : `<div class="eg-crit-hint">💡 ${escHtml(cr.hint)}</div>`
                      }
                    </div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    return `
      <div class="eg-panel is-${tone}">
        <div class="eg-header">
          <div>
            <div class="eg-score-line">
              <span class="eg-score-pill is-${tone}">${res.score10.toFixed(1).replace(/\.0$/, "")}/10 điểm ước tính</span>
              <span class="eg-band-pill ${res.examBand.cls}">${res.examBand.icon} ${escHtml(res.examBand.label)}</span>
              <span class="eg-verdict">${escHtml(verdict)}</span>
            </div>
            <div class="eg-barem-line">
              Điểm ý: <strong>${res.rawRubricScore.toFixed(1).replace(/\.0$/, "")}/10</strong>
              ${res.factualPenalty > 0 ? ` • Trừ lỗi kiến thức: <strong class="txt-danger">−${res.factualPenalty.toFixed(1).replace(/\.0$/, "")}đ</strong>` : ""}
            </div>
            <div class="eg-subcounts">
              ${res.factualErrors.length ? `<span class="txt-danger">🔴 ${res.factualErrors.length} sai kiến thức</span>` : ""}
              ${res.expressionIssues.length ? `<span class="txt-expr">🟠 ${res.expressionIssues.length} sai/vụng diễn đạt</span>` : ""}
              ${res.spellingIssues.length ? `<span class="txt-warn">🟡 ${res.spellingIssues.length} chính tả/viết tắt</span>` : ""}
              <span>✓ ${res.fullCount}/${res.totalCriteria} ý đủ</span>
              ${incompleteCount ? `<span>➕ ${incompleteCount} ý cần bổ sung</span>` : ""}
            </div>
          </div>
        </div>
        <div class="eg-progress"><div class="eg-progress-bar is-${tone}" style="width:${pct}%"></div></div>
        ${actionRowHtml}
        ${diacriticHtml}
        ${warningsHtml}
        ${pedigreeHtml}
        <div class="eg-block">
          <div class="eg-block-title">📝 Soi trực tiếp từng dòng &amp; vị trí chèn ý đúng:</div>
          <div class="eg-paper">
            ${topSlotsHtml}
            ${paperLinesHtml}
          </div>
        </div>
        ${groupedHtml}
        ${rubricHtml}
        ${compareHtml}
      </div>
    `;
  }

  function getMaxHintLevel(essayId) {
    const spec = ESSAY_SPECS[essayId];
    return spec && Array.isArray(spec.hints) ? spec.hints.length : 0;
  }

  function getBlankTemplate(essayId) {
    const spec = ESSAY_SPECS[essayId];
    return (spec && spec.blankTemplate) || "";
  }

  function renderHintBoxHtml(essayId, level) {
    const spec = ESSAY_SPECS[essayId];
    const lvl = Math.max(0, Number(level) || 0);
    if (!spec || !Array.isArray(spec.hints) || lvl <= 0) return "";
    const max = spec.hints.length;
    const shown = spec.hints.slice(0, Math.min(lvl, max));
    return `
      <div class="eg-hint-box">
        <div class="eg-hint-header">
          <strong>💡 Gợi ý từng bước (${shown.length}/${max}) — chưa lộ đáp án ngay!</strong>
          <button type="button" class="btn btn-sm eg-hint-close-btn" data-eg-hint-close="${escHtml(essayId)}">🙈 Ẩn</button>
        </div>
        <div class="eg-hint-steps">
          ${shown
            .map(
              (h, idx) => `
              <div class="eg-hint-step is-lvl-${idx + 1}">
                <div class="eg-hint-step-title">${escHtml(h.title)}</div>
                <pre class="eg-hint-step-body">${escHtml(h.body)}</pre>
              </div>`
            )
            .join("")}
        </div>
        <div class="eg-hint-actions">
          ${
            shown.length < max
              ? `<button type="button" class="btn btn-sm btn-primary" data-eg-hint-next="${escHtml(essayId)}">💡 Mở gợi ý sâu hơn (${shown.length + 1}/${max})</button>`
              : ""
          }
          ${
            shown.length >= max && spec.blankTemplate
              ? `<button type="button" class="btn btn-sm btn-primary" data-eg-use-template="${escHtml(essayId)}">📋 Chép khung điền khuyết vào ô bài làm</button>`
              : ""
          }
        </div>
      </div>
    `;
  }

  window.BIO12_ESSAY_GRADER = {
    analyze,
    applyFixByIndex,
    applyAllFixesByRule,
    applyAllFixes,
    applyOptimizeAll,
    insertAtPosition,
    insertAllMissingSmart,
    appendCriterion,
    appendAllMissing,
    renderLiveBadge,
    renderLiveChecklistHtml,
    renderPanelHtml,
    renderHintBoxHtml,
    getBlankTemplate,
    getMaxHintLevel,
    getBadgeTone: (essayId, rawText) => getBadgeTone(analyze(essayId, rawText)),
    supportedIds: Object.keys(ESSAY_SPECS),
  };
})();
