# -*- coding: utf-8 -*-
"""
Builder script for Lịch sử 12 — Cuối HK1 (Bài 1–6)
Chuẩn Ma trận Sở GD&ĐT Đồng Nai (KH 7209, năm học 2026–2027) & Đề cương 12A5
Generates: C:\\Users\\Admin\\.gemini\\antigravity\\scratch\\on-thi-12-su-sinh\\su12\\data_ck1.js
"""
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT_JS = os.path.join(HERE, "data_ck1.js")
SRC_B15_DIR = r"C:\Users\Admin\.gemini\antigravity\scratch\lich-su-12-thi-thu\data"
SRC_B6_JS = os.path.join(HERE, "data.js")

NODE_EXTRACTOR = r"""
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const b15Dir = process.argv[1];
const b6Path = process.argv[2];

const ctx1 = { window: { LS12_LESSONS: [] } };
for (let i = 1; i <= 5; i++) {
  const code = fs.readFileSync(path.join(b15Dir, 'bai' + i + '.js'), 'utf8');
  vm.runInNewContext(code, ctx1);
}

const ctx2 = { window: {} };
vm.runInNewContext(fs.readFileSync(b6Path, 'utf8'), ctx2);

process.stdout.write(JSON.stringify({
  b15: ctx1.window.LS12_LESSONS,
  b6: ctx2.window.SU12_B6
}));
"""


def load_sources():
    res = subprocess.run(
        ["node", "-e", NODE_EXTRACTOR, SRC_B15_DIR, SRC_B6_JS],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


def infer_level(q_text, idx, is_trap):
    t = q_text.lower()
    if any(k in t for k in [
        "tư liệu", "nhận xét", "chứng tỏ", "bài học", "khác biệt", "điểm mới",
        "tác động", "ý nghĩa", "tại sao", "vì sao", "nguyên nhân quyết định",
        "mối quan hệ", "đặc trưng", "phản ánh", "thách thức", "vận dụng"
    ]):
        return "VD" if (is_trap or "bài học" in t or "vận dụng" in t or "khác biệt" in t) else "TH"
    if any(k in t for k in ["không phải", "ngoại trừ", "sai", "trực tiếp", "bước ngoặt", "chủ yếu", "quan trọng nhất"]):
        return "TH"
    return "NB"


def is_trap_question(q_text):
    t = q_text.lower()
    return any(k in t for k in [
        "không phải", "ngoại trừ", "khác biệt", "trực tiếp", "bước ngoặt",
        "đặc trưng", "tư liệu", "nhầm", "không thuộc", "không có", "trước khi",
        "quyết định nhất", "chủ yếu"
    ])


def make_tip(explanation, cat_short):
    s = (explanation or "").strip()
    if not s:
        return f"Ôn kỹ trọng tâm {cat_short} trong SGK Lịch sử 12 KNTT."
    # First clean sentence capped gently
    parts = re.split(r"(?<=[.!?])\s+", s)
    first = parts[0]
    if len(first) > 135:
        first = first[:132].rsplit(" ", 1)[0] + "..."
    return first


def main():
    raw = load_sources()
    b15 = raw["b15"]
    b6 = raw["b6"]

    categories = [
        {"id": "bai1", "label": "Bài 1 • Liên hợp quốc", "short": "Bài 1 (LHQ)", "color": "#2563eb", "topic": "cd1"},
        {"id": "bai2", "label": "Bài 2 • Trật tự hai cực Ianta", "short": "Bài 2 (Ianta)", "color": "#7c3aed", "topic": "cd1"},
        {"id": "bai3", "label": "Bài 3 • Trật tự sau Chiến tranh lạnh", "short": "Bài 3 (Đa cực)", "color": "#0d9488", "topic": "cd1"},
        {"id": "bai4", "label": "Bài 4 • Sự ra đời & phát triển ASEAN", "short": "Bài 4 (ASEAN)", "color": "#c2410c", "topic": "cd2"},
        {"id": "bai5", "label": "Bài 5 • Cộng đồng ASEAN", "short": "Bài 5 (CĐ ASEAN)", "color": "#b45309", "topic": "cd2"},
        {"id": "bai6", "label": "Bài 6 • Cách mạng tháng Tám 1945", "short": "Bài 6 (CMT8)", "color": "#b91c1c", "topic": "cd3"},
    ]
    cat_short = {c["id"]: c["short"] for c in categories}

    mc_list = []
    tf_list = []
    mc_counter = 1
    tf_counter = 1

    # Normalize Bài 1–5 from lich-su-12-thi-thu
    for lesson in b15:
        cat_id = lesson["id"].replace("-", "")  # 'bai-1' -> 'bai1'
        assert cat_id in cat_short, f"Unexpected lesson id: {lesson['id']}"
        for q in lesson["mc"]:
            q_text = q["question"].strip()
            trap = is_trap_question(q_text)
            lvl = infer_level(q_text, mc_counter, trap)
            exp = (q.get("explanation") or "").strip()
            mc_list.append({
                "id": f"ck1-mc-{mc_counter:03d}",
                "cat": cat_id,
                "level": lvl,
                "trap": trap,
                "question": q_text,
                "options": [str(o).strip() for o in q["options"]],
                "answer": int(q["answer"]),
                "explanation": exp,
                "tip": make_tip(exp, cat_short[cat_id]),
            })
            mc_counter += 1

        for t in lesson["tf"]:
            passage = (t.get("quote") or t.get("passage") or "").strip()
            src = (t.get("source") or "SGK Lịch sử 12, Kết nối tri thức với cuộc sống").strip().strip("()")
            stmts = []
            for it in t["items"]:
                stmts.append({
                    "key": it["key"].strip().lower(),
                    "text": it["text"].strip(),
                    "answer": bool(it["answer"]),
                    "explanation": (it.get("explanation") or "").strip(),
                })
            tf_list.append({
                "id": f"ck1-tf-{tf_counter:03d}",
                "cat": cat_id,
                "title": f"{cat_short[cat_id]} • Tư liệu {t.get('num', tf_counter)}",
                "passage": passage,
                "source": src,
                "statements": stmts,
            })
            tf_counter += 1

    # Normalize Bài 6 from existing SU12_B6
    for q in b6["mc"]:
        q_text = q["question"].strip()
        exp = (q.get("explanation") or "").strip()
        tip = (q.get("tip") or make_tip(exp, cat_short["bai6"])).strip()
        mc_list.append({
            "id": f"ck1-mc-{mc_counter:03d}",
            "cat": "bai6",
            "level": q.get("level", infer_level(q_text, mc_counter, bool(q.get("trap")))),
            "trap": bool(q.get("trap", is_trap_question(q_text))),
            "question": q_text,
            "options": [str(o).strip() for o in q["options"]],
            "answer": int(q["answer"]),
            "explanation": exp,
            "tip": tip,
        })
        mc_counter += 1

    for t in b6["tf"]:
        stmts = []
        for s in t["statements"]:
            stmts.append({
                "key": s["key"].strip().lower(),
                "text": s["text"].strip(),
                "answer": bool(s["answer"]),
                "explanation": (s.get("explanation") or "").strip(),
            })
        tf_list.append({
            "id": f"ck1-tf-{tf_counter:03d}",
            "cat": "bai6",
            "title": t.get("title", f"Bài 6 • Tư liệu {tf_counter}"),
            "passage": (t.get("passage") or "").strip(),
            "source": (t.get("source") or "SGK Lịch sử 12, KNTT, Bài 6").strip(),
            "statements": stmts,
        })
        tf_counter += 1

    # 10 Original High-Value VD / Trap MC (Sở ĐN KH 7209 focus)
    extra_mc = [
        {
            "cat": "bai1", "level": "VD", "trap": True,
            "question": "Điểm khác biệt căn bản giúp Liên hợp quốc hoạt động hiệu quả hơn so với Hội Quốc liên (1920) là gì?",
            "options": [
                "Liên hợp quốc chỉ tập trung giải quyết các vấn đề kinh tế, bỏ qua an ninh.",
                "Có nguyên tắc nhất trí của 5 nước Ủy viên thường trực Hội đồng Bảo an và sự tham gia rộng rãi toàn cầu.",
                "Loại bỏ hoàn toàn vai trò của các cường quốc trong việc duy trì hòa bình thế giới.",
                "Hoạt động hoàn toàn dưới sự chỉ đạo trực tiếp của Mỹ và Tây Âu."
            ],
            "answer": 1,
            "explanation": "Khác với Hội Quốc liên thiếu vắng nhiều cường quốc và không có cơ chế cưỡng chế hiệu quả, Liên hợp quốc có sự tham gia của hầu hết các quốc gia trên thế giới và nguyên tắc nhất trí giữa 5 nước Ủy viên thường trực HĐBA (Liên Xô/Nga, Mỹ, Anh, Pháp, Trung Quốc), giúp ngăn chặn hiệu quả nguy cơ Chiến tranh thế giới thứ ba.",
            "tip": "LHQ khác Hội Quốc liên: phổ cập toàn cầu + nguyên tắc đồng thuận 5 cường quốc HĐBA."
        },
        {
            "cat": "bai1", "level": "TH", "trap": True,
            "question": "Nguyên tắc hoạt động nào của Liên hợp quốc là cơ sở pháp lý trực tiếp giúp Việt Nam đấu tranh bảo vệ chủ quyền biển, đảo bằng biện pháp hòa bình?",
            "options": [
                "Không can thiệp vào công việc nội bộ và can thiệp vũ trang khi cần thiết.",
                "Tôn trọng toàn vẹn lãnh thổ, độc lập chính trị và giải quyết tranh chấp bằng biện pháp hòa bình.",
                "Quyền phủ quyết của tất cả các quốc gia thành viên tại Đại hội đồng.",
                "Ủy quyền cho các cường quốc phân xử mọi tranh chấp biên giới trên biển."
            ],
            "answer": 1,
            "explanation": "Hiến chương Liên hợp quốc quy định rõ nguyên tắc tôn trọng toàn vẹn lãnh thổ, độc lập chính trị quốc gia và giải quyết các tranh chấp quốc tế bằng biện pháp hòa bình — nền tảng pháp lý quốc tế quan trọng cho đường lối đối ngoại của Việt Nam.",
            "tip": "Bảo vệ chủ quyền theo LHQ = tôn trọng toàn vẹn lãnh thổ + giải quyết hòa bình."
        },
        {
            "cat": "bai2", "level": "VD", "trap": True,
            "question": "Hội nghị Ianta (2/1945) và Trật tự hai cực Ianta có tác động như thế nào đến phong trào giải phóng dân tộc ở khu vực Đông Nam Á?",
            "options": [
                "Công nhận ngay lập tức nền độc lập của tất cả các nước thuộc địa Đông Nam Á.",
                "Quy định phần lớn Đông Nam Á thuộc phạm vi ảnh hưởng truyền thống của các nước phương Tây, gây khó khăn cho phong trào giải phóng dân tộc.",
                "Giao toàn bộ Đông Dương cho Liên Xô trực tiếp bảo hộ và quản lý lâu dài.",
                "Ngăn cản hoàn toàn mọi cuộc đấu tranh vũ trang của nhân dân châu Á."
            ],
            "answer": 1,
            "explanation": "Tại Hội nghị Ianta, các cường quốc thỏa thuận các vùng còn lại ở châu Á (trong đó có Đông Nam Á, Nam Á, Tây Á) vẫn thuộc phạm vi ảnh hưởng của các nước phương Tây — tạo điều kiện cho thực dân Anh, Pháp, Hà Lan quay trở lại tái chiếm thuộc địa.",
            "tip": "Bẫy Ianta về ĐNA: thuộc phạm vi ảnh hưởng truyền thống phương Tây (không công nhận độc lập ngay!)."
        },
        {
            "cat": "bai2", "level": "TH", "trap": True,
            "question": "Nhận định nào sau đây phản ánh ĐÚNG nhất nguyên nhân sâu xa dẫn tới sự sụp đổ của Trật tự hai cực Ianta (1989–1991)?",
            "options": [
                "Mỹ rút khỏi châu Âu và giải tán khối NATO ngay đầu thập niên 1980.",
                "Cuộc chạy đua vũ trang kéo dài làm cả hai siêu cường suy giảm thế mạnh, cùng sự vươn lên của các trung tâm kinh tế và sự tan rã của Liên Xô.",
                "Liên hợp quốc bỏ phiếu bãi bỏ toàn bộ các thỏa thuận Ianta năm 1990.",
                "Các nước Đông Nam Á thành lập ASEAN năm 1967 đã đánh đổ trật tự hai cực."
            ],
            "answer": 1,
            "explanation": "Chạy đua vũ trang tốn kém làm cả Mỹ và Liên Xô suy giảm vị thế tương đối; Tây Âu, Nhật Bản và các nước đang phát triển vươn lên mạnh mẽ; đặc biệt cuộc khủng hoảng và tan rã của Liên Xô (1991) là nguyên nhân trực tiếp đặt dấu chấm hết cho Trật tự hai cực Ianta.",
            "tip": "Sụp đổ hai cực: chạy đua vũ trang làm suy yếu + trung tâm mới vươn lên + Liên Xô tan rã (1991)."
        },
        {
            "cat": "bai3", "level": "VD", "trap": True,
            "question": "Trong xu thế đa cực sau Chiến tranh lạnh, đâu là thách thức lớn nhất mà các quốc gia đang phát triển như Việt Nam phải đối mặt?",
            "options": [
                "Mất hoàn toàn cơ hội tiếp cận khoa học – công nghệ hiện đại.",
                "Sự cạnh tranh chiến lược gay gắt giữa các nước lớn và nguy cơ tụt hậu nếu không chủ động đổi mới, nâng cao nội lực.",
                "Không thể thiết lập quan hệ ngoại giao song phương với các cường quốc.",
                "Chấm dứt toàn bộ hoạt động thương mại đa phương toàn cầu."
            ],
            "answer": 1,
            "explanation": "Xu thế đa cực mở ra cơ hội hợp tác đa dạng nhưng đồng thời khiến cạnh tranh địa chính trị – kinh tế giữa các nước lớn (Mỹ, Trung Quốc, EU, Nga...) gia tăng, đòi hỏi Việt Nam phải giữ vững độc lập tự chủ, đa phương hóa và nâng cao nội lực.",
            "tip": "Cơ hội = hợp tác đa dạng; Thách thức = cạnh tranh nước lớn + nguy cơ tụt hậu."
        },
        {
            "cat": "bai3", "level": "VD", "trap": True,
            "question": "Nhận định nào sau đây KHÔNG đúng khi nói về vai trò của Mỹ trong trật tự thế giới sau Chiến tranh lạnh?",
            "options": [
                "Mỹ vẫn là cường quốc hàng đầu thế giới về kinh tế, quân sự và khoa học – công nghệ.",
                "Mỹ nỗ lực theo đuổi chiến lược thiết lập trật tự thế giới đơn cực do Mỹ chi phối.",
                "Mỹ đã thành công tuyệt đối trong việc áp đặt mô hình trật tự đơn cực trên toàn cầu.",
                "Sức mạnh tương đối của Mỹ suy giảm trước sự trỗi dậy của Trung Quốc, EU và các cực mới."
            ],
            "answer": 2,
            "explanation": "Mỹ muốn thiết lập trật tự đơn cực nhưng KHÔNG thành công tuyệt đối vì sự vươn lên mạnh mẽ của nhiều trung tâm quyền lực khác (Trung Quốc, EU, Nhật Bản, Nga, Ấn Độ...) thúc đẩy xu thế đa cực.",
            "tip": "Mỹ MUỐN đơn cực nhưng KHÔNG THỂ thiết lập trật tự đơn cực tuyệt đối!"
        },
        {
            "cat": "bai4", "level": "VD", "trap": True,
            "question": "Sự kiện nào đánh dấu bước ngoặt chuyển giai đoạn của ASEAN từ “đối thoại, xây dựng lòng tin” sang giai đoạn “tăng cường hợp tác sâu rộng dựa trên nền tảng pháp lý chung”?",
            "options": [
                "Thông qua Tuyên bố Băng Cốc (8/1967).",
                "Ký kết Hiệp ước Ba-li (2/1976).",
                "Thông qua Hiến chương ASEAN (11/2007) và có hiệu lực năm 2008.",
                "Kết nạp Việt Nam trở thành thành viên thứ 7 (7/1995)."
            ],
            "answer": 2,
            "explanation": "Cần phân biệt rõ: Tuyên bố Băng Cốc (1967) khai sinh ASEAN; Hiệp ước Ba-li (1976) xác định nguyên tắc cơ bản quan hệ giữa các nước và khởi sắc hợp tác; Hiến chương ASEAN (2007) tạo cơ sở pháp lý – thể chế vững chắc để tiến tới Cộng đồng ASEAN.",
            "tip": "1967 khai sinh (Băng Cốc) • 1976 khởi sắc (Ba-li) • 2007 pháp lý chung (Hiến chương)."
        },
        {
            "cat": "bai4", "level": "VD", "trap": True,
            "question": "Việc Việt Nam gia nhập ASEAN (7/1995) có ý nghĩa quan trọng như thế nào đối với tiến trình mở rộng ASEAN từ 5 lên 10 nước?",
            "options": [
                "Chấm dứt ngay lập tức mọi khác biệt về trình độ phát triển trong khu vực.",
                "Đẩy nhanh quá trình hòa giải, phá vỡ thế đối đầu lịch sử giữa hai nhóm nước Đông Nam Á và thúc đẩy kết nạp Lào, Mi-an-ma, Cam-pu-chia.",
                "Biến ASEAN thành một liên minh quân sự phòng thủ chung chống lại bên ngoài.",
                "Khiến ASEAN từ bỏ hoàn toàn nguyên tắc không can thiệp vào công việc nội bộ."
            ],
            "answer": 1,
            "explanation": "Việt Nam là nước xã hội chủ nghĩa đầu tiên ở Đông Nam Á gia nhập ASEAN (28/7/1995), đánh dấu sự khép lại của thời kỳ đối đầu Đông Dương – ASEAN và mở đường cho sự ra đời của ASEAN 10 (1999).",
            "tip": "VN gia nhập 1995 = mở cửa hòa giải, thúc đẩy hoàn tất ASEAN 10 (1999)."
        },
        {
            "cat": "bai5", "level": "VD", "trap": True,
            "question": "Điểm giống nhau giữa Tầm nhìn Cộng đồng ASEAN 2025 (thông qua 2015) và ba trụ cột của Cộng đồng ASEAN là gì?",
            "options": [
                "Chỉ chú trọng tự do hóa thương mại hàng hóa, bỏ qua hợp tác chính trị – an ninh.",
                "Hướng tới xây dựng một cộng đồng gắn kết về chính trị, liên kết về kinh tế, có trách nhiệm về xã hội và lấy người dân làm trung tâm.",
                "Chuyển ASEAN thành một nhà nước liên bang duy nhất có chung đồng tiền.",
                "Giao toàn bộ quyền quyết định an ninh khu vực cho một siêu cường bên ngoài."
            ],
            "answer": 1,
            "explanation": "Ba trụ cột APSC (Chính trị – An ninh), AEC (Kinh tế) và ASCC (Văn hóa – Xã hội) cùng Tầm nhìn Cộng đồng ASEAN sau 2015 đều hướng tới mục tiêu xuyên suốt: gắn kết chính trị, liên kết kinh tế, trách nhiệm xã hội và hướng tới người dân.",
            "tip": "Cộng đồng ASEAN = 3 trụ cột (APSC + AEC + ASCC) • lấy người dân làm trung tâm (KHÔNG phải nhà nước liên bang!)."
        },
        {
            "cat": "bai6", "level": "TH", "trap": True,
            "question": "Bốn tỉnh đầu tiên giành được chính quyền ở tỉnh lỵ sớm nhất trong cuộc Tổng khởi nghĩa tháng Tám năm 1945 (ngày 18/8/1945) là:",
            "options": [
                "Hà Nội, Huế, Sài Gòn, Đà Nẵng.",
                "Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam.",
                "Thái Nguyên, Tuyên Quang, Cao Bằng, Lạng Sơn.",
                "Nam Định, Ninh Bình, Thanh Hóa, Nghệ An."
            ],
            "answer": 1,
            "explanation": "Ngày 18/8/1945, nhân dân bốn tỉnh Bắc Giang, Hải Dương, Hà Tĩnh và Quảng Nam đã giành được chính quyền sớm nhất cả nước, cổ vũ mạnh mẽ cho thắng lợi ở ba trung tâm lớn Hà Nội (19/8), Huế (23/8) và Sài Gòn (25/8).",
            "tip": "Mẹo nhớ 4 tỉnh sớm nhất 18/8: Bắc – Hải – Hà – Quảng (Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam)."
        },
    ]

    for q in extra_mc:
        mc_list.append({
            "id": f"ck1-mc-{mc_counter:03d}",
            "cat": q["cat"],
            "level": q["level"],
            "trap": q["trap"],
            "question": q["question"],
            "options": q["options"],
            "answer": q["answer"],
            "explanation": q["explanation"],
            "tip": q["tip"],
        })
        mc_counter += 1

    # 2 Original High-Value KH 7209 TF items (1 Chủ đề 1, 1 Chủ đề 2)
    extra_tf = [
        {
            "cat": "bai3",
            "title": "Tổng hợp CĐ1 • Liên hợp quốc, Ianta & Xu thế đa cực",
            "passage": "“Sự kết thúc của Chiến tranh lạnh và sự tan rã của Liên Xô (1991) đã khép lại Trật tự thế giới hai cực Ianta tồn tại hơn bốn thập kỷ. Từ đầu những năm 90 của thế kỷ XX, một trật tự thế giới mới dần hình thành theo xu thế đa cực, với sự nổi lên của nhiều trung tâm quyền lực lớn về kinh tế, chính trị và quân sự; đồng thời, vai trò của Liên hợp quốc trong gìn giữ hòa bình, thúc đẩy hợp tác phát triển và giải quyết các thách thức toàn cầu tiếp tục được đề cao.”",
            "source": "Tổng hợp kiến thức Chủ đề 1 — SGK Lịch sử 12, Kết nối tri thức",
            "statements": [
                {
                    "key": "a",
                    "text": "Trật tự thế giới hai cực Ianta sụp đổ hoàn toàn vào năm 1991 khi Liên Xô tan rã.",
                    "answer": True,
                    "explanation": "ĐÚNG. Sự sụp đổ của chủ nghĩa xã hội ở Đông Âu (1989) và sự tan rã của Liên Xô (1991) chính thức đặt dấu chấm hết cho Trật tự thế giới hai cực Ianta."
                },
                {
                    "key": "b",
                    "text": "Sau Chiến tranh lạnh, trật tự thế giới đơn cực do Mỹ đứng đầu đã được thiết lập vững chắc và tồn tại ổn định cho đến nay.",
                    "answer": False,
                    "explanation": "SAI (BẪY!). Mỹ nỗ lực thiết lập trật tự đơn cực nhưng thất bại trước sự vươn lên mạnh mẽ của nhiều trung tâm quyền lực khác như Trung Quốc, EU, Nhật Bản, Nga, Ấn Độ..."
                },
                {
                    "key": "c",
                    "text": "Trong xu thế đa cực, sức mạnh tổng hợp của mỗi quốc gia không chỉ đo bằng quân sự mà còn đặt trọng tâm vào kinh tế, khoa học – công nghệ và ngoại giao.",
                    "answer": True,
                    "explanation": "ĐÚNG. Sau Chiến tranh lạnh, các quốc gia đều điều chỉnh chiến lược, lấy phát triển kinh tế và khoa học – công nghệ làm trọng điểm để nâng cao sức mạnh tổng hợp quốc gia."
                },
                {
                    "key": "d",
                    "text": "Sự ra đời và tồn tại của Liên hợp quốc gắn liền với Trật tự hai cực Ianta nên khi Liên Xô tan rã, Liên hợp quốc cũng giải thể theo.",
                    "answer": False,
                    "explanation": "SAI (BẪY!). Liên hợp quốc không giải thể mà tiếp tục tồn tại, mở rộng vai trò giữ gìn hòa bình, thúc đẩy phát triển bền vững và ứng phó các thách thức an ninh phi truyền thống."
                },
            ],
        },
        {
            "cat": "bai5",
            "title": "Tổng hợp CĐ2 • Hành trình ASEAN & 3 trụ cột Cộng đồng ASEAN",
            "passage": "“Ngày 22/11/2015, các nhà lãnh đạo ASEAN ký Tuyên bố Cua-la Lăm-pơ, chính thức thành lập Cộng đồng ASEAN (có hiệu lực từ ngày 31/12/2015) dựa trên ba trụ cột: Cộng đồng Chính trị – An ninh (APSC), Cộng đồng Kinh tế (AEC) và Cộng đồng Văn hóa – Xã hội (ASCC). Đây là dấu mốc lịch sử của quá trình liên kết khu vực sau gần nửa thế kỷ phát triển từ Tuyên bố Băng Cốc (1967), nhưng Cộng đồng ASEAN vẫn đối mặt với không ít thách thức như chênh lệch trình độ phát triển, vấn đề an ninh phi truyền thống và tác động từ cạnh tranh giữa các nước lớn.”",
            "source": "Tổng hợp kiến thức Chủ đề 2 — SGK Lịch sử 12, Kết nối tri thức",
            "statements": [
                {
                    "key": "a",
                    "text": "Cộng đồng ASEAN chính thức được thành lập vào cuối năm 2015 trên cơ sở ba trụ cột APSC, AEC và ASCC.",
                    "answer": True,
                    "explanation": "ĐÚNG. Tuyên bố Cua-la Lăm-pơ (22/11/2015) tuyên bố thành lập Cộng đồng ASEAN có hiệu lực từ 31/12/2015 với ba trụ cột chính."
                },
                {
                    "key": "b",
                    "text": "Cộng đồng ASEAN là một nhà nước siêu quốc gia thống nhất, trong đó các nước thành viên từ bỏ hoàn toàn chủ quyền đối ngoại riêng.",
                    "answer": False,
                    "explanation": "SAI (BẪY!). Cộng đồng ASEAN là một hình thức liên kết khu vực chặt chẽ hơn giữa các quốc gia độc lập, có chủ quyền — không phải nhà nước liên bang hay siêu quốc gia."
                },
                {
                    "key": "c",
                    "text": "Tác động từ cạnh tranh chiến lược giữa các nước lớn và khoảng cách phát triển giữa các thành viên là những thách thức thực tế của Cộng đồng ASEAN.",
                    "answer": True,
                    "explanation": "ĐÚNG. Đây là hai nhóm thách thức lớn (cả bên ngoài lẫn nội khối) mà Cộng đồng ASEAN phải nỗ lực thích ứng để giữ vững vai trò trung tâm ở khu vực."
                },
                {
                    "key": "d",
                    "text": "Việt Nam gia nhập ASEAN năm 1995 là thành viên thứ 6 và trở thành nước sáng lập của Tuyên bố Băng Cốc năm 1967.",
                    "answer": False,
                    "explanation": "SAI (BẪY!). 5 nước sáng lập năm 1967 là Thái Lan, Ma-lai-xi-a, In-đô-nê-xi-a, Phi-líp-pin, Xin-ga-po. Bru-nây là thành viên thứ 6 (1984), còn Việt Nam là thành viên thứ 7 (28/7/1995)."
                },
            ],
        },
    ]

    for t in extra_tf:
        tf_list.append({
            "id": f"ck1-tf-{tf_counter:03d}",
            "cat": t["cat"],
            "title": t["title"],
            "passage": t["passage"],
            "source": t["source"],
            "statements": t["statements"],
        })
        tf_counter += 1

    # Helper pools for curated 5 exams (KH 7209 exact: 8 CĐ1 + 7 CĐ2 + 5 CĐ3 = 20 MC; 1 CĐ1 + 1 CĐ2 = 2 TF)
    def ids_of(cat_ids, kind="mc"):
        pool = mc_list if kind == "mc" else tf_list
        return [x["id"] for x in pool if x["cat"] in cat_ids]

    b1 = ids_of(["bai1"])
    b2 = ids_of(["bai2"])
    b3 = ids_of(["bai3"])
    b4 = ids_of(["bai4"])
    b5 = ids_of(["bai5"])
    b6 = ids_of(["bai6"])

    # Standard school-level pools (prioritize NB + TH per KH 7209; fall back to full pool if < 5)
    def std_ids_of(cat_ids):
        full = [x["id"] for x in mc_list if x["cat"] in cat_ids]
        std = [x["id"] for x in mc_list if x["cat"] in cat_ids and x.get("level") in ("NB", "TH")]
        return std if len(std) >= 5 else full

    std_b1 = std_ids_of(["bai1"])
    std_b2 = std_ids_of(["bai2"])
    std_b3 = std_ids_of(["bai3"])
    std_b4 = std_ids_of(["bai4"])
    std_b5 = std_ids_of(["bai5"])
    std_b6 = std_ids_of(["bai6"])

    # Keep reference to the 2 clean KH 7209 composite TF passages
    new_tf_ids = [x["id"] for x in tf_list[-2:]]

    tf_cd1 = ids_of(["bai1", "bai2", "bai3"], "tf")
    tf_cd2 = ids_of(["bai4", "bai5"], "tf")

    def pick_slice(pool, start, count):
        res = []
        n = len(pool)
        for i in range(count):
            res.append(pool[(start + i) % n])
        return res

    # Build 10 standard school-level KH 7209 exams (NB + TH focus, no tricky advanced exams)
    exam_defs = [
        (
            "ck1-de-01", "ĐỀ SỐ 01",
            "Đề 01 • Chuẩn Ma Trận Sở Đồng Nai (Cơ Bản)",
            "Đúng 100% khung KH 7209: 20 TN (5đ) + 2 Đ/S (2đ) + 2 Tự luận Bài 6 (3đ)",
            "Chuẩn KH 7209",
            pick_slice(b1, 0, 3) + pick_slice(b2, 0, 3) + pick_slice(b3, 0, 2)
            + pick_slice(b4, 0, 4) + pick_slice(b5, 0, 3)
            + pick_slice(b6, 0, 5),
            [tf_cd1[0], tf_cd2[0]],
            ["es-1", "es-3"],
        ),
        (
            "ck1-de-02", "ĐỀ SỐ 02",
            "Đề 02 • Bám Sát Đề Cương 12A5 (Sự Kiện & Văn Kiện)",
            "Phủ trọn các mốc, văn kiện trọng tâm LHQ, Ianta, ASEAN & Cách mạng tháng Tám",
            "Đề cương 12A5",
            pick_slice(b1, 3, 3) + pick_slice(b2, 3, 2) + pick_slice(b3, 2, 3)
            + pick_slice(b4, 4, 4) + pick_slice(b5, 3, 3)
            + pick_slice(b6, 5, 5),
            [tf_cd1[8 % len(tf_cd1)], tf_cd2[9 % len(tf_cd2)]],
            ["es-2", "es-4"],
        ),
        (
            "ck1-de-03", "ĐỀ SỐ 03",
            "Đề 03 • Chuẩn Trường (LHQ – Ianta – ASEAN Trọng Tâm)",
            "Ưu tiên câu Nhận biết – Thông hiểu bám sát ma trận Sở Đồng Nai, dễ ôn chắc điểm",
            "Chuẩn trường",
            pick_slice(std_b1, 0, 3) + pick_slice(std_b2, 0, 3) + pick_slice(std_b3, 0, 2)
            + pick_slice(std_b4, 0, 4) + pick_slice(std_b5, 0, 3)
            + pick_slice(std_b6, 0, 5),
            [new_tf_ids[0], new_tf_ids[1]],
            ["es-1", "es-4"],
        ),
        (
            "ck1-de-04", "ĐỀ SỐ 04",
            "Đề 04 • Tổng Ôn Tư Liệu Gốc SGK KNTT",
            "Xoay quanh các câu Nhận biết – Thông hiểu từ nội dung chính thống SGK Lịch sử 12",
            "Tư liệu SGK",
            pick_slice(b1, 9, 3) + pick_slice(b2, 9, 3) + pick_slice(b3, 6, 2)
            + pick_slice(b4, 10, 3) + pick_slice(b5, 8, 4)
            + pick_slice(b6, 15, 5),
            [tf_cd1[16 % len(tf_cd1)], tf_cd2[4 % len(tf_cd2)]],
            ["es-2", "es-3"],
        ),
        (
            "ck1-de-05", "ĐỀ SỐ 05",
            "Đề 05 • Chuẩn Trường (Mốc Sự Kiện & Nguyên Tắc)",
            "Tập trung câu hỏi cơ bản toàn bộ Bài 1–6 đúng khung 45 phút trên lớp",
            "Đề trường",
            pick_slice(std_b1, 3, 2) + pick_slice(std_b2, 3, 3) + pick_slice(std_b3, 2, 3)
            + pick_slice(std_b4, 4, 4) + pick_slice(std_b5, 3, 3)
            + pick_slice(std_b6, 5, 5),
            [tf_cd1[20 % len(tf_cd1)], tf_cd2[14 % len(tf_cd2)]],
            ["es-1", "es-3"],
        ),
        (
            "ck1-de-06", "ĐỀ SỐ 06",
            "Đề 06 • Chuẩn Trường (Trọng Tâm Bài 1–6)",
            "Luyện đề vừa sức chuẩn Nhận biết – Thông hiểu, quét đều cả 3 chủ đề theo KH 7209",
            "Chuẩn trường",
            pick_slice(std_b1, 5, 3) + pick_slice(std_b2, 6, 2) + pick_slice(std_b3, 5, 3)
            + pick_slice(std_b4, 8, 3) + pick_slice(std_b5, 6, 4)
            + pick_slice(std_b6, 10, 5),
            [tf_cd1[3 % len(tf_cd1)], tf_cd2[2 % len(tf_cd2)]],
            ["es-2", "es-4"],
        ),
        (
            "ck1-de-07", "ĐỀ SỐ 07",
            "Đề 07 • Chuẩn Trường (Nhận Biết – Thông Hiểu)",
            "Bộ câu hỏi thẳng, rõ ý bám sát Đề cương 12A5 giúp chắc tay 7 điểm trắc nghiệm",
            "Đề trường",
            pick_slice(std_b1, 8, 3) + pick_slice(std_b2, 8, 3) + pick_slice(std_b3, 8, 2)
            + pick_slice(std_b4, 11, 4) + pick_slice(std_b5, 10, 3)
            + pick_slice(std_b6, 15, 5),
            [tf_cd1[6 % len(tf_cd1)], tf_cd2[6 % len(tf_cd2)]],
            ["es-1", "es-4"],
        ),
        (
            "ck1-de-08", "ĐỀ SỐ 08",
            "Đề 08 • Chuẩn Trường (LHQ – Đa Cực – ASEAN)",
            "Tăng cường phản xạ đọc nhanh câu hỏi ngắn, nhận diện đúng mốc năm & văn kiện",
            "Chuẩn trường",
            pick_slice(std_b1, 11, 2) + pick_slice(std_b2, 11, 3) + pick_slice(std_b3, 10, 3)
            + pick_slice(std_b4, 15, 4) + pick_slice(std_b5, 13, 3)
            + pick_slice(std_b6, 20, 5),
            [tf_cd1[11 % len(tf_cd1)], tf_cd2[11 % len(tf_cd2)]],
            ["es-2", "es-3"],
        ),
        (
            "ck1-de-09", "ĐỀ SỐ 09",
            "Đề 09 • Chuẩn Trường (Ôn Nhanh Trước Giờ G)",
            "Đề gọn nhẹ, bao phủ các ý cốt lõi nhất hay xuất hiện trong đề kiểm tra học kì",
            "Đề trường",
            pick_slice(std_b1, 13, 3) + pick_slice(std_b2, 14, 3) + pick_slice(std_b3, 13, 2)
            + pick_slice(std_b4, 19, 3) + pick_slice(std_b5, 16, 4)
            + pick_slice(std_b6, 25, 5),
            [tf_cd1[14 % len(tf_cd1)], tf_cd2[16 % len(tf_cd2)]],
            ["es-1", "es-3"],
        ),
        (
            "ck1-de-10", "ĐỀ SỐ 10",
            "Đề 10 • Chuẩn Trường (Tổng Hợp KH 7209)",
            "Đề chốt bộ chuẩn ma trận Sở GD&ĐT Đồng Nai để tự tin bước vào phòng thi",
            "Chuẩn KH 7209",
            pick_slice(std_b1, 16, 3) + pick_slice(std_b2, 17, 2) + pick_slice(std_b3, 15, 3)
            + pick_slice(std_b4, 22, 4) + pick_slice(std_b5, 19, 3)
            + pick_slice(std_b6, 30, 5),
            [tf_cd1[18 % len(tf_cd1)], tf_cd2[19 % len(tf_cd2)]],
            ["es-2", "es-4"],
        ),
    ]

    exams = []
    for eid, code, name, subtitle, badge, mc_ids, tf_ids, es_ids in exam_defs:
        assert len(mc_ids) == len(set(mc_ids)) == 20, f"Duplicate or wrong count in {eid}: {len(mc_ids)}"
        exams.append({
            "id": eid,
            "code": code,
            "name": name,
            "subtitle": subtitle,
            "badge": badge,
            "duration_min": 45,
            "mc_ids": mc_ids,
            "tf_ids": tf_ids,
            "essay_ids": es_ids,
        })

    # Exact 4 Tự luận questions from Đề cương 12A5 (verbatim from uploaded photos)
    essays = [
        {
            "id": "es-1",
            "num": 1,
            "level": "Thông hiểu",
            "points": 2.0,
            "question": "Nêu nguyên nhân thắng lợi của Cách mạng tháng Tám năm 1945.",
            "outline": [
                "Nguyên nhân khách quan: Chiến thắng của phe Đồng minh trong Chiến tranh thế giới thứ hai (tạo điều kiện khách quan thuận lợi — Nhật đầu hàng không điều kiện 15/8/1945).",
                "Nguyên nhân chủ quan — Truyền thống yêu nước, đấu tranh chống ngoại xâm của nhân dân Việt Nam.",
                "Nguyên nhân chủ quan — Sự lãnh đạo đúng đắn của Đảng Cộng sản Đông Dương, đứng đầu là Chủ tịch Hồ Chí Minh.",
                "Nguyên nhân chủ quan — Quá trình chuẩn bị chu đáo cho Cách mạng tháng Tám trong suốt 15 năm (1930–1945).",
                "Nguyên nhân chủ quan — Sự đồng lòng của toàn dân; sự chỉ đạo linh hoạt, nhạy bén của các cấp bộ Đảng và Việt Minh để chớp thời cơ giành chính quyền."
            ],
            "tips": "Trình bày tách rõ 2 mục: Khách quan (1 ý) và Chủ quan (4 ý). Tuyệt đối không lẫn nguyên nhân khách quan thành nguyên nhân quyết định!"
        },
        {
            "id": "es-2",
            "num": 2,
            "level": "Thông hiểu",
            "points": 2.0,
            "question": "Phân tích ý nghĩa lịch sử của Cách mạng tháng Tám năm 1945 đối với dân tộc Việt Nam.",
            "outline": [
                "Phá tan ách thống trị của thực dân Pháp (hơn 80 năm) và phát xít Nhật (gần 5 năm); chấm dứt chế độ quân chủ chuyên chế kéo dài hơn một nghìn năm ở Việt Nam.",
                "Thành lập nước Việt Nam Dân chủ Cộng hòa — nhà nước dân chủ nhân dân đầu tiên ở khu vực Đông Nam Á.",
                "Đưa Đảng Cộng sản Đông Dương từ một đảng hoạt động bí mật trở thành đảng cầm quyền; chuyển nhân dân ta từ địa vị nô lệ thành người làm chủ đất nước.",
                "Đánh dấu bước tiến nhảy vọt trong lịch sử dân tộc, mở ra kỉ nguyên độc lập, tự do và phát triển dưới chế độ dân chủ cộng hòa; chuẩn bị điều kiện cho những thắng lợi tiếp theo của cách mạng Việt Nam."
            ],
            "tips": "Đủ 4 trụ cột ăn trọn 2,0đ: (1) Lật đổ Pháp–Nhật–PK; (2) Khai sinh VNDCCH; (3) Đảng cầm quyền + nhân dân làm chủ; (4) Mở ra kỉ nguyên độc lập, tự do."
        },
        {
            "id": "es-3",
            "num": 3,
            "level": "Vận dụng",
            "points": 1.0,
            "question": "Giải thích ý kiến sau: “Cách mạng tháng Tám không những là cuộc cách mạng có tính dân tộc, nhân dân rộng lớn và phổ biến mà còn là cuộc cách mạng triệt để, mang đậm tính nhân văn”?",
            "outline": [
                "Tính dân tộc: Thành công trong việc đánh đổ ách thống trị của thực dân, phong kiến, giành lại độc lập cho toàn dân tộc.",
                "Tính nhân dân rộng lớn: Có sự tham gia đông đảo của mọi tầng lớp nhân dân, không phân biệt giai cấp, địa vị, tôn giáo.",
                "Tính triệt để: Lật đổ hoàn toàn hệ thống cai trị áp bức (thực dân – phát xít – quân chủ chuyên chế), mở đường cho sự ra đời của nhà nước Việt Nam Dân chủ Cộng hòa.",
                "Tính nhân văn sâu sắc: Không chỉ giải phóng dân tộc mà còn hướng đến mục tiêu xây dựng một xã hội công bằng, dân chủ, nơi quyền con người và quyền công dân được tôn trọng, phát huy."
            ],
            "tips": "Chẻ đề làm đúng 4 gạch đầu dòng tương ứng 4 từ khóa: Dân tộc • Nhân dân rộng lớn • Triệt để • Nhân văn — mỗi ý 0,25đ = tròn 1,0đ!"
        },
        {
            "id": "es-4",
            "num": 4,
            "level": "Vận dụng",
            "points": 1.0,
            "question": "Từ thắng lợi của Cách mạng tháng Tám năm 1945, theo em, cần vận dụng bài học xây dựng và phát huy sức mạnh của khối đại đoàn kết dân tộc như thế nào trong sự nghiệp xây dựng và bảo vệ Tổ quốc hiện nay?",
            "outline": [
                "Củng cố và tăng cường khối đại đoàn kết toàn dân tộc dưới sự lãnh đạo của Đảng và vai trò nòng cốt của Mặt trận Tổ quốc Việt Nam.",
                "Tập hợp, gắn kết rộng rãi mọi tầng lớp nhân dân, đồng bào các dân tộc, tôn giáo và người Việt Nam ở nước ngoài cùng hướng tới mục tiêu dân giàu, nước mạnh, dân chủ, công bằng, văn minh.",
                "Phát huy tinh thần đồng thuận, trách nhiệm công dân của mỗi cá nhân (đặc biệt là thế hệ trẻ) trong học tập, lao động sáng tạo, giữ gìn bản sắc văn hóa dân tộc và bảo vệ vững chắc chủ quyền Tổ quốc."
            ],
            "tips": "Nên liên hệ ngắn gọn 1 câu trách nhiệm của bản thân học sinh/thế hệ trẻ (học tập, ứng xử văn minh trên không gian mạng, cảnh giác thông tin xấu độc) để dễ đạt điểm tối đa."
        },
    ]

    # 6 Structured Theory Sections + Matrix overview
    theory = [
        {
            "id": "ck1-matrix",
            "num": "0",
            "title": "Khung Ma Trận Sở GD&ĐT Đồng Nai (KH 7209 — 45 phút)",
            "subtitle": "Cơ cấu 10,0 điểm: 70% Trắc nghiệm (5đ TN + 2đ Đ/S) + 30% Tự luận (Bài 6)",
            "blocks": [
                {
                    "heading": "Phân bổ chính xác từng phần trong đề thi Cuối HK1",
                    "points": [
                        "Phần I — TN 4 lựa chọn (20 câu × 0,25đ = 5,0đ): Chủ đề 1 (Bài 1–3): 8 câu • Chủ đề 2 (Bài 4–5): 7 câu • Chủ đề 3 (Bài 6): 5 câu.",
                        "Phần II — TN Đúng/Sai (2 câu × 1,0đ = 2,0đ): Câu 1 thuộc Chủ đề 1 (Bài 1–3), Câu 2 thuộc Chủ đề 2 (Bài 4–5). Thang điểm chuẩn Bộ GD&ĐT: 1 ý = 0,1đ • 2 ý = 0,25đ • 3 ý = 0,5đ • 4 ý = 1,0đ.",
                        "Phần III — Tự luận (2 câu = 3,0đ): 1 câu Thông hiểu (2,0đ) + 1 câu Vận dụng (1,0đ) đều nằm ở Bài 6 (Cách mạng tháng Tám 1945 — xem 4 câu chuẩn Đề cương 12A5 ngay bên dưới!)."
                    ]
                }
            ]
        },
        {
            "id": "ck1-sec-1",
            "num": "1",
            "title": "Bài 1 • Liên hợp quốc (LHQ)",
            "subtitle": "Bối cảnh, quá trình thành lập, mục tiêu, nguyên tắc & 3 vai trò lớn",
            "blocks": [
                {
                    "heading": "Quá trình hình thành & cơ sở pháp lý",
                    "points": [
                        "Tiền thân là Hội Quốc liên (1920). Trong CTTG2, Tuyên bố Liên hợp quốc (1/1/1942) và các hội nghị Tê-hê-ran (1943), Ianta (2/1945) thống nhất thành lập LHQ.",
                        "Từ 25/4 – 26/6/1945: Hội nghị Xan Phran-xi-xcô thông qua Hiến chương LHQ; ngày 24/10/1945 Hiến chương chính thức có hiệu lực (Ngày LHQ). Trụ sở: Niu Oóc (Mỹ)."
                    ]
                },
                {
                    "heading": "Nguyên tắc cốt lõi & 3 vai trò lớn",
                    "points": [
                        "Nguyên tắc: bình đẳng chủ quyền, tôn trọng toàn vẹn lãnh thổ, giải quyết tranh chấp bằng biện pháp hòa bình, không can thiệp công việc nội bộ, đồng thuận 5 nước Ủy viên thường trực HĐBA.",
                        "Vai trò: (1) Duy trì hòa bình, an ninh quốc tế (trọng tâm hàng đầu); (2) Thúc đẩy phát triển kinh tế, tài chính, thương mại; (3) Đảm bảo quyền con người, phát triển văn hóa – xã hội."
                    ]
                }
            ]
        },
        {
            "id": "ck1-sec-2",
            "num": "2",
            "title": "Bài 2 • Trật tự thế giới trong Chiến tranh lạnh (Ianta)",
            "subtitle": "Hội nghị Ianta (2/1945), hai giai đoạn tồn tại & tác động sụp đổ",
            "blocks": [
                {
                    "heading": "Hội nghị Ianta (4–11/2/1945) & đặc trưng hai cực",
                    "points": [
                        "3 cường quốc: Liên Xô (Xta-lin), Mỹ (Ru-dơ-ven), Anh (Sớc-sin). Quyết định nhanh chóng kết thúc CTTG2, thành lập LHQ và phân chia phạm vi ảnh hưởng ở châu Âu & châu Á.",
                        "Đông Nam Á thuộc phạm vi ảnh hưởng truyền thống của các nước phương Tây — bẫy rất hay ra ở câu Đúng/Sai!"
                    ]
                },
                {
                    "heading": "Sụp đổ của Trật tự hai cực Ianta (1989–1991)",
                    "points": [
                        "Chấm dứt Chiến tranh lạnh (Man-ta 12/1989); Đông Âu sụp đổ (1989) và Liên Xô tan rã (1991) đặt dấu chấm hết cho hai cực.",
                        "Tác động: kết thúc đối đầu Đông – Tây kéo dài, mở ra cơ hội giải quyết hòa bình nhiều tranh chấp và thúc đẩy xu thế đa cực."
                    ]
                }
            ]
        },
        {
            "id": "ck1-sec-3",
            "num": "3",
            "title": "Bài 3 • Trật tự thế giới sau Chiến tranh lạnh",
            "subtitle": "Xu thế phát triển chính, khái niệm đa cực & vận dụng thời sự",
            "blocks": [
                {
                    "heading": "Các xu thế chính & khái niệm đa cực",
                    "points": [
                        "4 xu thế lớn: (1) Xu thế đa cực; (2) Lấy phát triển kinh tế làm trung tâm; (3) Đối thoại, hợp tác, tránh xung đột trực tiếp; (4) Toàn cầu hóa.",
                        "Đa cực là trạng thái địa chính trị toàn cầu không còn 1–2 cường quốc chi phối tuyệt đối mà có nhiều cực/trung tâm quyền lực lớn (Mỹ, Trung Quốc, EU, Nga, Nhật Bản, Ấn Độ...)."
                    ]
                }
            ]
        },
        {
            "id": "ck1-sec-4",
            "num": "4",
            "title": "Bài 4 • Sự ra đời & phát triển của ASEAN",
            "subtitle": "Từ Tuyên bố Băng Cốc (1967) đến ASEAN 10 (1999)",
            "blocks": [
                {
                    "heading": "Mốc mở rộng từ ASEAN 5 → ASEAN 10",
                    "points": [
                        "8/8/1967: 5 nước sáng lập ký Tuyên bố Băng Cốc (In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan).",
                        "Mở rộng: Bru-nây (1984 – thứ 6) → Việt Nam (28/7/1995 – thứ 7) → Lào & Mi-an-ma (1997 – thứ 8, 9) → Cam-pu-chia (1999 – thứ 10)."
                    ]
                },
                {
                    "heading": "Các văn kiện & giai đoạn bước ngoặt",
                    "points": [
                        "1967–1976: xây dựng nền móng & ổn định. 1976: Hiệp ước Ba-li (TAC) khởi sắc hợp tác. 1999–2015: hoàn thiện cơ cấu, ký Hiến chương ASEAN (2007, hiệu lực 2008). 2015–nay: vận hành Cộng đồng ASEAN."
                    ]
                }
            ]
        },
        {
            "id": "ck1-sec-5",
            "num": "5",
            "title": "Bài 5 • Cộng đồng ASEAN: từ ý tưởng đến hiện thực",
            "subtitle": "3 trụ cột APSC – AEC – ASCC, thách thức & triển vọng",
            "blocks": [
                {
                    "heading": "Ý tưởng, thành lập & 3 trụ cột",
                    "points": [
                        "Tuyên bố Ba-li II (2003) đề ra ý tưởng Cộng đồng ASEAN; Tuyên bố Cua-la Lăm-pơ (22/11/2015) thành lập Cộng đồng ASEAN (hiệu lực 31/12/2015).",
                        "3 trụ cột: (1) APSC – Chính trị – An ninh (hòa bình, ổn định); (2) AEC – Kinh tế (thị trường chung, lưu chuyển tự do); (3) ASCC – Văn hóa – Xã hội (hướng tới người dân, phát triển bền vững)."
                    ]
                },
                {
                    "heading": "Thách thức & triển vọng",
                    "points": [
                        "Thách thức: chênh lệch trình độ phát triển, đa dạng chính trị – văn hóa, an ninh phi truyền thống, cạnh tranh chiến lược nước lớn (Mỹ – Trung), vấn đề Biển Đông.",
                        "Triển vọng: khu vực tăng trưởng năng động, giữ vững vai trò trung tâm trong cấu trúc khu vực châu Á – Thái Bình Dương."
                    ]
                }
            ]
        },
        {
            "id": "ck1-sec-6",
            "num": "6",
            "title": "Bài 6 • Cách mạng tháng Tám năm 1945",
            "subtitle": "Bối cảnh, diễn biến chính, nguyên nhân, ý nghĩa & bài học",
            "blocks": [
                {
                    "heading": "Thời cơ & 15 ngày Tổng khởi nghĩa",
                    "points": [
                        "Thời cơ ngàn năm có một: từ khi Nhật đầu hàng Đồng minh (15/8/1945) đến TRƯỚC KHI quân Đồng minh kéo vào Đông Dương (đầu 9/1945).",
                        "Diễn biến: Quân lệnh số 1 (13/8) → Đại hội Quốc dân Tân Trào (16–17/8) → 4 tỉnh sớm nhất (18/8: Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam) → Hà Nội (19/8) → Huế (23/8) → Sài Gòn (25/8) → Tuyên ngôn Độc lập (2/9/1945)."
                    ]
                }
            ]
        }
    ]

    # 14 Key Timeline Milestones (Bài 1–6)
    timeline = [
        {"date": "1/1/1942", "short": "Tuyên bố Liên hợp quốc", "tag": "Bài 1", "detail": "26 nước Đồng minh ký Tuyên bố Liên hợp quốc tại Oa-sinh-tơn, cam kết chống phát xít và đặt nền móng đầu tiên cho tổ chức LHQ.", "trap": "Đừng nhầm với ngày thành lập chính thức LHQ (24/10/1945)!"},
        {"date": "4–11/2/1945", "short": "Hội nghị Ianta (Liên Xô)", "tag": "Bài 2", "detail": "Nguyên thủ 3 nước Liên Xô, Mỹ, Anh họp tại Ianta, thông qua những quyết định chiến lược hình thành khuôn khổ Trật tự hai cực Ianta.", "trap": "Đông Nam Á được xếp vào phạm vi ảnh hưởng truyền thống của phương Tây!"},
        {"date": "25/4–26/6/1945", "short": "Hội nghị Xan Phran-xi-xcô", "tag": "Bài 1", "detail": "50 nước thông qua Hiến chương Liên hợp quốc — văn kiện pháp lý quan trọng nhất xác định mục tiêu và nguyên tắc hoạt động của LHQ.", "trap": "Hiến chương được THÔNG QUA tháng 6/1945, nhưng CÓ HIỆU LỰC ngày 24/10/1945."},
        {"date": "13/8/1945", "short": "Quân lệnh số 1 phát lệnh TKN", "tag": "Bài 6", "detail": "Ủy ban Khởi nghĩa toàn quốc được thành lập và ban bố Quân lệnh số 1 (23 giờ ngày 13/8/1945), chính thức phát lệnh Tổng khởi nghĩa.", "trap": "Phát lệnh 13/8 — sớm hơn 2 ngày trước khi Nhật chính thức tuyên bố đầu hàng (15/8)!"},
        {"date": "15/8/1945", "short": "Nhật Bản đầu hàng Đồng minh", "tag": "Bài 6", "detail": "Nhật hoàng tuyên bố đầu hàng Đồng minh không điều kiện → CTTG2 kết thúc, mở ra thời cơ ngàn năm có một cho nhân dân Việt Nam.", "trap": "Kẻ thù trực tiếp tháng 8/1945 là Nhật và tay sai thân Nhật (Pháp đã bị Nhật lật từ 9/3/1945)."},
        {"date": "18/8/1945", "short": "4 tỉnh đầu tiên giành chính quyền", "tag": "Bài 6", "detail": "Bắc Giang, Hải Dương, Hà Tĩnh và Quảng Nam giành chính quyền ở tỉnh lỵ sớm nhất cả nước.", "trap": "Không phải Hà Nội hay Thái Nguyên! Nhớ mẹo: Bắc – Hải – Hà – Quảng."},
        {"date": "19–25/8/1945", "short": "Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8)", "tag": "Bài 6", "detail": "Thắng lợi tại 3 đô thị lớn nhất quyết định thắng lợi của cuộc Tổng khởi nghĩa trong cả nước. Ngày 30/8 vua Bảo Đại thoái vị.", "trap": "Huế 23/8 → Bảo Đại thoái vị 30/8 (chấm dứt chế độ phong kiến)."},
        {"date": "2/9/1945", "short": "Tuyên ngôn Độc lập khai sinh VNDCCH", "tag": "Bài 6", "detail": "Tại Quảng trường Ba Đình (Hà Nội), Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập khai sinh nước Việt Nam Dân chủ Cộng hòa.", "trap": "Nhà nước dân chủ nhân dân đầu tiên ở khu vực Đông Nam Á."},
        {"date": "24/10/1945", "short": "Hiến chương LHQ có hiệu lực", "tag": "Bài 1", "detail": "Đánh dấu Liên hợp quốc chính thức đi vào hoạt động; được chọn là Ngày Liên hợp quốc hằng năm.", "trap": "Việt Nam chính thức gia nhập LHQ ngày 20/9/1977 (thành viên thứ 149)."},
        {"date": "8/8/1967", "short": "Thành lập ASEAN (Băng Cốc)", "tag": "Bài 4", "detail": "5 nước (Thái Lan, Ma-lai-xi-a, In-đô-nê-xi-a, Phi-líp-pin, Xin-ga-po) ký Tuyên bố Băng Cốc khai sinh ASEAN.", "trap": "Mục tiêu ban đầu là hợp tác kinh tế, văn hóa, xã hội — KHÔNG phải liên minh quân sự!"},
        {"date": "2/1976", "short": "Hiệp ước Ba-li (TAC)", "tag": "Bài 4", "detail": "Xác định các nguyên tắc cơ bản trong quan hệ giữa các nước ASEAN, đánh dấu bước khởi sắc đầu tiên của tổ chức.", "trap": "Đừng nhầm với Ba-li II (2003 — ý tưởng Cộng đồng ASEAN) hay Hiến chương (2007)!"},
        {"date": "12/1989 & 1991", "short": "Sụp đổ Trật tự hai cực Ianta", "tag": "Bài 2–3", "detail": "Mỹ – Liên Xô tuyên bố chấm dứt Chiến tranh lạnh (Man-ta 12/1989); Liên Xô tan rã (1991) kết thúc hẳn Trật tự hai cực, mở ra xu thế đa cực.", "trap": "Trật tự hai cực sụp đổ KHÔNG biến thế giới thành đơn cực Mỹ hoàn toàn."},
        {"date": "28/7/1995 & 1999", "short": "Việt Nam gia nhập & ASEAN 10", "tag": "Bài 4", "detail": "Việt Nam trở thành thành viên thứ 7 (1995); Cam-pu-chia gia nhập năm 1999 hoàn tất mục tiêu ASEAN 10.", "trap": "Thứ tự gia nhập: Bru-nây (6) → VN (7) → Lào, Mi-an-ma (8,9) → Cam-pu-chia (10)."},
        {"date": "22/11/2015", "short": "Thành lập Cộng đồng ASEAN", "tag": "Bài 5", "detail": "Ký Tuyên bố Cua-la Lăm-pơ thành lập Cộng đồng ASEAN (có hiệu lực 31/12/2015) với 3 trụ cột APSC, AEC, ASCC.", "trap": "Chính thức thành lập 2015 ≠ Hiến chương ASEAN (2007, hiệu lực 2008)."},
    ]

    # 14 Classic CK1 Traps across Bài 1–6
    traps = [
        {"num": 1, "title": "Ngày thông qua vs ngày có hiệu lực Hiến chương LHQ", "wrong": "Hiến chương LHQ có hiệu lực ngay tháng 6/1945.", "right": "Thông qua 26/6/1945 (Xan Phran-xi-xcô) • Có hiệu lực 24/10/1945.", "why": "Cần đủ số nước phê chuẩn mới có hiệu lực — 24/10 là Ngày LHQ."},
        {"num": 2, "title": "Tiền thân của Liên hợp quốc", "wrong": "Phe Trục phát xít hoặc Hội đồng Bảo an.", "right": "Hội Quốc liên (thành lập năm 1920).", "why": "Hội Quốc liên thất bại trong việc ngăn CTTG2 nên LHQ ra đời để khắc phục."},
        {"num": 3, "title": "Cơ quan chính giải quyết hòa bình, an ninh của LHQ", "wrong": "Đại hội đồng hoặc Tòa án Quốc tế.", "right": "Hội đồng Bảo an (15 nước, trong đó 5 nước Ủy viên thường trực có quyền phủ quyết).", "why": "HĐBA có quyền ra nghị quyết mang tính ràng buộc và thực thi gìn giữ hòa bình."},
        {"num": 4, "title": "Quyết định của Hội nghị Ianta về Đông Nam Á", "wrong": "Trao trả độc lập ngay lập tức cho các nước Đông Nam Á.", "right": "Thuộc phạm vi ảnh hưởng truyền thống của các nước phương Tây.", "why": "Tạo cớ cho Pháp, Anh, Hà Lan quay lại tái chiếm thuộc địa sau 1945."},
        {"num": 5, "title": "Tác động sụp đổ hai cực: đơn cực hay đa cực?", "wrong": "Mỹ thiết lập thành công trật tự đơn cực trên toàn thế giới.", "right": "Thế giới phát triển theo xu thế ĐA CỰC (nhiều trung tâm quyền lực).", "why": "Mỹ chỉ MUỐN đơn cực nhưng bị cản bởi Trung Quốc, EU, Nga, Nhật, Ấn Độ."},
        {"num": 6, "title": "Trọng tâm quan hệ quốc tế sau Chiến tranh lạnh", "wrong": "Chạy đua vũ trang và đối đầu quân sự.", "right": "Lấy phát triển kinh tế và khoa học – công nghệ làm trung tâm.", "why": "Các nước đều điều chỉnh chiến lược để nâng cao sức mạnh tổng hợp quốc gia."},
        {"num": 7, "title": "Bản chất ban đầu của ASEAN (1967)", "wrong": "Khối liên minh quân sự chống cộng sản.", "right": "Tổ chức hợp tác khu vực về kinh tế, văn hóa, xã hội, thúc đẩy hòa bình.", "why": "Tuyệt đối tránh các đáp án ghi ASEAN là 'liên minh quân sự'."},
        {"num": 8, "title": "Phân biệt Ba-li (1976), Ba-li II (2003) & Hiến chương (2007)", "wrong": "Ba văn kiện đều có cùng nội dung thành lập Cộng đồng ASEAN.", "right": "1976: nguyên tắc cơ bản & khởi sắc • 2003: ý tưởng CĐ ASEAN • 2007: cơ sở pháp lý.", "why": "Đề Sở Đồng Nai rất hay tráo năm của 3 văn kiện này!"},
        {"num": 9, "title": "Việt Nam là thành viên thứ mấy của ASEAN?", "wrong": "Thứ 6 hoặc nước sáng lập năm 1967.", "right": "Thành viên thứ 7 (ngày 28/7/1995).", "why": "5 nước sáng lập (1967) + Bru-nây (thứ 6, 1984) + Việt Nam (thứ 7, 1995)."},
        {"num": 10, "title": "Bản chất của Cộng đồng ASEAN (2015)", "wrong": "Nhà nước liên bang thống nhất có chung đồng tiền như EU.", "right": "Cộng đồng liên kết chặt chẽ trên 3 trụ cột (APSC, AEC, ASCC), giữ vững chủ quyền mỗi nước.", "why": "ASEAN theo nguyên tắc đồng thuận và không can thiệp công việc nội bộ."},
        {"num": 11, "title": "Kẻ thù trực tiếp bị đánh đổ tháng 8/1945", "wrong": "Giành chính quyền trực tiếp từ tay thực dân Pháp và phát xít Nhật.", "right": "Giành chính quyền trực tiếp từ tay PHÁT XÍT NHẬT và tay sai Trần Trọng Kim.", "why": "Pháp đã bị Nhật đảo chính lật đổ từ đêm 9/3/1945."},
        {"num": 12, "title": "Thời điểm kết thúc 'thời cơ ngàn năm có một'", "wrong": "Kéo dài đến hết năm 1945.", "right": "Chấm dứt TRƯỚC KHI quân Đồng minh kéo vào Đông Dương (đầu 9/1945).", "why": "Thời cơ cực ngắn: 15/8/1945 đến trước đầu tháng 9/1945."},
        {"num": 13, "title": "4 tỉnh giành chính quyền sớm nhất (18/8/1945)", "wrong": "Hà Nội, Huế, Sài Gòn, Thái Nguyên.", "right": "Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam.", "why": "3 đô thị lớn thắng lợi sau đó: Hà Nội (19/8), Huế (23/8), Sài Gòn (25/8)."},
        {"num": 14, "title": "Nguyên nhân QUYẾT ĐỊNH thắng lợi CMT8", "wrong": "Do Nhật đầu hàng Đồng minh (khách quan).", "right": "Sự lãnh đạo đúng đắn của Đảng đứng đầu là Chủ tịch Hồ Chí Minh (chủ quan).", "why": "Nhiều nước khác cũng có thời cơ Nhật đầu hàng nhưng chỉ VN, In-đô-nê-xi-a, Lào thành công!"},
    ]

    # 36 Flashcards (6 per lesson)
    flashcards = [
        # Bài 1
        {"id": "ck1-fc-01", "cat": "bai1", "front": "Tiền thân của Liên hợp quốc là tổ chức nào?", "back": "Hội Quốc liên (thành lập năm 1920 sau Chiến tranh thế giới thứ nhất)."},
        {"id": "ck1-fc-02", "cat": "bai1", "front": "Hiến chương LHQ được thông qua & có hiệu lực khi nào?", "back": "Thông qua: 26/6/1945 (Xan Phran-xi-xcô). Có hiệu lực: 24/10/1945 (Ngày LHQ)."},
        {"id": "ck1-fc-03", "cat": "bai1", "front": "5 nước Ủy viên thường trực Hội đồng Bảo an LHQ?", "back": "Liên Xô (nay là Nga), Mỹ, Anh, Pháp, Trung Quốc (có quyền phủ quyết)."},
        {"id": "ck1-fc-04", "cat": "bai1", "front": "Mục tiêu hàng đầu của Liên hợp quốc?", "back": "Duy trì hòa bình và an ninh quốc tế."},
        {"id": "ck1-fc-05", "cat": "bai1", "front": "Việt Nam chính thức gia nhập LHQ ngày nào?", "back": "Ngày 20/9/1977 (là thành viên thứ 149 của Liên hợp quốc)."},
        {"id": "ck1-fc-06", "cat": "bai1", "front": "3 vai trò lớn của LHQ trong SGK KNTT?", "back": "(1) Duy trì hòa bình, an ninh quốc tế; (2) Thúc đẩy phát triển kinh tế–tài chính–thương mại; (3) Bảo đảm quyền con người, văn hóa–xã hội."},
        # Bài 2
        {"id": "ck1-fc-07", "cat": "bai2", "front": "Hội nghị Ianta diễn ra khi nào, gồm 3 nước nào?", "back": "4–11/2/1945 tại Liên Xô, gồm nguyên thủ Liên Xô (Xta-lin), Mỹ (Ru-dơ-ven), Anh (Sớc-sin)."},
        {"id": "ck1-fc-08", "cat": "bai2", "front": "Quyết định của Hội nghị Ianta về khu vực Đông Nam Á?", "back": "Các vùng còn lại ở châu Á (gồm Đông Nam Á) vẫn thuộc phạm vi ảnh hưởng truyền thống của phương Tây."},
        {"id": "ck1-fc-09", "cat": "bai2", "front": "Đặc trưng lớn nhất của Trật tự hai cực Ianta?", "back": "Thế giới chia thành 2 cực – 2 phe đối lập do Liên Xô (XHCN) và Mỹ (TBCN) đứng đầu."},
        {"id": "ck1-fc-10", "cat": "bai2", "front": "Sự kiện nào chính thức tuyên bố chấm dứt Chiến tranh lạnh?", "back": "Cuộc gặp cấp cao Mỹ – Liên Xô tại đảo Man-ta (12/1989)."},
        {"id": "ck1-fc-11", "cat": "bai2", "front": "Trật tự hai cực Ianta sụp đổ hoàn toàn năm nào?", "back": "Năm 1991 (khi Liên Xô chính thức tan rã)."},
        {"id": "ck1-fc-12", "cat": "bai2", "front": "Hệ quả chính của chạy đua vũ trang với Mỹ và Liên Xô?", "back": "Tốn kém khổng lồ, làm suy giảm thế mạnh tương đối của cả hai siêu cường."},
        # Bài 3
        {"id": "ck1-fc-13", "cat": "bai3", "front": "4 xu thế phát triển chính sau Chiến tranh lạnh?", "back": "(1) Đa cực; (2) Lấy phát triển kinh tế làm trung tâm; (3) Đối thoại, hợp tác; (4) Toàn cầu hóa."},
        {"id": "ck1-fc-14", "cat": "bai3", "front": "Khái niệm 'đa cực' trong quan hệ quốc tế?", "back": "Trật tự có nhiều trung tâm quyền lực lớn cùng chi phối, không nước nào áp đặt tuyệt đối toàn cầu."},
        {"id": "ck1-fc-15", "cat": "bai3", "front": "Các trung tâm quyền lực nổi bật trong xu thế đa cực?", "back": "Mỹ, Trung Quốc, Liên minh châu Âu (EU), Nga, Nhật Bản, Ấn Độ..."},
        {"id": "ck1-fc-16", "cat": "bai3", "front": "Vì sao Mỹ thất bại trong tham vọng thiết lập thế giới đơn cực?", "back": "Vì sự vươn lên mạnh mẽ của nhiều cường quốc, trung tâm kinh tế–chính trị mới và tương quan lực lượng thay đổi."},
        {"id": "ck1-fc-17", "cat": "bai3", "front": "Trọng tâm trong sức mạnh tổng hợp quốc gia hiện nay?", "back": "Sức mạnh kinh tế, khoa học – công nghệ, nguồn nhân lực chất lượng cao (không chỉ quân sự)."},
        {"id": "ck1-fc-18", "cat": "bai3", "front": "Thời cơ của Việt Nam trong xu thế đa cực, hội nhập?", "back": "Đa phương hóa, đa dạng hóa quan hệ quốc tế; thu hút vốn, công nghệ và mở rộng thị trường xuất khẩu."},
        # Bài 4
        {"id": "ck1-fc-19", "cat": "bai4", "front": "ASEAN thành lập ngày nào, ở đâu, gồm mấy nước?", "back": "8/8/1967 tại Băng Cốc (Thái Lan), 5 nước sáng lập: In-đô-nê-xi-a, Ma-lai-xi-a, Phi-líp-pin, Xin-ga-po, Thái Lan."},
        {"id": "ck1-fc-20", "cat": "bai4", "front": "Văn kiện khai sinh tổ chức ASEAN?", "back": "Tuyên bố ASEAN (còn gọi là Tuyên bố Băng Cốc, 8/8/1967)."},
        {"id": "ck1-fc-21", "cat": "bai4", "front": "Ý nghĩa của Hiệp ước Ba-li (TAC, 2/1976)?", "back": "Xác định các nguyên tắc cơ bản quan hệ giữa các nước ASEAN, đánh dấu bước khởi sắc đầu tiên."},
        {"id": "ck1-fc-22", "cat": "bai4", "front": "Thứ tự gia nhập từ ASEAN 5 đến ASEAN 10?", "back": "Bru-nây (1984) → Việt Nam (1995) → Lào, Mi-an-ma (1997) → Cam-pu-chia (1999)."},
        {"id": "ck1-fc-23", "cat": "bai4", "front": "Hiến chương ASEAN được thông qua & có hiệu lực khi nào?", "back": "Thông qua: 11/2007 • Có hiệu lực: 12/2008 (nền tảng pháp lý và thể chế chung)."},
        {"id": "ck1-fc-24", "cat": "bai4", "front": "Nguyên tắc 'phương thức ASEAN' nổi bật nhất?", "back": "Tham vấn và đồng thuận, không can thiệp vào công việc nội bộ của nhau."},
        # Bài 5
        {"id": "ck1-fc-25", "cat": "bai5", "front": "Ý tưởng thành lập Cộng đồng ASEAN nêu trong văn kiện nào?", "back": "Tuyên bố Tầm nhìn ASEAN 2020 (1997) và cụ thể hóa tại Tuyên bố Ba-li II (2003)."},
        {"id": "ck1-fc-26", "cat": "bai5", "front": "Cộng đồng ASEAN chính thức thành lập ngày nào?", "back": "Ký Tuyên bố Cua-la Lăm-pơ 22/11/2015, có hiệu lực từ 31/12/2015."},
        {"id": "ck1-fc-27", "cat": "bai5", "front": "3 trụ cột của Cộng đồng ASEAN?", "back": "APSC (Chính trị – An ninh), AEC (Kinh tế), ASCC (Văn hóa – Xã hội)."},
        {"id": "ck1-fc-28", "cat": "bai5", "front": "Mục tiêu cốt lõi của Cộng đồng Kinh tế ASEAN (AEC)?", "back": "Tạo thị trường đơn nhất, cơ sở sản xuất chung, lưu chuyển tự do hàng hóa–dịch vụ–đầu tư–lao động có tay nghề."},
        {"id": "ck1-fc-29", "cat": "bai5", "front": "Thách thức lớn từ bên ngoài với Cộng đồng ASEAN?", "back": "Cạnh tranh chiến lược gay gắt giữa các nước lớn và vấn đề an ninh phi truyền thống, Biển Đông."},
        {"id": "ck1-fc-30", "cat": "bai5", "front": "Thách thức lớn bên trong nội khối ASEAN?", "back": "Chênh lệch trình độ phát triển kinh tế, đa dạng thể chế chính trị – văn hóa, cơ chế đồng thuận đôi khi chậm."},
        # Bài 6
        {"id": "ck1-fc-31", "cat": "bai6", "front": "Thời cơ ngàn năm có một của CMT8 kéo dài khi nào?", "back": "Từ khi Nhật đầu hàng Đồng minh (15/8/1945) đến TRƯỚC KHI quân Đồng minh vào Đông Dương (đầu 9/1945)."},
        {"id": "ck1-fc-32", "cat": "bai6", "front": "Kẻ thù trực tiếp bị đánh đổ trong tháng 8/1945?", "back": "Phát xít Nhật và chính quyền tay sai thân Nhật (Trần Trọng Kim)."},
        {"id": "ck1-fc-33", "cat": "bai6", "front": "4 tỉnh đầu tiên giành chính quyền sớm nhất (18/8/1945)?", "back": "Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam."},
        {"id": "ck1-fc-34", "cat": "bai6", "front": "Ngày thắng lợi ở Hà Nội, Huế, Sài Gòn?", "back": "Hà Nội: 19/8 • Huế: 23/8 • Sài Gòn: 25/8/1945."},
        {"id": "ck1-fc-35", "cat": "bai6", "front": "Nguyên nhân QUYẾT ĐỊNH thắng lợi của CMT8?", "back": "Sự lãnh đạo đúng đắn, sáng tạo của Đảng Cộng sản Đông Dương đứng đầu là Chủ tịch Hồ Chí Minh."},
        {"id": "ck1-fc-36", "cat": "bai6", "front": "Bài học vận dụng nổi bật nhất từ CMT8 (Đề cương 12A5)?", "back": "Xây dựng và phát huy sức mạnh khối đại đoàn kết toàn dân tộc dưới sự lãnh đạo của Đảng."},
    ]

    # 4 Key Primary Textbook Sources
    sources = [
        {
            "title": "Tư liệu 1 • Hiến chương Liên hợp quốc (1945)",
            "meta": "Bài 1 — Mục tiêu & Nguyên tắc hoạt động",
            "quote": "“Duy trì hòa bình và an ninh quốc tế... Thúc đẩy quan hệ hữu nghị giữa các dân tộc trên cơ sở tôn trọng nguyên tắc bình đẳng về quyền lợi và quyền tự quyết của các dân tộc... Thực hiện sự hợp tác quốc tế trong việc giải quyết các vấn đề quốc tế về kinh tế, xã hội, văn hóa hoặc nhân đạo.”",
            "takeaway": "Thường hỏi phân biệt giữa mục tiêu 'trọng tâm hàng đầu' (hòa bình, an ninh) và nguyên tắc 'giải quyết tranh chấp bằng biện pháp hòa bình'."
        },
        {
            "title": "Tư liệu 2 • Thỏa thuận Hội nghị Ianta (2/1945)",
            "meta": "Bài 2 — Phân chia phạm vi ảnh hưởng",
            "quote": "“Tại Hội nghị Ianta, ba cường quốc Liên Xô, Mỹ và Anh đã đưa ra những quyết định quan trọng về việc nhanh chóng kết thúc chiến tranh ở châu Âu và châu Á – Thái Bình Dương, đồng thời thỏa thuận phân chia phạm vi ảnh hưởng của các nước lớn sau chiến tranh.”",
            "takeaway": "Bẫy Đúng/Sai: Ianta KHÔNG công nhận ngay độc lập cho Đông Nam Á mà xếp vào phạm vi ảnh hưởng truyền thống của các nước phương Tây."
        },
        {
            "title": "Tư liệu 3 • Tuyên bố Cua-la Lăm-pơ (22/11/2015)",
            "meta": "Bài 5 — Thành lập Cộng đồng ASEAN",
            "quote": "“Chúng ta quyết định thành lập Cộng đồng ASEAN vào ngày 31/12/2015... dựa trên ba trụ cột là Cộng đồng Chính trị – An ninh ASEAN, Cộng đồng Kinh tế ASEAN và Cộng đồng Văn hóa – Xã hội ASEAN.”",
            "takeaway": "Nhấn mạnh Cộng đồng ASEAN là liên kết khu vực chặt chẽ, hướng tới người dân — KHÔNG phải nhà nước liên bang hay liên minh quân sự."
        },
        {
            "title": "Tư liệu 4 • Quân lệnh số 1 (13/8/1945) & Tuyên ngôn Độc lập (2/9/1945)",
            "meta": "Bài 6 — Cách mạng tháng Tám năm 1945",
            "quote": "“Giờ Tổng khởi nghĩa đã đánh! Cơ hội có một cho quân dân Việt Nam vùng dậy giành lấy quyền độc lập của nước nhà!... Nước Việt Nam có quyền hưởng tự do và độc lập, và sự thật đã thành một nước tự do, độc lập.”",
            "takeaway": "Bẫy hay gặp: Quân lệnh số 1 ban bố ngày 13/8 (trước 15/8 khi Nhật tuyên bố đầu hàng); Tuyên ngôn Độc lập khai sinh VNDCCH (2/9/1945)."
        },
    ]

    # ---------------------------------------------------------------------------
    # STRICT ASSERTIONS
    # ---------------------------------------------------------------------------
    assert len({q["id"] for q in mc_list}) == len(mc_list), "Duplicate MC IDs!"
    assert len({t["id"] for t in tf_list}) == len(tf_list), "Duplicate TF IDs!"
    assert len({f["id"] for f in flashcards}) == len(flashcards), "Duplicate FC IDs!"
    assert len({e["id"] for e in exams}) == len(exams), "Duplicate Exam IDs!"
    assert len(exams) == 10, f"Expected 10 exams, got {len(exams)}"
    assert len({es["id"] for es in essays}) == len(essays), "Duplicate Essay IDs!"

    for q in mc_list:
        assert len(q["options"]) == 4 and all(q["options"]), f"Bad options: {q['id']}"
        assert 0 <= q["answer"] <= 3, f"Bad answer: {q['id']}"
        assert len(q["explanation"]) > 5, f"Missing explanation: {q['id']}"

    for t in tf_list:
        assert len(t["statements"]) == 4, f"Bad TF statement count: {t['id']}"
        assert [s["key"] for s in t["statements"]] == ["a", "b", "c", "d"], f"Bad keys: {t['id']}"
        for s in t["statements"]:
            assert isinstance(s["answer"], bool), f"Non-bool answer: {t['id']}"
            assert len(s["explanation"]) > 3, f"Missing TF explanation: {t['id']}"

    mc_by_id = {q["id"]: q for q in mc_list}
    tf_by_id = {t["id"]: t for t in tf_list}
    cat_topic = {c["id"]: c["topic"] for c in categories}
    es_by_id = {e["id"]: e for e in essays}

    for ex in exams:
        assert ex["duration_min"] == 45
        c_counts = {"cd1": 0, "cd2": 0, "cd3": 0}
        for mid in ex["mc_ids"]:
            assert mid in mc_by_id, f"Missing MC {mid} in {ex['id']}"
            c_counts[cat_topic[mc_by_id[mid]["cat"]]] += 1
        assert c_counts == {"cd1": 8, "cd2": 7, "cd3": 5}, f"Bad MC matrix in {ex['id']}: {c_counts}"

        tf_counts = {"cd1": 0, "cd2": 0, "cd3": 0}
        for tid in ex["tf_ids"]:
            assert tid in tf_by_id, f"Missing TF {tid} in {ex['id']}"
            tf_counts[cat_topic[tf_by_id[tid]["cat"]]] += 1
        assert tf_counts == {"cd1": 1, "cd2": 1, "cd3": 0}, f"Bad TF matrix in {ex['id']}: {tf_counts}"

        assert len(ex["essay_ids"]) == 2
        pts = sum(es_by_id[eid]["points"] for eid in ex["essay_ids"])
        assert abs(pts - 3.0) < 1e-9, f"Bad essay points in {ex['id']}: {pts}"

    data = {
        "meta": {
            "subject": "Lịch sử 12",
            "title": "Tổng ôn Cuối HK1 (Bài 1–6)",
            "lesson_title": "Cuối HK1 • Bài 1–6 (Ma trận Sở GD&ĐT Đồng Nai)",
            "book": "Kết nối tri thức với cuộc sống (GDPT 2018)",
            "topic": "Chủ đề 1 (Bài 1–3) • Chủ đề 2 (Bài 4–5) • Chủ đề 3 (Bài 6)",
            "exam_duration_min": 45,
            "exam_structure": "20 câu TN (5,0đ) + 2 câu Đúng/Sai (2,0đ) + 2 câu Tự luận Bài 6 (3,0đ)"
        },
        "categories": categories,
        "theory": theory,
        "essays": essays,
        "timeline": timeline,
        "traps": traps,
        "sources": sources,
        "flashcards": flashcards,
        "mc": mc_list,
        "tf": tf_list,
        "exams": exams,
    }

    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by build_su12_ck1.py — Chuẩn Ma trận KH 7209 Sở GD&ĐT Đồng Nai\n")
        f.write("window.SU12_CK1 = ")
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write(";\n")

    per_cat_mc = {c["id"]: sum(1 for q in mc_list if q["cat"] == c["id"]) for c in categories}
    per_cat_tf = {c["id"]: sum(1 for t in tf_list if t["cat"] == c["id"]) for c in categories}
    print(f"OK! Wrote {OUT_JS}")
    print(f"MC={len(mc_list)} {per_cat_mc}")
    print(f"TF={len(tf_list)} {per_cat_tf}")
    print(f"Total={len(mc_list)+len(tf_list)} | FC={len(flashcards)} | Exams={len(exams)} | Essays={len(essays)}")


if __name__ == "__main__":
    main()
