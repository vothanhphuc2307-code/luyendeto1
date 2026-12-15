// Giải thích chi tiết từng bước & chẩn đoán đáp án sai cho 56 câu Mendel–Morgan (Bài 8–11)
window.BIO12_EXPLAIN_MM = {
  mc: {
    "bm-01": {
      concept: "**Gregor Mendel** là 'cha đẻ di truyền học' (nghiên cứu trên cây **đậu Hà Lan**). **Thomas Hunt Morgan** mới là người nghiên cứu trên **ruồi giấm** (phát hiện di truyền liên kết giới tính, liên kết gene và hoán vị gene).",
      steps: [
        "**Bước 1 — Nhớ cặp đôi nhà khoa học & đối tượng**: Mendel luôn gắn liền với **đậu Hà Lan** (*Pisum sativum*), vì loài này hoa lưỡng tính tự thụ phấn nghiêm ngặt, dễ tạo dòng thuần, trồng nhanh và có 7 cặp tính trạng tương phản rõ rệt.",
        "**Bước 2 — Chốt đáp án**: Chọn **đậu Hà Lan (Pisum sativum)**."
      ],
      wrongReasons: {
        0: "**Ruồi giấm** là đối tượng nổi tiếng của **Thomas Hunt Morgan** (Bài 10–11: liên kết giới tính, liên kết & hoán vị gene), KHÔNG phải của Mendel.",
        2: "**Hoa phấn** (*Mirabilis jalapa*) là đối tượng của **Correns** khi phát hiện di truyền ngoài nhân (tế bào chất) qua màu lá đốm.",
        3: "**Cây ngô** (*Zea mays*) thường gắn với nghiên cứu của Barbara McClintock (gene nhảy) hoặc ưu thế lai, không phải thí nghiệm gốc của Mendel."
      }
    },
    "bm-02": {
      concept: "Trong di truyền học, người ta nhìn màu hoa tím/vàng chưa biết cây đó thuần chủng (`AA`) hay dị hợp (`Aa`) nên phải mang đi **lai phân tích** để 'soi' giao tử của nó.",
      steps: [
        "**Bước 1 — Nguyên tắc soi**: Cá thể **đồng hợp lặn** (`aa` hoặc `aabb`) chỉ tạo ra **duy nhất 1 loại giao tử lặn** (`100% a` hoặc `100% ab`). Giao tử lặn này không át được ai nên giữ nguyên bản chất của giao tử bên kia.",
        "**Bước 2 — Định nghĩa chuẩn**: Phép **lai phân tích** = Cá thể mang tính trạng **TRỘI** (chưa biết kiểu gene) × Cá thể mang tính trạng **LẶN** (đồng hợp lặn `aa` hoặc `aabb`)."
      ],
      wrongReasons: {
        0: "Nếu đem lai với **trội thuần chủng (`AA`)** thì đời con lúc nào cũng ra **100% trội** hết (`AA × AA → AA`, `Aa × AA → A_`), không thể phân biệt được cá thể ban đầu là `AA` hay `Aa`.",
        1: "Lai với **kiểu hình trội bất kỳ** không kiểm soát được giao tử tạo ra nên không suy ngược được kiểu gene cần tìm.",
        2: "Nếu lai với **dị hợp tử (`Aa`)** thì cả `AA × Aa` lẫn `Aa × Aa` có lúc dễ nhầm tỉ lệ, không phải định nghĩa của phép lai phân tích."
      }
    },
    "bm-03": {
      concept: "Khi lai phân tích (`× aa`), đời con có bao nhiêu loại kiểu hình với tỉ lệ nào thì cây trội đem lai tạo ra **đúng bấy nhiêu loại giao tử** với tỉ lệ đó.",
      steps: [
        "**Bước 1 — Ghi lại phép lai**: Cây hạt vàng (`A_`) × Cây hạt xanh (`aa`). Cây hạt xanh `aa` chỉ cho **1 loại giao tử `a`**.",
        "**Bước 2 — Đọc ngược từ đời con**: Đời con ra `1 hạt vàng (A_) : 1 hạt xanh (aa)`. Để có con `aa`, cây hạt vàng bắt buộc phải tạo được giao tử **`a`**; để có con `A_`, cây hạt vàng phải tạo giao tử **`A`**.",
        "**Bước 3 — Kết luận**: Cây hạt vàng tạo 2 loại giao tử `A` và `a` bằng nhau (50% : 50%) → kiểu gene phải là dị hợp **`Aa`**."
      ],
      wrongReasons: {
        1: "Nếu cây vàng là **`AA`** (thuần chủng) thì nó chỉ tạo giao tử `A`, lai với `aa` sẽ ra **100% `Aa` (100% hạt vàng)**, không thể ra hạt xanh được.",
        2: "**`aa`** quy định kiểu hình **hạt xanh**, trái với đề bài cho là cây **hạt vàng**.",
        3: "Không thể là 'AA hoặc Aa', vì **`AA × aa`** ra đồng tính 100% vàng, chỉ duy nhất **`Aa × aa`** mới ra phân tính `1 vàng : 1 xanh`."
      }
    },
    "bm-04": {
      concept: "**Phân li độc lập** nghĩa là cặp gene `A, a` chia tách không hề vướng bận hay dính líu gì tới cặp gene `B, b`.",
      steps: [
        "**Bước 1 — Liên hệ NST**: Gene nằm trên nhiễm sắc thể (NST). Muốn các cặp gene chia tách tự do khi giảm phân thì chúng phải ngồi trên những NST **tách rời nhau**.",
        "**Bước 2 — Chốt điều kiện vàng**: Mỗi cặp gene quy định một tính trạng phải nằm trên **các cặp NST tương đồng KHÁC NHAU**."
      ],
      wrongReasons: {
        0: "Quy luật phân li độc lập đúng cho cả thực vật (đậu Hà Lan), động vật, nấm... miễn là sinh vật nhân thực sinh sản hữu tính, không chỉ riêng động vật bậc cao.",
        1: "Nếu các gene nằm trên **CÙNG MỘT NST**, chúng sẽ đi chung thành chùm — đó là quy luật **liên kết gene / hoán vị gene (Morgan)**, KHÔNG còn phân li độc lập nữa!",
        3: "Ngược lại hoàn toàn! Thực nghiệm Mendel cần **số lượng cá thể phải ĐỦ LỚN** thì tỉ lệ xác suất (như `9:3:3:1`) mới chính xác; dưới 10 cá thể sẽ bị sai số rất nặng."
      }
    },
    "bm-05": {
      concept: "**Đồng hợp tử** = 2 chữ cái trong 1 cặp **giống hệt nhau** (`AA` hoặc `aa`, `BB` hoặc `bb`). **Dị hợp tử** = 2 chữ cái khác nhau (`Aa`, `Bb`). Khi phân li độc lập, cứ **tách riêng từng cặp ra tính rồi nhân lại**.",
      steps: [
        "**Bước 1 — Tách riêng cặp A (`Aa × Aa`)**: Tạo 4 tổ hợp `1 AA : 2 Aa : 1 aa`. Trong 4 phần có **2 phần đồng hợp** (`1 AA + 1 aa`) → tỉ lệ đồng hợp cặp A = `2/4 = 1/2`.",
        "**Bước 2 — Tách riêng cặp B (`Bb × Bb`)**: Tương tự ra `1 BB : 2 Bb : 1 bb` → tỉ lệ đồng hợp cặp B = `2/4 = 1/2`.",
        "**Bước 3 — Nhân 2 cặp lại**: Để đồng hợp **cả 2 cặp cùng lúc**, nhân 2 tỉ lệ vừa tính: **`1/2 × 1/2 = 1/4`**.",
        "**Kiểm tra bằng cách đếm tay**: Có 4 kiểu gene đồng hợp cả 2 cặp là `AABB`, `AAbb`, `aaBB`, `aabb`. Mỗi kiểu chiếm `1/4 × 1/4 = 1/16` → tổng = `4 × 1/16 = 4/16 = 1/4`."
      ],
      wrongReasons: {
        0: "**`1/16`** chỉ là tỉ lệ của **CHỈ 1 kiểu gene đồng hợp riêng lẻ** (ví dụ chỉ tính riêng `AABB = 1/16` hoặc riêng `aabb = 1/16`). Đề hỏi 'đồng hợp tử về cả hai cặp' nói chung, gồm cả **`AABB`, `AAbb`, `aaBB`, `aabb`** (4 kiểu), nên phải lấy `4 × 1/16 = 4/16 = 1/4`!",
        1: "**`9/16`** là tỉ lệ **KIỂU HÌNH trội cả 2 tính trạng (`A_B_`)** ở F2 — trong nhóm này có rất nhiều cây **dị hợp** như `AaBb`, `AABb`, `AaBB`, không phải đồng hợp toàn bộ.",
        3: "**`3/8`** (= `6/16`) thường do bạn nhầm lấy `3/4 × 1/2` (lấy tỉ lệ kiểu hình trội `3/4` nhân `1/2` đồng hợp). Ở `Aa × Aa`, đồng hợp là `2/4 = 1/2`, không phải `3/4`."
      }
    },
    "bm-06": {
      concept: "Công thức bỏ túi khi các cặp gene phân li độc lập: **Số KG chung = tích số KG từng cặp**; **Số KH chung = tích số KH từng cặp**.",
      steps: [
        "**Bước 1 — Tách cặp 1 (`Aa × Aa`)**: Cho `1 AA : 2 Aa : 1 aa` → **3 kiểu gene**, trội hoàn toàn nên cho **2 kiểu hình** (`A_` và `aa`).",
        "**Bước 2 — Tách cặp 2 (`Bb × bb`)**: Cho `1 Bb : 1 bb` → **2 kiểu gene**, **2 kiểu hình**.",
        "**Bước 3 — Tách cặp 3 (`Dd × Dd`)**: Giống cặp 1 → **3 kiểu gene**, **2 kiểu hình**.",
        "**Bước 4 — Nhân từng loại**: Số kiểu gene = `3 × 2 × 3 = 18 kiểu gene`; Số kiểu hình = `2 × 2 × 2 = 8 kiểu hình`."
      ],
      wrongReasons: {
        1: "`12 kiểu gene và 4 kiểu hình` bị tính sai cả 2 vế (cặp `Aa × Aa` và `Dd × Dd` đều ra 3 KG chứ không phải 2 KG; và có 3 cặp phân tính thì số KH = `2 × 2 × 2 = 8`, không phải 4).",
        2: "**`27 kiểu gene`** chỉ đúng khi **cả 3 cặp đều dị hợp × dị hợp** (`AaBbDd × AaBbDd` → `3×3×3 = 27`). Ở đề này cặp B là `Bb × bb` chỉ cho 2 KG nên `3 × 2 × 3 = 18` mới đúng!",
        3: "`16 kiểu gene và 6 kiểu hình`: có lẽ bạn cộng nhầm (`2+2+2 = 6` kiểu hình) thay vì nhân (`2×2×2 = 8`), và nhân sai số kiểu gene."
      }
    },
    "bm-07": {
      concept: "**Lai phân tích** cây dị hợp 2 cặp phân li độc lập (`AaBb × aabb`): cây `AaBb` chia đều cho 4 giao tử, cây `aabb` chỉ cho 1 giao tử `ab`.",
      steps: [
        "**Bước 1 — Giao tử của bố/mẹ**: Cây `AaBb` tạo **4 loại giao tử bằng nhau**: `1/4 AB : 1/4 Ab : 1/4 aB : 1/4 ab`. Cây `aabb` tạo **1 loại giao tử `ab`** (`100%`).",
        "**Bước 2 — Ghép giao tử tạo đời con Fa**: `1/4 AaBb (vàng, trơn) : 1/4 Aabb (vàng, nhăn) : 1/4 aaBb (xanh, trơn) : 1/4 aabb (xanh, nhăn)`.",
        "**Bước 3 — Chốt tỉ lệ**: **`1 : 1 : 1 : 1`**."
      ],
      wrongReasons: {
        1: "`3 : 3 : 1 : 1` là tỉ lệ của phép lai **`AaBb × Aabb`** hoặc **`AaBb × aaBb`** (một cặp dị hợp × dị hợp cho `3:1`, cặp kia dị hợp × lặn cho `1:1` → `(3:1)(1:1) = 3:3:1:1`), không phải lai phân tích `× aabb`.",
        2: "`9 : 3 : 3 : 1` là kết quả của **`AaBb × AaBb`** (tự thụ phấn / 2 bên đều dị hợp 2 cặp), không phải lai với `aabb`.",
        3: "`1 : 1` là kết quả khi **chỉ xét 1 cặp** (`Aa × aa`) hoặc **2 cặp liên kết hoàn toàn** (`AB/ab × ab/ab`), còn ở đây đề cho **phân li độc lập** nên ra 4 tổ hợp `1:1:1:1`."
      }
    },
    "bm-08": {
      concept: "Mendel tìm ra quy luật bằng toán xác suất trên cây đậu, còn **cơ sở tế bào học** giải thích *bên trong tế bào diễn ra cái gì* để tạo ra sự chia đều giao tử ấy.",
      steps: [
        "**Bước 1 — Nhớ vị trí của gene**: Mỗi allele của cặp (ví dụ `A` và `a`) nằm trên 1 chiếc của **cặp NST tương đồng**.",
        "**Bước 2 — Xem chuyện gì xảy ra khi tạo giao tử**: Ở **giảm phân I**, 2 chiếc của cặp NST tương đồng **phân li đồng đều về 2 cực tế bào**, kéo theo `A` đi 1 cực, `a` đi 1 cực → tạo 50% giao tử `A` và 50% giao tử `a`."
      ],
      wrongReasons: {
        0: "Trao đổi chéo giữa chromatid khác nguồn ở kì đầu giảm phân I là cơ sở của **hoán vị gene** (Bài 11), không phải quy luật phân li.",
        1: "Nhân đôi DNA ở pha S tạo ra 2 bản sao giống hệt nhau để chuẩn bị chia tế bào, chứ **chưa thực hiện phân chia các allele `A` và `a`** vào các giao tử.",
        3: "Đột biến mất đoạn NST là biến đổi bất thường làm hỏng vật chất di truyền, không phải cơ chế di truyền bình thường của Mendel."
      }
    },
    "bm-09": {
      concept: "Ký hiệu `A_B_` nghĩa là **vị trí gạch dưới điền chữ hoa hay chữ thường đều được miễn có ít nhất 1 chữ hoa** (`A_` gồm `AA, Aa`; `B_` gồm `BB, Bb`) → tức là **kiểu hình trội cả 2 tính trạng**.",
      steps: [
        "**Bước 1 — Tách cặp A (`Aa × Aa`)**: Cho `1 AA : 2 Aa : 1 aa`. Nhóm có kiểu hình trội `A_` gồm `AA` và `Aa` = `1/4 + 2/4 = 3/4`.",
        "**Bước 2 — Tách cặp B (`Bb × bb`)**: Cho `1 Bb : 1 bb`. Nhóm trội `B_` (`Bb`) chiếm `1/2`.",
        "**Bước 3 — Nhân 2 xác suất**: Tỉ lệ `A_B_` = **`3/4 × 1/2 = 3/8`** (= `37,5%`)."
      ],
      wrongReasons: {
        1: "`9/16` là kết quả của `AaBb × AaBb` (`3/4 × 3/4`). Ở đây bên thứ hai là **`Aabb`** (cặp B là `Bb × bb` chỉ cho `1/2 B_`), không phải `AaBb`!",
        2: "`1/4` sai vì bạn tính nhầm `1/2 × 1/2` (tưởng `Aa × Aa` ra `1/2 A_`, thực ra `Aa × Aa` cho **`3/4 A_`**).",
        3: "`1/8` là tỉ lệ kiểu hình **`aaB_`** hoặc **`aabb`** (`1/4 × 1/2 = 1/8`), không phải `A_B_`."
      }
    },
    "bm-10": {
      concept: "**Xác suất có điều kiện**: Bình thường bạn lấy trên **toàn bộ F1 (mẫu số = 16/16)**. Nhưng khi đề nói **'Lấy ngẫu nhiên 1 cây trong SỐ CÂY có kiểu hình A_B_'**, mẫu số thu hẹp lại chỉ còn nhóm `A_B_` (**`9/16`**) thôi!",
      steps: [
        "**Bước 1 — Tìm tử số (cây cần tìm)**: Trong toàn bộ F1 (`AaBb × AaBb`), cây thuần chủng `AABB` chiếm **`1/16`**.",
        "**Bước 2 — Tìm mẫu số mới (nhóm được phép lấy)**: Cây mang kiểu hình trội 2 tính trạng `A_B_` chiếm **`9/16`** toàn F1 (gồm 9 phần: `1 AABB + 2 AABb + 2 AaBB + 4 AaBb`).",
        "**Bước 3 — Lấy tử chia mẫu**: Xác suất cần tìm = `(1/16) : (9/16)` = **`1/9`**."
      ],
      wrongReasons: {
        0: "**BẪY NẶNG NHẤT!** `1/16` là tỉ lệ cây `AABB` **tính trên TOÀN BỘ F1**. Nhưng đề đã khoanh vùng trước là *'chỉ bốc trong đống cây `A_B_`'* (chỉ có 9 phần chứ không phải 16 phần), nên phải là **`1/9`**!",
        2: "`1/4` (= `4/16`) là tỉ lệ cây **đồng hợp 2 cặp nói chung** (`AABB + AAbb + aaBB + aabb`) trên toàn F1, hoặc tỉ lệ cây `AaBb` trên toàn F1, không phải xác suất `AABB` trong nhóm `A_B_`.",
        3: "`4/9` là tỉ lệ cây **dị hợp 2 cặp (`AaBb`)** nằm trong nhóm `A_B_`, còn đề hỏi cây **THUẦN CHỦNG (`AABB`)** nên chỉ có `1/9` thôi."
      }
    },
    "bm-11": {
      concept: "Phân biệt 2 kiểu quan hệ trội–lặn trong cùng 1 cặp gene: **Trội hoàn toàn** (`Aa` giống hệt `AA`), **Trội không hoàn toàn** (`Aa` ra kiểu hình trung gian đứng giữa `AA` và `aa`).",
      steps: [
        "**Bước 1 — So sánh F1 với bố mẹ**: P là Đỏ (`AA`) × Trắng (`aa`), nhưng F1 (`Aa`) không đỏ mà lại ra màu **HỒNG (trung gian)**.",
        "**Bước 2 — Kiểm tra F2**: Cho hồng (`Aa`) × hồng (`Aa`) → `1 AA (đỏ) : 2 Aa (hồng) : 1 aa (trắng)`. Khi 1 cặp gene mà F2 ra tỉ lệ kiểu hình **`1 : 2 : 1`** (trùng khít tỉ lệ kiểu gene) thì chắc chắn là **trội không hoàn toàn**."
      ],
      wrongReasons: {
        0: "Nếu là **trội hoàn toàn**, hoa `Aa` ở F1 phải màu **đỏ 100%** (giống `AA`) chứ không thể ra màu hồng, và F2 phải ra `3 đỏ : 1 trắng`.",
        1: "**Liên kết gene** phải xét từ **2 cặp gene trở lên** nằm trên cùng 1 NST; bài này chỉ có 1 tính trạng màu hoa do 1 cặp gene `A, a` quy định.",
        2: "**Tương tác bổ sung** cũng phải có từ **2 cặp gene không allele trở lên** (ví dụ `AaBb`, F2 tổng 16 tổ hợp như `9:7` hoặc `9:6:1`), không phải 1 cặp `Aa` ra `1:2:1`."
      }
    },
    "bm-12": {
      concept: "**Đồng trội**: Không allele nào lấn át allele nào; ở trạng thái dị hợp (`I^A I^B`), **cả hai allele cùng 'lên tiếng' biểu hiện đồng thời** thành sản phẩm riêng của mỗi bên.",
      steps: [
        "**Bước 1 — Phân tích kiểu gene `I^A I^B`**: `I^A` tạo kháng nguyên A, `I^B` tạo kháng nguyên B.",
        "**Bước 2 — Quan sát kiểu hình**: Trên hồng cầu người mang `I^A I^B` có **CẢ HAI loại kháng nguyên A và B** cùng tồn tại song song (nhóm máu AB), không trộn thành trung gian kiểu hồng/tím → đó là **đồng trội**."
      ],
      wrongReasons: {
        0: "**Trội không hoàn toàn** tạo ra kiểu hình **pha trộn trung gian** (ví dụ đỏ + trắng = hồng), chứ không phải cả 2 đặc điểm A và B cùng hiện nguyên vẹn song song.",
        2: "**Tương tác cộng gộp** xảy ra giữa **nhiều cặp gene khác nhau** (ví dụ `AaBbCc` cộng dồn chiều cao, màu da), còn nhóm máu ABO chỉ nằm trên **1 gene (1 locus)**.",
        3: "**Tương tác át chế** là hiện tượng **2 gene không allele** kìm hãm biểu hiện lẫn nhau, không liên quan đến `I^A` và `I^B` của cùng 1 gene."
      }
    },
    "bm-13": {
      concept: "Phân biệt rõ **chiều tác động**: **1 gene → nhiều tính trạng** gọi là **gene đa hiệu**; ngược lại **nhiều gene → 1 tính trạng** mới là **tương tác gene không allele**.",
      steps: [
        "**Bước 1 — Đọc từ khóa**: Đề ghi '*một gene duy nhất* chi phối đồng thời *nhiều tính trạng khác nhau*'.",
        "**Bước 2 — Ánh xạ khái niệm**: `1 gene → nhiều hiệu quả` = **Gene đa hiệu** (nhớ ví dụ kinh điển: đột biến gene `HbS` gây hồng cầu hình liềm kéo theo thiếu máu, đau khớp, suy tim, tổn thương thận...)."
      ],
      wrongReasons: {
        1: "**Tương tác bổ sung** là **nhiều gene không allele** cùng bắt tay tạo **1 tính trạng** (chiều ngược lại hoàn toàn).",
        2: "**Hoán vị gene** là sự đổi chỗ giữa 2 gene nằm trên cùng 1 NST lúc giảm phân tạo giao tử, không phải 1 gene ảnh hưởng nhiều tính trạng.",
        3: "**Di truyền liên kết giới tính** chỉ nói vị trí của gene nằm trên NST X hoặc Y, không mô tả việc 1 gene chi phối nhiều tính trạng."
      }
    },
    "bm-14": {
      concept: "Nhiều bạn cứ nghĩ các gene trên các NST khác nhau tự chạy lại gắn dính DNA vào nhau — **SAI hoàn toàn!** Gene chỉ là bản thiết kế nằm yên trong nhân tế bào.",
      steps: [
        "**Bước 1 — Hiểu cơ chế hoạt động của gene**: Mỗi gene phiên mã, dịch mã để tạo ra **sản phẩm (protein / enzyme)** của riêng nó.",
        "**Bước 2 — Cách các gene không allele tương tác**: Các **enzyme / protein** do các gene tạo ra cùng tham gia vào **chuỗi phản ứng sinh hóa** trong tế bào chất (ví dụ enzyme A biến chất X → chất Y, enzyme B biến chất Y → sắc tố đỏ) → tạo thành **1 tính trạng chung**."
      ],
      wrongReasons: {
        0: "**BẪY KINH ĐIỂN!** Các đoạn DNA của các gene nằm ở các locus (thậm chí các NST) khác nhau **KHÔNG BAO GIỜ gắn nối vật lý trực tiếp vào nhau** trong tế bào bình thường!",
        1: "Allele trội lấn át allele lặn của **CÙNG 1 gene** là hiện tượng **trội hoàn toàn**, không phải tương tác giữa các gene *không allele* (khác locus).",
        2: "Các gene cùng NST trao đổi đoạn trong giảm phân là cơ chế của **hoán vị gene**, không phải bản chất tương tác gene tạo kiểu hình."
      }
    },
    "bm-15": {
      concept: "Mẹo nhìn nhanh tỉ lệ F2 khi tự thụ phấn (`AaBb × AaBb` luôn cho `16` tổ hợp = `9 + 7`): Thấy **`9 : 7`** hoặc **`9 : 6 : 1`** là dấu hiệu đặc trưng của **tương tác bổ sung**.",
      steps: [
        "**Bước 1 — Giải mã F1**: Hai cây trắng thuần chủng `AAbb × aaBB` lai với nhau lại ra `100%` cây đỏ `AaBb` → chứng tỏ muốn có màu đỏ phải có **đủ cả 2 allele trội `A` và `B` cùng lúc** (`A_B_`).",
        "**Bước 2 — Đếm F2 (`AaBb × AaBb`)**: Gồm `9 A_B_` (đỏ) + `3 A_bb + 3 aaB_ + 1 aabb` (`3 + 3 + 1 = 7` phần thiếu ít nhất 1 gene trội nên đều trắng) → tỉ lệ **`9 đỏ : 7 trắng`** → đây là **tương tác bổ sung**."
      ],
      wrongReasons: {
        0: "**Trội không hoàn toàn** ở 1 cặp gene chỉ cho tỉ lệ F2 là `1 : 2 : 1` (tổng 4 tổ hợp), còn ở đây đề có 2 cặp gene và tổng 16 tổ hợp (`9 + 7`).",
        1: "**Tương tác cộng gộp** ở 2 cặp gene thường cho tỉ lệ kiểu hình kiểu chia nhỏ đều theo số allele trội như `1 : 4 : 6 : 4 : 1` hoặc `15 : 1`, không ra `9 : 7`.",
        3: "**Tương tác át chế trội** ở F2 thường cho tỉ lệ `13 : 3` hoặc `12 : 3 : 1`, không phải `9 : 7`."
      }
    },
    "bm-16": {
      concept: "Rất nhiều bạn thấy chữ *'lai phân tích'* là phản xạ chọn ngay `1:1` hoặc `1:1:1:1`. Hãy bình tĩnh viết **4 kiểu gene** của `AaBb × aabb` rồi **lắp quy ước kiểu hình đề cho** vào!",
      steps: [
        "**Bước 1 — Viết đời con của phép lai phân tích (`AaBb × aabb`)**: Luôn ra 4 kiểu gene bằng nhau: `1 AaBb : 1 Aabb : 1 aaBb : 1 aabb`.",
        "**Bước 2 — Quy đổi ra màu hoa theo quy ước đề (`A_B_` đỏ; còn lại trắng)**:",
        "• `1 AaBb` có cả `A` và `B` → **1 hoa đỏ**.",
        "• `1 Aabb + 1 aaBb + 1 aabb` đều thiếu A hoặc B (hoặc thiếu cả hai) → **3 hoa trắng**.",
        "**Bước 3 — Kết luận**: Tỉ lệ kiểu hình Fa là **`1 hoa đỏ : 3 hoa trắng`**."
      ],
      wrongReasons: {
        0: "`1 hoa đỏ : 1 hoa trắng` là tỉ lệ của lai 1 cặp tính trạng (`Aa × aa`), ở đây cây F1 dị hợp **2 cặp** (`AaBb`) tạo tới 4 tổ hợp khi lai phân tích!",
        2: "**Ngược vế rồi!** Nhóm `A_B_` chỉ có đúng 1/4 là `AaBb` (đỏ), còn tới 3/4 là `Aabb, aaBb, aabb` (trắng) nên phải là **1 đỏ : 3 trắng**, không phải 3 đỏ : 1 trắng.",
        3: "`1 : 1 : 1 : 1` là đúng về **tỉ lệ kiểu GENE**, còn về **kiểu HÌNH** thì 3 kiểu `Aabb, aaBb, aabb` đều ra chung 1 màu trắng nên gộp lại thành `1 đỏ : 3 trắng`!"
      }
    },
    "bm-17": {
      concept: "**Tính trạng số lượng** (đo đếm được như chiều cao, cân nặng, màu da đậm/nhạt dần, sản lượng sữa) thường do **nhiều gene tương tác cộng gộp** quy định.",
      steps: [
        "**Bước 1 — Nhận diện từ khóa**: '*tính trạng số lượng*', '*mỗi allele trội đóng góp mức độ ngang nhau*'.",
        "**Bước 2 — Khớp định nghĩa**: Cứ cộng thêm 1 allele trội thì tính trạng tăng/tăng đậm thêm 1 phần bằng nhau → đây chính xác là **tương tác cộng gộp**."
      ],
      wrongReasons: {
        0: "**Trội hoàn toàn** chỉ dùng cho 1 cặp allele (vd `AA` và `Aa` giống hệt nhau, không có kiểu càng nhiều allele trội càng cao hơn).",
        1: "**Át chế lặn** là một cặp allele ở trạng thái đồng hợp lặn (`aa`) che mất sự biểu hiện của gene khác (F2 dạng `9:3:4`), không cộng dồn tuyến tính.",
        2: "**Đồng trội** là 2 allele khác nhau của **cùng 1 gene** cùng biểu hiện (như nhóm máu AB), không phải nhiều gene không allele cộng góp số lượng."
      }
    },
    "bm-18": {
      concept: "Công thức giải mọi bài lai phân tích tương tác gene: Viết `1 AaBb : 1 Aabb : 1 aaBb : 1 aabb`, rồi thay tên kiểu hình tương ứng vào từng ô!",
      steps: [
        "**Bước 1 — Viết 4 tổ hợp của `AaBb × aabb`**: `1 AaBb : 1 Aabb : 1 aaBb : 1 aabb`.",
        "**Bước 2 — Gắn tên hình dạng quả của bí ngô**:",
        "• `1 AaBb` thuộc nhóm `A_B_` → **1 quả tròn**.",
        "• `1 Aabb` (`A_bb`) và `1 aaBb` (`aaB_`) đều ra bầu dục → gộp thành **2 quả bầu dục**.",
        "• `1 aabb` → **1 quả dài**.",
        "**Bước 3 — Chốt**: **`1 tròn : 2 bầu dục : 1 dài`**."
      ],
      wrongReasons: {
        0: "`9 tròn : 6 bầu dục : 1 dài` là tỉ lệ của phép lai **`AaBb × AaBb`** (F1 tự thụ phấn), KHÔNG phải phép **lai phân tích `AaBb × aabb`**.",
        1: "`1 tròn : 3 dài` sai vì theo quy ước đề, `Aabb` và `aaBb` có 1 allele trội nên ra quả **bầu dục**, không phải quả dài.",
        2: "`3 tròn : 1 dài` cũng gán sai hoàn toàn quy ước `A_bb` và `aaB_` (chúng cho bầu dục, không phải tròn)."
      }
    },
    "bm-19": {
      concept: "Bài toán cộng gộp siêu hay gặp: Bước đầu tiên luôn tính **cây cần tìm có BAO NHIÊU allele trội** (`k`). Có `k` rồi thì đếm số tổ hợp có đúng `k` chữ hoa trên tổng số `16` tổ hợp của `AaBb × AaBb`!",
      steps: [
        "**Bước 1 — Tìm số allele trội `k` cần có**: Cây thấp nhất `aabb` (0 allele trội) cao `100 cm`. Mỗi allele trội tăng `10 cm`. Để cây cao `120 cm`, cần thêm `120 - 100 = 20 cm` → số allele trội cần = `20 / 10 = 2 allele trội`.",
        "**Bước 2 — Đếm trong `AaBb × AaBb` có bao nhiêu tổ hợp có đúng 2 chữ hoa** (tổng cộng mỗi cây có 4 vị trí chữ cái):",
        "• Cách nhanh bằng tổ hợp: Chọn 2 vị trí làm chữ hoa trong 4 vị trí là `C(4, 2) = (4 × 3) / 2 = 6` tổ hợp, trên tổng số `4 × 4 = 16` tổ hợp → **`6/16 = 37,5%`**.",
        "• Kiểm tra bằng cách liệt kê cho người mới học: Có `1 AABB` (4 trội), `4` cây có 3 trội (`2 AABb + 2 AaBB`), **`6` cây có 2 trội** (`1 AAbb + 4 AaBb + 1 aaBB`), `4` cây có 1 trội (`2 Aabb + 2 aaBb`), `1 aabb` (0 trội). Đúng `1 + 4 + 6 + 4 + 1 = 16`!"
      ],
      wrongReasons: {
        0: "**`1/16`** chỉ là tỉ lệ của cây có **4 allele trội (`AABB` = 140 cm)** hoặc **0 allele trội (`aabb` = 100 cm)**, không phải cây 2 allele trội (120 cm).",
        2: "**`4/16 (25%)`** là tỉ lệ của cây `AaBb` (chỉ mới đếm 1 kiểu có 2 allele trội) mà **bỏ quên `1 AAbb` và `1 aaBB`** cũng có đúng 2 allele trội và cao `120 cm`! Ngoài ra `4/16` cũng là tỉ lệ cây 3 trội (`130 cm`) hoặc 1 trội (`110 cm`).",
        3: "**`9/16`** là tỉ lệ nhóm **`A_B_`** (dùng cho quy luật phân li độc lập / bổ sung 9:7). Nhưng trong nhóm `A_B_` chứa cả cây 4 trội (`AABB = 140 cm`), 3 trội (`AABb, AaBB = 130 cm`) và 2 trội (`AaBb = 120 cm`), không cùng chiều cao `120 cm`!"
      }
    },
    "bm-20": {
      concept: "Rất nhiều bạn nhầm rằng tương tác gene là 'phá bỏ Mendel'. Thật ra **Mở rộng học thuyết Mendel vẫn dựa trên nền NST phân li độc lập**!",
      steps: [
        "**Bước 1 — Ở cấp độ tế bào/giảm phân**: 2 cặp gene `Aa` và `Bb` nằm trên 2 cặp NST khác nhau nên **vẫn phân li độc lập** tạo 16 tổ hợp (9 kiểu gene) y hệt thí nghiệm Mendel.",
        "**Bước 2 — Điểm khác duy nhất**: Ở Mendel, 2 gene quy định **2 tính trạng khác nhau** (vàng/xanh và trơn/nhăn) nên tách ra `9 : 3 : 3 : 1`. Còn ở tương tác bổ sung `9:7`, cả 2 gene **cùng quy định 1 tính trạng** (màu hoa) nên 3 nhóm thiếu gene trội (`3 + 3 + 1 = 7`) ra chung 1 màu trắng!"
      ],
      wrongReasons: {
        0: "Tương tác gene diễn ra ở mức **biểu hiện sản phẩm tạo kiểu hình**, hoàn toàn **KHÔNG làm thay đổi quy luật phân li của NST** trong giảm phân.",
        2: "Nhiễm sắc thể giới tính **Y** rất nhỏ, chứa rất ít gene (chủ yếu quyết định giới đực), các bài tương tác bổ sung `9:7` thường gặp ở thực vật (hoa đậu thơm) trên **NST thường**.",
        3: "`9 + 7 = 16` chính là **16 tổ hợp giao tử** ở F2 (`4 giao tử × 4 giao tử`)!"
      }
    },
    "bm-21": {
      concept: "Hệ thống NST giới tính có 3 kiểu chính hay thi: **Người / Thú / Ruồi giấm** (`♀ XX – ♂ XY`), **Chim / Bướm / Một số cá & bò sát** (`♂ ZZ – ♀ ZW`), **Châu chấu / Rệp** (`♀ XX – ♂ XO`).",
      steps: [
        "**Bước 1 — Đọc kỹ giới nào là ZW**: Đề hỏi giới **CÁI là ZW** (dị giao tử) và giới **ĐỰC là ZZ** (đồng giao tử).",
        "**Bước 2 — Đối chiếu bảng 3 hệ**: Đó chính là **Chim, bướm và một số loài cá, bò sát**."
      ],
      wrongReasons: {
        0: "**Người và động vật có vú (thú)** thuộc hệ **`♀ XX – ♂ XY`** (nữ đồng giao tử XX, nam dị giao tử XY).",
        1: "**Ruồi giấm** cũng thuộc hệ **`♀ XX – ♂ XY`** giống người, KHÔNG phải ZZ–ZW.",
        3: "**Châu chấu và rệp** thuộc hệ **`♀ XX – ♂ XO`** (con đực thiếu 1 NST giới tính, chỉ có 1 chiếc X)."
      }
    },
    "bm-22": {
      concept: "Bí quyết không bao giờ quên thí nghiệm mắt ruồi giấm của **Morgan**: **Lai thuận (`♀ đỏ × ♂ trắng`)** giống thí nghiệm Mendel ở F1 (100% đỏ), nhưng tới F2 lại lòi ra **100% mắt trắng là CON ĐỰC**!",
      steps: [
        "**Bước 1 — Viết sơ đồ lai thuận**: P: `♀ X^W X^W` (đỏ) × `♂ X^w Y` (trắng).",
        "**Bước 2 — Tìm F1**: Toàn bộ F1 là `1/2 X^W X^w` (cái đỏ) và `1/2 X^W Y` (đực đỏ) → `100%` mắt đỏ.",
        "**Bước 3 — Cho F1 × F1 (`X^W X^w × X^W Y`)**: Đời con F2 gồm `1 X^W X^W` (cái đỏ) : `1 X^W X^w` (cái đỏ) : `1 X^W Y` (đực đỏ) : **`1 X^w Y` (đực trắng)**.",
        "**Bước 4 — Quan sát tỉ lệ**: Đúng `3 đỏ : 1 trắng`, nhưng con mắt trắng duy nhất (`X^w Y`) **100% là ruồi ĐỰC** (ruồi cái nhận `X^W` từ bố `X^W Y` nên không con nào bị trắng)."
      ],
      wrongReasons: {
        1: "Mọi **ruồi cái F2** đều nhận giao tử `X^W` từ ruồi bố F1 (`X^W Y`) nên **0% ruồi cái bị mắt trắng**!",
        2: "Nếu tính trạng nằm trên NST thường thì ở F2 tỉ lệ đực : cái bị mắt trắng mới là 50% : 50%. Vì nằm trên X và ruồi bố F1 là `X^W Y` nên không thể chia đều 50–50 được.",
        3: "Allele `w` chỉ quy định **màu mắt trắng**, hoàn toàn không làm ruồi bị cụt hay mất cánh."
      }
    },
    "bm-23": {
      concept: "**Di truyền chéo** (mẹ truyền cho con trai, bố truyền cho con gái) xảy ra rõ nhất ở **phép lai nghịch: `♀ lặn × ♂ trội`** của gene trên NST X.",
      steps: [
        "**Bước 1 — Viết giao tử của P**:",
        "• Mẹ mắt trắng (`X^w X^w`) chỉ cho **1 loại trứng `X^w`** (`100%`).",
        "• Bố mắt đỏ (`X^W Y`) cho **2 loại tinh trùng**: `1/2 X^W` và `1/2 Y`.",
        "**Bước 2 — Ghép lại ra F1**:",
        "• `1/2 X^w` + `1/2 X^W` → **`1/2 X^W X^w` = 50% ruồi CÁI mắt ĐỎ** (giống bố).",
        "• `1/2 X^w` + `1/2 Y` → **`1/2 X^w Y` = 50% ruồi ĐỰC mắt TRẮNG** (giống mẹ).",
        "**Bước 3 — Kết luận**: 50% cái mắt đỏ : 50% đực mắt trắng (di truyền chéo)."
      ],
      wrongReasons: {
        0: "`100% mắt đỏ` là kết quả của **phép lai thuận** (`♀ X^W X^W × ♂ X^w Y`), KHÔNG phải lai nghịch (`♀ X^w X^w × ♂ X^W Y`).",
        1: "Con gái F1 nhận `X^W` (trội, mắt đỏ) từ bố nên **không thể 100% mắt trắng** được.",
        2: "**Ngược giới tính rồi!** Con cái nhận `X^W` của bố + `X^w` của mẹ thành `X^W X^w` nên phải **mắt ĐỎ**; còn con đực nhận `Y` của bố + `X^w` của mẹ thành `X^w Y` nên mới **mắt TRẮNG**."
      }
    },
    "bm-24": {
      concept: "Phân biệt nhanh: Gene trên **X** → **Di truyền CHÉO** (bố truyền X cho con gái, mẹ truyền X cho con trai). Gene trên **Y** → **Di truyền THẲNG** (bố truyền thẳng Y cho mọi con trai).",
      steps: [
        "**Bước 1 — Nhớ đặc điểm NST Y**: Ở người/động vật hệ XX–XY, **chỉ có nam giới (XY) có NST Y**, nữ giới (XX) hoàn toàn không có NST Y.",
        "**Bước 2 — Suy ra đường đi của gene trên vùng không tương đồng của Y**: Người bố (`XY`) chắc chắn truyền NST Y cho **100% con trai** của mình → tính trạng truyền thẳng từ ông nội → bố → tất cả con trai."
      ],
      wrongReasons: {
        0: "**Di truyền chéo** là đặc trưng của gene nằm trên vùng không tương đồng của **NST X**, không phải Y.",
        2: "Giới **XX không hề có NST Y** nên tính trạng trên vùng không tương đồng của Y không bao giờ biểu hiện ở nữ giới XX.",
        3: "Chỉ gene nằm trên **NST thường** mới luôn cho lai thuận = lai nghịch; gene trên Y luôn gắn chặt với giới đực nên không có chuyện lai thuận nghịch như NST thường."
      }
    },
    "bm-25": {
      concept: "Khi làm thí nghiệm chưa biết gene nằm trên NST thường, tế bào chất hay NST X, các nhà di truyền dùng phép cặp bài trùng **Lai thuận & Lai nghịch** để phân loại.",
      steps: [
        "**Bước 1 — So sánh 3 vị trí gene bằng lai thuận – nghịch**:",
        "• Trên **NST thường**: Lai thuận = Lai nghịch, tỉ lệ 2 giới giống nhau.",
        "• Trong **tế bào chất (ngoài nhân)**: Con luôn giống **100% mẹ** (theo dòng mẹ).",
        "• Trên **NST X**: **Lai thuận ≠ Lai nghịch** VÀ kiểu hình **phân bố không đều giữa 2 giới** (do xuất hiện di truyền chéo)."
      ],
      wrongReasons: {
        0: "Con F1 luôn **100% giống mẹ** ở cả lai thuận & nghịch là dấu hiệu của **di truyền ngoài nhân (tế bào chất: ti thể/lục lạp)**, không phải NST X.",
        1: "Lai thuận = lai nghịch là dấu hiệu của gene nằm trên **NST thường**.",
        3: "Tỉ lệ `9 : 3 : 3 : 1` ở đời con chỉ cho thấy **2 cặp gene phân li độc lập**, chưa chứng minh gene nằm trên X."
      }
    },
    "bm-26": {
      concept: "Bẫy cực nhiều bạn dính ở câu hỏi xác suất sinh con theo giới tính: Phải đọc thật kỹ câu hỏi là **'sinh một người con trai bị bệnh'** (tính trên TỔNG 4 KHẢ NĂNG) hay **'trong số con trai, tỉ lệ bị bệnh'** (chỉ tính trong nhóm con trai)!",
      steps: [
        "**Bước 1 — Viết phép lai đầy đủ**: Mẹ `X^H X^h` (cho `1/2 X^H : 1/2 X^h`) × Bố `X^H Y` (cho `1/2 X^H : 1/2 Y`).",
        "**Bước 2 — Liệt kê 4 khả năng sinh con (mỗi ô `1/4 = 25%`)**:",
        "• `1/4 X^H X^H` (con gái bình thường)",
        "• `1/4 X^H X^h` (con gái bình thường mang gene bệnh)",
        "• `1/4 X^H Y` (con trai bình thường)",
        "• **`1/4 X^h Y` (con trai bị bệnh máu khó đông)**",
        "**Bước 3 — Tính xác suất**: Đề hỏi *'xác suất sinh một người con trai bị bệnh'* = chọn đúng ô `X^h Y` trong cả 4 ô = `1/2 (lấy trứng X^h) × 1/2 (lấy tinh trùng Y)` = **`1/4 (25%)`**."
      ],
      wrongReasons: {
        0: "**`1/2 (50%)`** là xác suất bị bệnh **NẾU ĐÃ BIẾT CHẮC ĐỨA BÉ LÀ CON TRAI** (*'trong số con trai'* hoặc *'biết rằng họ sinh con trai, xác suất bị bệnh là...'*). Ở đây họ chưa sinh (cần tính gộp cả xác suất sinh ra giới tính trai `1/2` nữa): `1/2 (ra con trai) × 1/2 (nhận X^h từ mẹ) = 1/4 (25%)`!",
        2: "`1/8 (12,5%)` là thừa thêm 1 lần nhân `1/2` không cần thiết (kiểu gene của mẹ đề đã cho sẵn 100% là dị hợp `X^H X^h` rồi, không cần nhân xác suất tìm mẹ nữa).",
        3: "`0%` chỉ đúng nếu mẹ là đồng hợp trội `X^H X^H`, nhưng ở đây mẹ mang allele lặn `X^h` nên truyền `X^h` cho con trai gây bệnh được."
      }
    },
    "bm-27": {
      concept: "Vì NST X lớn mang nhiều gene, còn NST Y nhỏ không mang các allele tương ứng ở vùng không tương đồng, nên **con trai chỉ có 1 bản sao của gene đó**.",
      steps: [
        "**Bước 1 — So sánh điều kiện để bị bệnh giữa Nam và Nữ**:",
        "• **Nữ (`XX`)** có 2 NST X: Nếu lỡ dính 1 allele lặn `X^a` thì chiếc kia có `X^A` khỏe mạnh cứu ngay (`X^A X^a` vẫn bình thường). Muốn bị bệnh nữ phải xui tới mức nhận cả 2 `X^a` (`X^a X^a`, xác suất thấp).",
        "• **Nam (`XY`)** chỉ có **1 NST X**: Chỉ cần mẹ truyền cho **1 allele lặn `X^a`** là có kiểu gene `X^a Y`, không có allele trội trên Y che chắn → **biểu hiện bệnh ngay lập tức**!"
      ],
      wrongReasons: {
        1: "Ngược sinh học! Nam giới là `XY` nên chỉ có **1 NST X**, nữ giới `XX` mới có 2 NST X.",
        2: "Allele trên **NST X không bao giờ truyền từ bố sang con trai**! Bố luôn truyền NST **Y** cho con trai và truyền NST **X** cho con gái.",
        3: "Nữ giới có tận **2 NST X (`XX`)**, không phải không có NST X."
      }
    },
    "bm-28": {
      concept: "Trong chăn nuôi (ví dụ nuôi gà đẻ trứng, nuôi tằm lấy kén tơ), 1 giới đem lại giá trị kinh tế vượt trội nên bà con cần **lọc sớm đực/cái ngay từ trứng hoặc lúc mới nở**.",
      steps: [
        "**Bước 1 — Cơ chế ứng dụng**: Gắn các tính trạng dễ nhìn (màu lông vằn, màu vỏ trứng) nằm trên NST giới tính (`Z` ở gà/tằm) qua phép lai chéo giới tính.",
        "**Bước 2 — Hiệu quả thực tế**: Nhờ màu lông con trống khác màu lông con mái ngay lúc mới nở (hoặc màu vỏ trứng tằm), người nuôi phân loại được giới tính từ rất sớm để tối ưu năng suất."
      ],
      wrongReasons: {
        0: "Di truyền liên kết giới tính là quy luật phân bố gene tự nhiên, **không hề làm tăng tốc độ đột biến gene**.",
        1: "Mọi cá thể bình thường đều bắt buộc có cặp NST giới tính (`XX/XY` hoặc `ZZ/ZW`) mới phát triển và sống bình thường.",
        3: "Các NST thường vẫn phân li độc lập bình thường, không liên quan gì đến việc 'xóa bỏ' chúng."
      }
    },
    "bm-29": {
      concept: "**CẨN THẬN BẪY NGƯỢC GIỚI TÍNH Ở GÀ/CHIM!** Người/Ruồi thì cái `XX`, đực `XY`. Nhưng **Gà/Chim/Bướm** thì **ĐỰC là `ZZ`, CÁI là `ZW`**!",
      steps: [
        "**Bước 1 — Đặt mục tiêu**: Muốn **con trống (`ZZ`)** có 1 màu và **con mái (`ZW`)** có 1 màu khác hẳn nhau lúc mới nở (100% tách biệt).",
        "**Bước 2 — Suy luận đường truyền `Z`**: Mọi con mái (`ZW`) đều nhận **`Z` từ bố** và **`W` từ mẹ**. Vậy muốn mọi con mái đều lông **KHÔNG vằn (`Z^b W`)** thì **bố phải là `Z^b Z^b` (không vằn)**!",
        "**Bước 3 — Suy tiếp mẹ**: Muốn con trống (`ZZ`) khác con mái thì trống phải là lông **vằn (`Z^B Z^b`)**. Vì bố chỉ cho `Z^b`, nên **mẹ bắt buộc phải cho `Z^B` → mẹ là `Z^B W` (lông vằn)**.",
        "**Bước 4 — Kiểm tra phép lai `♂ Z^b Z^b × ♀ Z^B W`**: F1 ra `50% Z^B Z^b` (100% trống lông vằn) và `50% Z^b W` (100% mái lông không vằn) → chuẩn xác 100%!"
      ],
      wrongReasons: {
        0: "**BẪY NẶNG!** `♂ Z^B Z^B × ♀ Z^b W` cho F1 gồm `1/2 Z^B Z^b` (trống vằn) và `1/2 Z^B W` (mái cũng vằn!) → **100% cả trống lẫn mái đều lông vằn**, không phân biệt được giới tính!",
        1: "`♂ Z^b Z^b × ♀ Z^b W` cho **100% con đẻ ra đều không vằn**, không tách được trống/mái.",
        2: "`♂ Z^B Z^b × ♀ Z^B W` cho F1: `1 Z^B Z^B` (trống vằn), `1 Z^B Z^b` (trống vằn), `1 Z^B W` (**mái cũng vằn!**), `1 Z^b W` (mái không vằn) → có con mái giống hệt màu con trống nên không phân biệt sạch được!"
      }
    },
    "bm-30": {
      concept: "Công thức đếm số kiểu gene của gene có `k` allele nằm trên **vùng không tương đồng của NST X**: Giới `XX` chọn 2 trong `k` (kể cả giống nhau) = `k(k+1)/2`; Giới `XY` chỉ gắn 1 allele vào `X` + chữ `Y` = `k` kiểu gene.",
      steps: [
        "**Bước 1 — Liệt kê ở giới CÁI (`XX`)** với 2 allele `A, a`: `X^A X^A`, `X^A X^a`, `X^a X^a` → có **3 kiểu gene**.",
        "**Bước 2 — Liệt kê ở giới ĐỰC (`XY`)** với 2 allele `A, a`: `X^A Y`, `X^a Y` → có **2 kiểu gene**.",
        "**Bước 3 — Cộng cả hai giới**: **`3 + 2 = 5 kiểu gene`**."
      ],
      wrongReasons: {
        0: "`3 kiểu gene` chỉ mới đếm **trên NST thường** (`AA, Aa, aa`) hoặc mới đếm **riêng ở giới cái `XX`**, quên cộng thêm 2 kiểu gene `X^A Y, X^a Y` của giới đực!",
        2: "`4 kiểu gene` là thiếu mất 1 kiểu (ở cái có 3, đực có 2 nên tổng phải 5).",
        3: "`6 kiểu gene` thường do bạn đếm nhầm thêm `Y^A` hoặc `Y^a` (nhưng đề ghi rõ gene nằm trên **vùng KHÔNG tương đồng của X**, tức là trên Y **không có gene này**!)."
      }
    },
    "bm-31": {
      concept: "Mỗi NST mang rất nhiều gene đi chung với nhau tạo thành **1 nhóm gene liên kết**. NST thường tồn tại thành từng cặp tương đồng giống nhau (`2n`), nên các gene trên cặp tương đồng ấy cùng thuộc 1 nhóm liên kết → số nhóm = **`n`** (bộ đơn bội)!",
      steps: [
        "**Bước 1 — Công thức**: Số nhóm gene liên kết tối đa của 1 loài = **`n`** (bằng một nửa bộ lưỡng bội `2n`).",
        "**Bước 2 — Thay số**: Ruồi giấm có `2n = 8` → `n = 8 / 2` = **`4 nhóm`**."
      ],
      wrongReasons: {
        1: "**BẪY KINH ĐIỂN!** `8` là số NST trong bộ **lưỡng bội `2n`** (gồm 4 cặp giống nhau từng đôi một). Số nhóm gene liên kết bằng bộ **đơn bội `n = 4`**, KHÔNG phải `2n = 8`!",
        2: "`16` (= `2 × 2n`) lại nhân đôi `2n` lên, sai hoàn toàn công thức `n`.",
        3: "`2` (= `n/2`) chia thêm 2 một lần nữa nên bị thiếu."
      }
    },
    "bm-32": {
      concept: "**ĐẶC SẢN CỦA RUỒI GIẤM (cần học thuộc lòng để tránh mất điểm oan!)**: Ở ruồi giấm, **CON ĐỰC liên kết gene HOÀN TOÀN** (không xảy ra hoán vị gene ở ruồi đực), **CHỈ CON CÁI mới hoán vị gene**!",
      steps: [
        "**Bước 1 — Xác định giao tử của ruồi ĐỰC `BV/bv`**: Vì là ruồi **ĐỰC** nên **KHÔNG có hoán vị** (`f = 0%`). Hai chữ trên thanh trên (`BV`) đi nguyên về 1 giao tử, hai chữ thanh dưới (`bv`) đi nguyên về 1 giao tử → chỉ tạo **2 loại giao tử bằng nhau**: `1/2 BV : 1/2 bv`.",
        "**Bước 2 — Phối với ruồi cái `bv/bv`** (chỉ tạo `100% bv`):",
        "• `1/2 BV × 1 bv` → `1/2 BV/bv` (thân xám, cánh dài).",
        "• `1/2 bv × 1 bv` → `1/2 bv/bv` (thân đen, cánh cụt).",
        "**Bước 3 — Chốt tỉ lệ**: **`1 xám, dài : 1 đen, cụt`**."
      ],
      wrongReasons: {
        0: "`1 : 1 : 1 : 1` chỉ xảy ra nếu 2 cặp gene **phân li độc lập** (nằm trên 2 cặp NST khác nhau) hoặc hoán vị `f = 50%`. Ở đây chúng nằm **cùng 1 NST** và là **ruồi đực** nên liên kết hoàn toàn!",
        1: "`41,5% : 41,5% : 8,5% : 8,5%` là kết quả khi đem **ruồi CÁI F1 (`BV/bv`)** đi lai phân tích (cái mới có hoán vị `f = 17%`), còn đề hỏi **ruồi ĐỰC F1**!",
        3: "`3 : 1` là tỉ lệ khi tự thụ phấn/giao phối **2 cá thể dị hợp 1 cặp (`Aa × Aa`)** hoặc liên kết hoàn toàn `BV/bv × BV/bv`, KHÔNG phải lai phân tích `× bv/bv`!"
      }
    },
    "bm-33": {
      concept: "Một cặp NST kép tương đồng gồm 2 chiếc (1 chiếc của bố, 1 chiếc của mẹ), mỗi chiếc lại nhân đôi thành 2 **chromatid chị em** y hệt nhau (tổng cộng có **4 chromatid**).",
      steps: [
        "**Bước 1 — Tại sao không trao đổi giữa 2 chromatid chị em?**: 2 chromatid chị em trong cùng 1 chiếc có trình tự allele **giống hệt nhau**, có đổi chỗ thì `AB` đổi với `AB` vẫn là `AB`, không tạo được tổ hợp mới!",
        "**Bước 2 — Điều kiện tạo hoán vị**: Phải là trao đổi chéo giữa **2 chromatid KHÁC NGUỒN GỐC** (1 sợi từ chiếc mang `AB`, 1 sợi từ chiếc mang `ab`) vào **kì đầu giảm phân I** (lúc các NST kép tương đồng áp sát tiếp hợp với nhau)."
      ],
      wrongReasons: {
        0: "Có 2 cái sai liền ở câu này: thứ nhất là **chromatid chị em** giống hệt nhau nên đổi chỗ không tạo ra hoán vị mới; thứ hai là hoán vị diễn ra ở **giảm phân I**, không phải nguyên phân!",
        1: "**mRNA** là sản phẩm phiên mã để dịch mã tạo protein, không tham gia trao đổi đoạn NST tạo hoán vị gene.",
        2: "NST thuộc **hai cặp KHÔNG tương đồng** mà trao đổi đoạn cho nhau thì là **đột biến chuyển đoạn** (bất thường/bệnh lý), chứ không phải hoán vị gene bình thường ở kì đầu giảm phân I!"
      }
    },
    "bm-34": {
      concept: "Vì sao tần số hoán vị `f` không bao giờ lên tới `100%`? Hãy tưởng tượng 1 cặp gồm 4 sợi (chromatid): `AB` — `AB` — `ab` — `ab`. Mỗi lần trao đổi chéo chỉ cắt nối **2 sợi giữa** (`AB` và `ab`), còn 2 sợi rìa luôn giữ nguyên!",
      steps: [
        "**Bước 1 — Tính giới hạn dưới**: Khi các gene nằm quá sát nhau và liên kết hoàn toàn không đổi chỗ → không có giao tử hoán vị → `f = 0%`.",
        "**Bước 2 — Tính giới hạn trên**: Nếu **100% tế bào** đều xảy ra trao đổi chéo giữa 2 trong 4 chromatid thì trong 4 giao tử tạo ra có: 2 giao tử giữ nguyên (`AB, ab`) và 2 giao tử đổi chỗ (`Ab, aB`) → giao tử hoán vị tối đa là `2/4 = 50%`.",
        "**Bước 3 — Kết luận**: Luôn luôn thỏa mãn **`0% ≤ f ≤ 50%`**."
      ],
      wrongReasons: {
        0: "**BẪY NẶNG!** `f` không bao giờ vượt quá `50%` được vì tối đa chỉ có 2/4 sợi chromatid trao đổi chéo (trường hợp hiếm 2 trao đổi chéo kép càng làm `f` nhỏ hơn nữa chứ không lên tới 100%).",
        1: "`f` phụ thuộc vào **khoảng cách giữa 2 gene** trên NST (gene xa nhau thì `f` lớn, gần nhau thì `f` nhỏ), không cố định bằng 25%.",
        2: "Ngược hoàn toàn! Vùng từ `50%` đến `100%` không bao giờ tồn tại với tần số hoán vị gene `f`."
      }
    },
    "bm-35": {
      concept: "**QUY TẮC VÀNG ĐỌC TỬ SỐ GIAO TỬ**: Viết kiểu gene dạng gạch ngang `Trên / Dưới`: **2 giao tử nằm nguyên trên/dưới là Giao tử LIÊN KẾT** (`(1 - f)/2`, luôn **≥ 25%**); **2 giao tử chéo nhau là Giao tử HOÁN VỊ** (`f/2`, luôn **≤ 25%**).",
      steps: [
        "**Bước 1 — Nhìn thật kỹ đề viết `Ab/aB` (dị hợp CHÉO)**:",
        "• Trên thanh thứ nhất có `Ab`, thanh thứ hai có `aB` → vậy **`Ab` và `aB` mới là giao tử LIÊN KẾT**!",
        "• Đổi chéo qua lại mới ra **`AB` và `ab` → đây là giao tử HOÁN VỊ**!",
        "**Bước 2 — Tính tỉ lệ với `f = 20%`**:",
        "• Mỗi giao tử **LIÊN KẾT** (`Ab = aB`) = `(100% - 20%) / 2` = **`40%`**.",
        "• Mỗi giao tử **HOÁN VỊ** (`AB = ab`) = `20% / 2` = **`10%`**.",
        "**Bước 3 — Chốt**: **`40% Ab : 40% aB : 10% AB : 10% ab`**."
      ],
      wrongReasons: {
        0: "**BẪY ĐẢO NGƯỢC CỰC NGUY HIỂM!** `40% AB : 40% ab : 10% Ab : 10% aB` chỉ đúng nếu kiểu gene là dị hợp **ĐỀU (`AB/ab`)**! Đề cho dị hợp **CHÉO (`Ab/aB`)**, nên `Ab` và `aB` phải chiếm **40%** mới đúng!",
        2: "`30% : 30% : 20% : 20%` là lấy nhầm `f/2 = 20%` (tức dùng `f = 40%`, không phải `f = 20%`). Với `f = 20%`, hoán vị mỗi loại chỉ bằng `20% / 2 = 10%`.",
        3: "`25% : 25% : 25% : 25%` chỉ xảy ra khi **phân li độc lập** hoặc **hoán vị với `f = 50%`**, còn ở đây `f = 20%`."
      }
    },
    "bm-36": {
      concept: "Trong phép **lai phân tích** (`AB/ab × ab/ab`), `ab/ab` chỉ cho 1 loại giao tử `ab`, nên **tỉ lệ 4 kiểu hình ở đời con chính là tỉ lệ 4 loại giao tử của cây đem lai**! Và **`1% hoán vị = 1 cM`**.",
      steps: [
        "**Bước 1 — Tính tổng số cá thể đời con**: `420 + 420 + 80 + 80 = 1000 cây`.",
        "**Bước 2 — Xác định 2 nhóm hoán vị (tái tổ hợp)**: 2 nhóm chiếm số lượng **NHỎ HƠN** luôn là nhóm hoán vị (`80 cao-trắng + 80 thấp-đỏ = 160 cây`).",
        "**Bước 3 — Tính `f` và đổi ra cM**: `f = 160 / 1000 = 0,16 = 16%`. Quy ước bản đồ di truyền `1% = 1 cM` → khoảng cách = **`16 cM`**."
      ],
      wrongReasons: {
        0: "**`8 cM`** bị chia đôi nhầm! `8%` (= `80/1000`) mới là tỉ lệ của **1** lớp giao tử hoán vị (`f/2`); tần số hoán vị `f` phải **CỘNG CẢ 2 LỚP NHỎ LẠI**: `8% + 8% = 16% = 16 cM`!",
        1: "`32 cM` là nhân đôi nhầm kết quả lên 2 lần (`16 × 2`), sai công thức.",
        3: "`42 cM` (= `420/1000`) là tỉ lệ của **1 lớp LIÊN KẾT** (nhóm chiếm số lượng lớn), không phải tần số hoán vị `f`."
      }
    },
    "bm-37": {
      concept: "**ĐẲNG THỨC VÀNG GIẢI NHANH HOÁN VỊ GENE (bắt buộc nhớ nếu muốn làm bài 5 giây!)**: Khi 2 bên bố mẹ đều **dị hợp 2 cặp** (`AB/ab × AB/ab` hoặc `Ab/aB × Ab/aB`, trội hoàn toàn), luôn luôn có: **`A_B_ = 0,5 + aabb`** và **`A_bb = aaB_ = 0,25 - aabb`**!",
      steps: [
        "**Bước 1 — Tìm tỉ lệ giao tử `ab` của mỗi bên (`AB/ab`, `f = 20%`)**: Vì đây là dị hợp ĐỀU (`AB/ab`), nên `ab` là **giao tử LIÊN KẾT**: `ab = (1 - 0,20) / 2 = 0,4` (hay `40%`).",
        "**Bước 2 — Tính tỉ lệ đồng hợp lặn `aabb` (`ab/ab`)**: Vì cả 2 giới đều hoán vị `20%`, nên `ab/ab = (giao tử ab bố) × (giao tử ab mẹ) = 0,4 × 0,4 = 0,16` (`16%`).",
        "**Bước 3 — Áp dụng Đẳng thức vàng**: `A_B_ = 0,50 + aabb = 0,50 + 0,16 = 0,66` = **`66%`**!"
      ],
      wrongReasons: {
        1: "**`56,25%`** (= `9/16`) là tỉ lệ `A_B_` khi 2 cặp gene **PHÂN LI ĐỘC LẬP** (`0,75 × 0,75 = 0,5625`). Ở đây 2 gene **nằm trên cùng 1 NST** và có liên kết (`f = 20%`), không phải PLĐL!",
        2: "**`54%`** (= `0,5 + 0,04`) chỉ ra khi `aabb = 0,04`, tức là bạn lấy nhầm `ab = 0,2` (giao tử hoán vị hoặc `f = 20%` nhân `0,2 × 0,2 = 0,04`). Thực ra ở `AB/ab`, `ab` là giao tử liên kết = `0,4`!",
        3: "**`75%`** là tỉ lệ `A_B_` khi **LIÊN KẾT HOÀN TOÀN (`f = 0%`)**: lúc đó `ab = 0,5 → aabb = 0,25 → A_B_ = 0,5 + 0,25 = 75%`. Ở đây có hoán vị `f = 20%` nên `A_B_` giảm xuống còn `66%`."
      }
    },
    "bm-38": {
      concept: "**BẪY KINH ĐIỂN SỐ 1 BÀI 11**: Hễ thấy chữ **'Ở ruồi giấm'** kèm phép lai có cả con đực và con cái, phải nhớ ngay: **Ruồi CÁI có hoán vị (`f = 20%`), Ruồi ĐỰC KHÔNG hoán vị (`f = 0%`)**!",
      steps: [
        "**Bước 1 — Tính giao tử `ab` bên ruồi CÁI (`♀ AB/ab`, `f = 20%`)**: `ab` là giao tử liên kết → `ab(cái) = (1 - 0,20) / 2 = 0,4`.",
        "**Bước 2 — Tính giao tử `ab` bên ruồi ĐỰC (`♂ AB/ab`, KHÔNG hoán vị)**: Ruồi đực chỉ tạo 2 loại giao tử bằng nhau `0,5 AB : 0,5 ab` → `ab(đực) = 0,5`!",
        "**Bước 3 — Nhân 2 bên ra `ab/ab`**: `ab/ab = ab(cái) × ab(đực) = 0,4 × 0,5 = 0,20` = **`20%`**."
      ],
      wrongReasons: {
        1: "**`16%`** (`0,4 × 0,4`) là bẫy do bạn tưởng **cả ruồi đực cũng hoán vị `20%`** giống ruồi cái! Nhớ: **Ruồi đực liên kết hoàn toàn (`ab = 0,5`)**, không phải `0,4`!",
        2: "**`25%`** (`0,5 × 0,5`) chỉ đúng nếu **cả hai con đều liên kết hoàn toàn** (`f = 0%`), nhưng ruồi cái có hoán vị `20%` nên `ab(cái) = 0,4`!",
        3: "**`10%`** (`0,2 × 0,5`) bị tính nhầm giao tử `ab` ở ruồi cái thành `0,2` (hoặc lấy `0,1 × 1`), trong khi `ab` của `AB/ab` là giao tử liên kết = `(1 - 0,2)/2 = 0,4`."
      }
    },
    "bm-39": {
      concept: "Phân biệt 2 mặt của cặp bài trùng Bài 11: **Liên kết gene** giúp **giữ nguyên bản gốc ổn định**; **Hoán vị gene** giúp **xào trộn tạo nhiều biến dị mới**.",
      steps: [
        "**Bước 1 — Hiểu 'liên kết hoàn toàn'**: Các gene quý nằm trên cùng 1 NST luôn đi kèm với nhau từ đời bố mẹ sang đời con, không bị tách rời.",
        "**Bước 2 — Kết luận ý nghĩa**: Giúp **hạn chế biến dị tổ hợp** (không làm xáo trộn lung tung), đảm bảo **di truyền bền vững từng nhóm tính trạng quý** cho sinh vật và chọn giống."
      ],
      wrongReasons: {
        0: "Tạo ra vô số biến dị tổ hợp là ý nghĩa của **phân li độc lập** và **hoán vị gene**, ngược lại với liên kết gene hoàn toàn (vốn làm giảm/hạn chế biến dị tổ hợp).",
        1: "Liên kết gene không thể xóa bỏ chọn lọc tự nhiên; mọi quần thể sinh vật vẫn chịu tác động của chọn lọc tự nhiên.",
        2: "Liên kết gene không làm thay đổi số lượng NST (`2n` giữ nguyên), chỉ đột biến số lượng NST (lệch bội, đa bội) mới làm thay đổi số NST."
      }
    },
    "bm-40": {
      concept: "**BẪY TẾ BÀO ĐƠN LẺ vs CẢ CƠ THỂ**: Một cơ thể có hàng triệu tế bào giảm phân → giao tử mới chia theo tần số `f` (kiểu `4:4:1:1`). Nhưng đề chỉ hỏi **CHỈ 1 TẾ BÀO SINH TINH** có xảy ra trao đổi chéo!",
      steps: [
        "**Bước 1 — Quan sát 1 tế bào sinh tinh `AB/ab` sau nhân đôi**: Có 4 chromatid: 2 sợi `AB` và 2 sợi `ab`.",
        "**Bước 2 — Cho xảy ra trao đổi chéo giữa 2 sợi giữa**: 4 sợi lúc này biến thành: **`AB` (giữ nguyên) — `Ab` (đổi) — `aB` (đổi) — `ab` (giữ nguyên)**.",
        "**Bước 3 — Kết thúc giảm phân tạo 4 tinh trùng**: 4 tinh trùng nhận đúng 4 sợi đó → tạo **4 loại giao tử với tỉ lệ `1 : 1 : 1 : 1`** (không liên quan gì đến `f`!)."
      ],
      wrongReasons: {
        0: "**`2 loại tỉ lệ 1 : 1`** chỉ đúng khi 1 tế bào sinh tinh `AB/ab` giảm phân **KHÔNG có trao đổi chéo** (tạo `2 AB : 2 ab = 1 : 1`). Ở đây đề nêu rõ **CÓ xảy ra trao đổi chéo**!",
        1: "**BẪY NẶNG!** `4 : 4 : 1 : 1` chỉ đúng khi xét **cả cơ thể (rất nhiều tế bào)** với tần số `f = 20%`. Trong **1 tế bào duy nhất** đã xảy ra trao đổi chéo thì chỉ có 4 tinh trùng chia đúng `1 : 1 : 1 : 1`!",
        3: "**Chỉ 1 loại giao tử duy nhất** là kết quả giảm phân của **1 tế bào sinh TRỨNG** (vì 1 tế bào sinh trứng chỉ tạo **1 trứng duy nhất** và 3 thể cực tiêu biến), còn đề hỏi **1 tế bào sinh TINH** (tạo 4 tinh trùng)."
      }
    }
  },
  tf: {
    "btf-01": {
      a: {
        explanation: "**ĐÚNG.** Vì 2 cặp gene (`A, a` và `B, b`) nằm trên 2 cặp NST tương đồng khác nhau nên phân li độc lập. `Aa` tạo `1/2 A : 1/2 a`; `Bb` tạo `1/2 B : 1/2 b` → nhân vào nhau tạo 4 loại giao tử: **`1/4 AB : 1/4 Ab : 1/4 aB : 1/4 ab`** (`1:1:1:1`).",
        trapNote: "Nếu bạn chọn SAI thì có lẽ bạn nhầm với trường hợp 2 gene nằm trên cùng 1 NST (liên kết gene chỉ cho 2 loại giao tử nếu không hoán vị)."
      },
      b: {
        explanation: "**SAI (BẪY KINH ĐIỂN!).** Khi `AaBb × AaBb`: Số loại kiểu hình = `2 × 2 = 4` (ĐÚNG), nhưng số loại KIỂU GENE = `3 × 3 = 9` loại (`1 AABB, 2 AABb, 2 AaBB, 4 AaBb, 1 AAbb, 2 Aabb, 1 aaBB, 2 aaBb, 1 aabb`) — **CHỈ CÓ 9 KIỂU GENE**, còn **16** là số **TỔ HỢP GIAO TỬ** (`4 × 4 = 16`), trong đó có những kiểu gene lặp lại giống nhau!",
        trapNote: "Bạn vừa dính bẫy kinh điển: nhầm lẫn giữa **'16 tổ hợp giao tử'** (`4×4`) với **'9 loại kiểu gene'** (`3×3`)!"
      },
      c: {
        explanation: "**ĐÚNG.** Lai phân tích `AaBb × aabb`: `AaBb` tạo 4 giao tử tỉ lệ `1:1:1:1`, `aabb` chỉ tạo 1 giao tử `ab` → Fa có **`1 AaBb : 1 Aabb : 1 aaBb : 1 aabb`** → tỉ lệ kiểu hình **`1 : 1 : 1 : 1`**.",
        trapNote: "Nếu chọn SAI thì có thể bạn nhầm sang tỉ lệ tự thụ phấn (`9:3:3:1`) hoặc lai 1 cặp (`1:1`)."
      },
      d: {
        explanation: "**ĐÚNG.** Trong F2 (`9:3:3:1`), nhóm cây vàng-trơn (`A_B_`) chiếm `9/16` tổng F2, còn cây vàng-trơn thuần chủng (`AABB`) chiếm `1/16` tổng F2. Khi chỉ lấy trong nhóm `A_B_`, tỉ lệ = `(1/16) : (9/16)` = **`1/9`**.",
        trapNote: "Bạn chọn SAI là do quên chia thu hẹp không gian mẫu cho `9/16` (nhầm lấy `1/16` tính trên toàn F2)."
      }
    },
    "btf-02": {
      a: {
        explanation: "**ĐÚNG.** Để 2 cây hoa trắng thuần chủng lai với nhau ra `F1 100% hoa đỏ` (cần cả `A` và `B`), mỗi cây trắng ở P phải giữ sẵn 1 trong 2 gene trội: một cây là **`AAbb`**, cây kia là **`aaBB`** → F1 nhận `Ab` từ bố và `aB` từ mẹ thành **`100% AaBb`** (đỏ).",
        trapNote: "Nếu bạn chọn SAI thì lưu ý: `AAbb` và `aaBB` đều thiếu 1 gene trội nên đều có màu hoa trắng thuần chủng, hợp lại đúng cho F1 `AaBb`."
      },
      b: {
        explanation: "**ĐÚNG.** Khi F1 (`AaBb`) tự thụ phấn (`AaBb × AaBb`), ta vẫn tách `16` tổ hợp: `9 A_B_` (có cả A và B → hoa đỏ), còn lại `3 A_bb + 3 aaB_ + 1 aabb = 7` phần thiếu ít nhất 1 trội → hoa trắng. Tỉ lệ = **`9 đỏ : 7 trắng`**.",
        trapNote: "Nếu chọn SAI, có lẽ bạn tưởng tương tác bổ sung không cho 16 tổ hợp hoặc nhầm sang tỉ lệ `9:3:3:1` của 2 tính trạng độc lập."
      },
      c: {
        explanation: "**SAI (BẪY!).** `AaBb × aabb` luôn ra 4 tổ hợp: `1 AaBb : 1 Aabb : 1 aaBb : 1 aabb`. Theo quy ước chỉ có `AaBb` ra hoa **đỏ (1 phần)**, còn cả 3 kiểu `Aabb, aaBb, aabb` đều thiếu A hoặc B nên ra hoa **trắng (3 phần)** → tỉ lệ đúng phải là **`1 hoa đỏ : 3 hoa trắng`**, không phải `1 : 1`!",
        trapNote: "Bạn đã bị bẫy phản xạ quen tay thấy chữ 'lai phân tích' là nghĩ ngay `1 : 1`. Cần viết đủ 4 tổ hợp của `AaBb × aabb` rồi đếm màu hoa!"
      },
      d: {
        explanation: "**ĐÚNG.** Bản chất của mọi tương tác giữa các gene không allele (như 9:7) là **sản phẩm protein/enzyme của các gene cùng phối hợp trong một chuỗi phản ứng** để tạo sắc tố đỏ (thiếu enzyme A hoặc enzyme B đều đứt chuỗi → hoa trắng).",
        trapNote: "Nếu chọn SAI có thể bạn nhầm giữa 'tương tác sản phẩm' với 'gene tự nối trực tiếp'."
      }
    },
    "btf-03": {
      a: {
        explanation: "**ĐÚNG.** Người bố bị mù màu có kiểu gene `X^m Y`. Khi sinh con gái (`XX`), bố **bắt buộc truyền NST `X^m`** cho con gái. Vì người phụ nữ này nhìn màu bình thường (phải có ít nhất 1 allele `X^M` từ mẹ), nên kiểu gene chắc chắn 100% là **`X^M X^m`**.",
        trapNote: "Nếu chọn SAI, bạn quên mất quy tắc vàng: mọi người con gái đều nhận 1 NST X nguyên vẹn từ bố!"
      },
      b: {
        explanation: "**ĐÚNG.** Đàn ông chỉ có 1 NST X và 1 NST Y (`XY`), mà anh ta nhìn màu bình thường nên trên chiếc X duy nhất phải mang allele trội `M` → **`X^M Y`**.",
        trapNote: "Nếu chọn SAI, lưu ý trên vùng không tương đồng của X, nam giới chỉ có 2 kiểu gene là `X^M Y` (bình thường) hoặc `X^m Y` (bệnh)."
      },
      c: {
        explanation: "**SAI!** Mẹ `X^M X^m` × Bố `X^M Y`: mọi **con gái (`XX`)** đều nhận **`X^M` từ bố**! Do `M` trội hoàn toàn so với `m`, nên dù nhận `X^M` hay `X^m` từ mẹ, **100% con gái đều nhìn màu bình thường** (`50% X^M X^M : 50% X^M X^m`), xác suất bị bệnh là **`0%`**!",
        trapNote: "Bạn chọn ĐÚNG tức là tính nhầm sang xác suất con gái **mang gene bệnh dị hợp (`X^M X^m`)** là 50%, hoặc nhầm sang xác suất của con trai (`50%` trong số con trai)!"
      },
      d: {
        explanation: "**ĐÚNG.** Phép lai `X^M X^m × X^M Y` cho 4 khả năng sinh con bằng nhau: `1/4 X^M X^M` : `1/4 X^M X^m` : `1/4 X^M Y` : **`1/4 X^m Y`**. Xác suất sinh đúng 1 người con trai bị mù màu (`X^m Y`) = **`1/4 = 25%`**.",
        trapNote: "Nếu chọn SAI, bạn có thể nhầm sang `50%` (đó là tính riêng *trong số những đứa con trai*, còn đây hỏi *sinh ra một đứa con trai bị mù màu* trong tổng số các lần sinh)."
      }
    },
    "btf-04": {
      a: {
        explanation: "**ĐÚNG.** Vì ở ruồi giấm, **giới ĐỰC liên kết gene hoàn toàn (`f = 0%`)** nên ruồi đực `BV/bv` chỉ tạo 2 giao tử `0,5 BV : 0,5 bv`. Lai với cái `bv/bv` (`1 bv`) → Fa thu được **`1 BV/bv (xám, dài) : 1 bv/bv (đen, cụt)`**.",
        trapNote: "Nếu chọn SAI thì bạn đang quên mất tính chất 'ruồi giấm đực không có hoán vị gene'."
      },
      b: {
        explanation: "**ĐÚNG.** Khoảng cách 2 gene là `17 cM` → tần số hoán vị ở ruồi **CÁI** là `f = 17%`. Hai giao tử hoán vị (`Bv` và `bV`) mỗi loại chiếm **`f/2 = 17% / 2 = 8,5%`**, lai với `1 bv` của đực → mỗi kiểu hình tái tổ hợp chiếm **`8,5%`**.",
        trapNote: "Nếu chọn SAI có thể bạn quên chia 2 (`f/2 = 8,5%`) hoặc nhầm với giao tử liên kết `(100% - 17%)/2 = 41,5%`."
      },
      c: {
        explanation: "**SAI (BẪY RUỒI ĐỰC CỰC HAY GẶP!).** Con cái `BV/bv` (`f = 17%`) tạo giao tử `bv = (1 - 0,17)/2 = 0,415` (`41,5%`) là đúng. NHƯNG **con đực `BV/bv` KHÔNG có hoán vị** nên giao tử `bv` của đực = **`0,5` (`50%`)**, không phải `41,5%`! Vậy `bv/bv = 41,5% × 50%` = **`20,75%`** (chứ không phải `17,2225%`)!",
        trapNote: "Bạn chọn ĐÚNG là đã bị sập bẫy lấy `0,415 × 0,415` như ở thực vật có hoán vị cả 2 giới! Gặp đề **ruồi giấm** phải khóa cứng **con đực `f = 0%`**!"
      },
      d: {
        explanation: "**ĐÚNG.** Theo Morgan, 2 gene nằm càng xa nhau trên NST thì xác suất trao đổi chéo giữa chúng càng cao (tần số hoán vị `f` càng lớn), nhưng tối đa chỉ đạt `50%` (vì trao đổi chéo chỉ xảy ra giữa 2 trong 4 chromatid của cặp tương đồng).",
        trapNote: "Nếu chọn SAI, cần nhớ giới hạn bất di bất dịch: `0% ≤ f ≤ 50%`."
      }
    },
    "btf-05": {
      a: {
        explanation: "**ĐÚNG.** Đề cho hoán vị xảy ra ở **cả 2 giới với tần số như nhau**, nên tỉ lệ giao tử `ab` ở 2 bên P bằng nhau. Ta có `ab/ab = (giao tử ab)² = 0,09` → lấy căn bậc hai: **`ab = √0,09 = 0,30` (`30%`)**.",
        trapNote: "Nếu chọn SAI có thể bạn quên khai căn `√0,09 = 0,3` hoặc chia đôi `0,09 / 2 = 0,045` (sai công thức!)."
      },
      b: {
        explanation: "**SAI (BẪY QUEN TAY!).** Vì giao tử `ab = 30% > 25%` nên `ab` là **giao tử LIÊN KẾT** (công thức `(1 - f)/2`), KHÔNG phải giao tử hoán vị! Ta giải ngược: `(1 - f)/2 = 0,30` → `1 - f = 0,60` → **`f = 40%`** (chứ không phải `30%`)!",
        trapNote: "Bạn chọn ĐÚNG là đã sập bẫy thấy số `0,3` tưởng ngay là `f = 30%`, hoặc dùng nhầm `f = 2 × ab` (chỉ áp dụng khi `ab < 25%`)!"
      },
      c: {
        explanation: "**ĐÚNG.** Áp dụng Đẳng thức vàng cho 2 bên dị hợp 2 cặp: **`A_B_ = 50% + aabb = 50% + 9% = 59%`**.",
        trapNote: "Nếu chọn SAI thì hãy thuộc ngay công thức thần tốc `A_B_ = 50% + aabb` để đỡ phải lập bảng 4×4 mất 5 phút mà dễ cộng nhầm!"
      },
      d: {
        explanation: "**ĐÚNG.** Áp dụng Đẳng thức vàng: **`A_bb = aaB_ = 25% - aabb = 25% - 9% = 16%`** mỗi loại (cộng 2 loại này lại thành `32%`).",
        trapNote: "Nếu chọn SAI: Kiểm tra thử cộng tổng 4 kiểu hình ở F1 xem đúng 100% không nhé: `59% (A_B_) + 16% (A_bb) + 16% (aaB_) + 9% (aabb) = 100%` — khớp chuẩn tuyệt đối!"
      }
    },
    "btf-06": {
      a: {
        explanation: "**ĐÚNG.** Cặp `(A, a)` nằm trên NST thường, cặp `(D, d)` nằm trên NST giới tính X — đây là **2 cặp NST khác nhau hoàn toàn** nên 2 cặp gene phân li độc lập, ta tách riêng từng cặp để nhân xác suất như quy luật Mendel.",
        trapNote: "Nếu chọn SAI có lẽ bạn tưởng có NST giới tính thì không tách cặp được. Thực ra 1 gene trên NST thường + 1 gene trên X vẫn phân li độc lập bình thường!"
      },
      b: {
        explanation: "**ĐÚNG.** Tách 2 cặp rồi nhân số kiểu gene: Cặp `Aa × Aa` cho **3 kiểu gene** (`AA, Aa, aa`); Cặp `X^D X^d × X^D Y` cho **4 kiểu gene** (`X^D X^D, X^D X^d, X^D Y, X^d Y`). Vậy tổng số kiểu gene tối đa = **`3 × 4 = 12 kiểu gene`**.",
        trapNote: "Nếu chọn SAI có thể bạn đếm nhầm số kiểu gene của `X^D X^d × X^D Y` thành 3 giống NST thường (`3×3 = 9`)!"
      },
      c: {
        explanation: "**ĐÚNG.** Tính tách cặp: Trong `Aa × Aa`, tỉ lệ thân đen `aa = 1/4`. Trong `X^D X^d × X^D Y`, tỉ lệ đực mắt trắng `X^d Y = 1/4`. Nhân 2 xác suất lại: `aa X^d Y = 1/4 × 1/4` = **`1/16` (`6,25%`)**.",
        trapNote: "Nếu chọn SAI có thể bạn quên tách từng cặp hoặc tính sai tỉ lệ `X^d Y` (mẹ cho `1/2 X^d`, bố cho `1/2 Y` → `1/4`)."
      },
      d: {
        explanation: "**SAI!** Con cái F1 luôn nhận **`X^D` từ ruồi bố (`X^D Y`)**. Vì `D` trội hoàn toàn (mắt đỏ), nên **100% ruồi cái F1 đều mắt ĐỎ** (`50% X^D X^D : 50% X^D X^d`), tỉ lệ ruồi cái mắt trắng bằng **`0%`**!",
        trapNote: "Bạn chọn ĐÚNG là đã bị nhầm với ruồi **đực** F1 (`1/2 X^D Y` đỏ : `1/2 X^d Y` trắng) hoặc tính mắt trắng chung cả đàn (`1/4 = 25%`) mà quên đề đang hỏi *'Trong số ruồi CÁI'*!"
      }
    }
  },
  sa: {
    "bsa-01": {
      concept: "Công thức bỏ túi khi các cặp gene phân li độc lập và trội hoàn toàn: **Số kiểu hình chung = tích số kiểu hình tạo ra ở từng cặp**.",
      steps: [
        "**Bước 1 — Tách cặp A (`Aa × Aa`)**: Cho `3/4 A_ : 1/4 aa` → có **2 kiểu hình**.",
        "**Bước 2 — Tách cặp B (`Bb × bb`)**: Cho `1/2 Bb : 1/2 bb` → có **2 kiểu hình**.",
        "**Bước 3 — Tách cặp D (`Dd × Dd`)**: Cho `3/4 D_ : 1/4 dd` → có **2 kiểu hình**.",
        "**Bước 4 — Nhân số kiểu hình của 3 cặp**: `2 × 2 × 2` = **`8` loại kiểu hình**."
      ],
      commonMistakes: "Học sinh hay nhầm qua câu hỏi **tính số KIỂU GENE** (`3 × 2 × 3 = 18`), hoặc lấy **cộng** (`2 + 2 + 2 = 6`) thay vì **nhân** (`2 × 2 × 2 = 8`)."
    },
    "bsa-02": {
      concept: "Trong phép **lai phân tích (`AaBb × aabb`)**, cây `aabb` chỉ tạo 1 loại giao tử `ab`, nên đời con có bao nhiêu loại giao tử từ `AaBb` thì ra đúng bấy nhiêu kiểu hình bằng nhau.",
      steps: [
        "**Bước 1 — Giao tử của `AaBb`**: Phân li độc lập tạo **4 loại giao tử bằng nhau**: `1/4 AB : 1/4 Ab : 1/4 aB : 1/4 ab`.",
        "**Bước 2 — Ghép với giao tử `ab` của `aabb`**: Tạo ra `1/4 AaBb : 1/4 Aabb : 1/4 aaBb : 1/4 aabb`.",
        "**Bước 3 — Đổi sang phần trăm**: Kiểu hình trội cả 2 tính trạng (`AaBb`) chiếm `1/4 = 0,25` = **`25%`**."
      ],
      commonMistakes: "Hay nhầm với phép tự thụ phấn `AaBb × AaBb` (ra `9/16 = 56,25%`), hoặc tính thiếu dẫn đến `50%` / `12,5%`."
    },
    "bsa-03": {
      concept: "Khi đề yêu cầu tính tỉ lệ **'TRONG SỐ CÁC CÂY HOA ĐỎ ở F2'**, ta không chia cho `16/16` (toàn F2) nữa mà phải lấy tỉ lệ cây thuần chủng chia cho **tổng nhóm hoa đỏ** (`9/16`).",
      steps: [
        "**Bước 1 — Tỉ lệ ở toàn bộ F2 (`AaBb × AaBb`)**: Nhóm hoa đỏ (`A_B_`) chiếm `9/16` F2 (gồm `1 AABB + 2 AABb + 2 AaBB + 4 AaBb`). Trong đó hoa đỏ thuần chủng `AABB` chỉ chiếm `1/16` F2.",
        "**Bước 2 — Thu hẹp không gian mẫu vào riêng nhóm hoa đỏ**: Tỉ lệ cần tìm = `(1/16) : (9/16) = 1/9`.",
        "**Bước 3 — Đổi ra % và làm tròn 1 chữ số thập phân**: `1 / 9 × 100% = 11,111...%` ≈ **`11,1%`** (nhập `11.1` hoặc `11,1`)."
      ],
      commonMistakes: "Lỗi sai kinh điển nhất là quên lọc nhóm hoa đỏ, lấy thẳng `1/16 = 6,25%`!"
    },
    "bsa-04": {
      concept: "Trong **tương tác cộng gộp** (chiều cao, cân nặng, màu da), chiều cao cây = **chiều cao gốc `aabb` + (số allele trội × lượng tăng mỗi allele)**.",
      steps: [
        "**Bước 1 — Đếm số allele trội tối đa**: Kiểu gene cây cao nhất `AABB` có **4 chữ hoa (`A, A, B, B`)** → có `4 allele trội`.",
        "**Bước 2 — Tính chiều cao tăng thêm**: `4 × 15 = 60 cm`.",
        "**Bước 3 — Cộng vào mức gốc (`100 cm`)**: `100 + 60` = **`160` cm**."
      ],
      commonMistakes: "Nhiều bạn nhìn 2 cặp gene tưởng cây cao nhất chỉ có **2 allele trội** nên tính `100 + 2 × 15 = 130 cm` (quên mất mỗi cặp có tận 2 chữ cái: `AA` là 2 trội, `BB` là 2 trội → tổng cộng 4 trội!)."
    },
    "bsa-05": {
      concept: "Viết đầy đủ cả 4 khả năng sinh con (2 gái + 2 trai) của bố mẹ để không bao giờ thiếu yếu tố giới tính `1/2`.",
      steps: [
        "**Bước 1 — Xác định giao tử**: Mẹ `X^H X^h` cho `1/2 X^H` và **`1/2 X^h`**; Bố `X^H Y` cho `1/2 X^H` và **`1/2 Y`**.",
        "**Bước 2 — Tìm đúng tổ hợp 'con trai bị bệnh (`X^h Y`)'**: Phải vừa nhận `X^h` của mẹ vừa nhận `Y` của bố → `1/2 × 1/2 = 1/4`.",
        "**Bước 3 — Đổi sang %**: `1/4 = 0,25` = **`25%`**."
      ],
      commonMistakes: "Rất hay ra nhầm **`50%`** vì quên rằng cặp vợ chồng có thể sinh con gái (1/2) hoặc con trai (1/2), nên `50%` chỉ là tỉ lệ bệnh *tính riêng trên đám con trai*, còn hỏi *xác suất sinh được con trai bị bệnh* là **`25%`**!"
    },
    "bsa-06": {
      concept: "Công thức tổng quát số kiểu gene tối đa cho 1 gene có **`k` allele** nằm trên vùng không tương đồng của NST X (hệ `XX–XY`): Giới cái `XX` = **`k(k + 1)/2`**, Giới đực `XY` = **`k`**.",
      steps: [
        "**Bước 1 — Tính số kiểu gene ở giới CÁI (`XX`)** với `k = 3`: `3 × (3 + 1) / 2 = 3 × 4 / 2` = **`6` kiểu gene** (3 đồng hợp + 3 dị hợp).",
        "**Bước 2 — Tính số kiểu gene ở giới ĐỰC (`XY`)** với `k = 3`: Mỗi allele gắn vào `X` đi cùng `Y` → có đúng **`3` kiểu gene** (`X^1 Y, X^2 Y, X^3 Y`).",
        "**Bước 3 — Cộng hai giới**: `6 + 3` = **`9` kiểu gene**."
      ],
      commonMistakes: "Thường hay quên tính giới đực (`XY`) nên chỉ ra **`6`** (áp dụng nhầm công thức NST thường), hoặc nhớ nhầm công thức thành `3 + 3 = 6`."
    },
    "bsa-07": {
      concept: "Trong **lai phân tích (`AB/ab × ab/ab`)**, 2 lớp có số cá thể **NHỎ HƠN** luôn tương ứng với **2 loại giao tử HOÁN VỊ**. Chỉ cần cộng 2 lớp nhỏ rồi chia tổng số cá thể!",
      steps: [
        "**Bước 1 — Kiểm tra tổng số cá thể**: `410 + 410 + 90 + 90 = 1000` cá thể.",
        "**Bước 2 — Cộng 2 lớp tái tổ hợp (nhỏ hơn)**: `90 (A_bb) + 90 (aaB_) = 180` cá thể.",
        "**Bước 3 — Tính `f` (%)**: `f = (180 / 1000) × 100%` = **`18%`**."
      ],
      commonMistakes: "Hay quên cộng đủ cả 2 lớp nhỏ, chỉ lấy `90 / 1000 = 9%` (đó mới là `f/2`!), hoặc chia nhầm cho `410 + 410 = 820` thay vì chia cho tổng `1000`."
    },
    "bsa-08": {
      concept: "Trước khi bấm máy tính câu hoán vị gene, **NHÌN KỸ GẠCH PHÂN SỐ TRONG KIỂU GENE**: `Ab/aB` là dị hợp **CHÉO** (`Ab` và `aB` liên kết; `AB` và `ab` hoán vị)!",
      steps: [
        "**Bước 1 — Xác định `ab` thuộc loại giao tử nào**: Trong `Ab/aB`, 2 allele `a` và `b` nằm trên 2 thanh khác nhau → `ab` phải trao đổi chéo mới gặp nhau được → **`ab` là giao tử HOÁN VỊ**.",
        "**Bước 2 — Áp dụng công thức giao tử hoán vị**: `ab = f / 2 = 30% / 2` = **`15%`**."
      ],
      commonMistakes: "Lỗi sai phổ biến nhất: đọc lướt tưởng `Ab/aB` giống `AB/ab` nên dùng công thức liên kết `(100% - 30%)/2 = 35%` — **SAI NGAY** vì gạch ngang tách riêng `Ab` với `aB`!"
    },
    "bsa-09": {
      concept: "Dùng **Đẳng thức vàng**: `A_B_ = 50% + aabb` (với `aabb = giao tử ab(bố) × giao tử ab(mẹ)`).",
      steps: [
        "**Bước 1 — Tính tỉ lệ giao tử `ab` của cơ thể `AB/ab` (`f = 40%`)**: Vì `AB/ab` là dị hợp ĐỀU nên `ab` là giao tử LIÊN KẾT → `ab = (1 - 0,40) / 2 = 0,30` (`30%`).",
        "**Bước 2 — Tính tỉ lệ `aabb` (`ab/ab`)**: Hoán vị xảy ra ở cả 2 giới với `f = 40%` → `aabb = 0,30 × 0,30 = 0,09` (`9%`).",
        "**Bước 3 — Áp dụng công thức `A_B_ = 50% + aabb`**: `A_B_ = 50% + 9%` = **`59%`**."
      ],
      commonMistakes: "Lỗi thường gặp: (1) Lấy nhầm `ab = 0,40` hoặc `0,20` (vì quên công thức `(1-f)/2`); (2) Quên đây là phép lai 2 bên dị hợp rồi tưởng `f = 40%` thì `A_B_ = 60%`."
    },
    "bsa-10": {
      concept: "Kết hợp 2 mẹo cực mạnh: **Ruồi giấm ĐỰC không hoán vị (`ab(đực) = 0,5`)** + **Đẳng thức vàng `A_bb = 25% - aabb`**!",
      steps: [
        "**Bước 1 — Tìm giao tử `ab` ở ruồi CÁI (`♀ AB/ab`, `f = 24%`)**: `ab(cái) = (1 - 0,24) / 2 = 0,38` (`38%`).",
        "**Bước 2 — Tìm giao tử `ab` ở ruồi ĐỰC (`♂ AB/ab`, KHÔNG hoán vị)**: `ab(đực) = 0,50` (`50%`).",
        "**Bước 3 — Tính `aabb` ở F1**: `aabb = 0,38 × 0,50 = 0,19` (`19%`).",
        "**Bước 4 — Áp dụng đẳng thức `A_bb = 25% - aabb`**: `A_bb = 25% - 19%` = **`6%`**."
      ],
      commonMistakes: "Sai do quên ruồi giấm đực không hoán vị nên tính `aabb = 0,38 × 0,38 = 14,44%` → ra sai `10,56%`! Hoặc tính ra `aabb = 19%` rồi bấm nhầm cộng/trừ `50%` thay vì `25%`."
    }
  }
};
