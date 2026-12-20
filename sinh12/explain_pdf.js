// Giải thích chi tiết từng bước & chẩn đoán đáp án sai cho toàn bộ 121 câu Đề cương PDF
window.BIO12_EXPLAIN_PDF = {
  mc: {
    // ======================== CHỦ ĐỀ 1 (42 CÂU) ========================
    "pdf_mc1": {
      concept: "**Gene phân mảnh** (có ở sinh vật nhân thực) giống một bài báo bị xen kẽ đoạn quảng cáo: phần **exon** là nội dung chính (mã hóa amino acid), phần **intron** là quảng cáo thừa (bị cắt bỏ trước khi dịch mã).",
      steps: [
        "**Bước 1 — Nhớ 2 thuật ngữ đối lập**: **Exon** = đoạn **mã hóa** amino acid (được giữ lại). **Intron** = đoạn **không mã hóa** (bị cắt bỏ khỏi tiền mRNA).",
        "**Bước 2 — Ghép vào khái niệm gene phân mảnh**: Vùng mã hóa của gene phân mảnh gồm các đoạn **exon xen kẽ với các đoạn intron**."
      ],
      wrongReasons: {
        0: "Vùng mã hóa liên tục **không có intron** là đặc điểm của **gene không phân mảnh** (gặp ở vi khuẩn/sinh vật nhân sơ), ngược với gene phân mảnh.",
        2: "Mọi gene điển hình dù phân mảnh hay không đều **phải có** vùng điều hòa ở đầu và vùng kết thúc ở cuối để tế bào biết chỗ bắt đầu và dừng phiên mã.",
        3: "Vi khuẩn là sinh vật nhân sơ nên mang **gene không phân mảnh**; gene phân mảnh phổ biến ở **sinh vật nhân thực**."
      }
    },
    "pdf_mc2": {
      concept: "Mẹo nhớ không bao giờ lộn: **In**tron = ở lại **trong** nhân bị cắt bỏ (không mã hóa); **Ex**on = **Ex**port xuất ra ngoài dịch mã (mã hóa amino acid).",
      steps: [
        "**Bước 1 — Đọc từ khóa**: Trình tự nằm trong vùng mã hóa nhưng **KHÔNG mã hóa amino acid**.",
        "**Bước 2 — Chốt thuật ngữ**: Đó chính là **đoạn intron**."
      ],
      wrongReasons: {
        1: "**Exon** là đoạn **CÓ mã hóa** amino acid (được giữ lại trong mRNA trưởng thành), ngược lại với yêu cầu 'không mã hóa'.",
        2: "**Gene phân mảnh** là tên gọi của **cả cái gene** có exon xen kẽ intron, không phải tên riêng của đoạn không mã hóa.",
        3: "**Gene không phân mảnh** là gene mà vùng mã hóa liên tục toàn exon, không chứa đoạn intron nào."
      }
    },
    "pdf_mc4": {
      concept: "Một **gene điển hình** giống một bài văn gồm 3 phần nối tiếp theo chiều `3' → 5'` trên mạch khuôn: Mở bài (**vùng điều hòa**) → Thân bài (**vùng mã hóa**) → Kết bài (**vùng kết thúc**).",
      steps: [
        "**Bước 1 — Liệt kê đủ 3 vùng chuẩn SGK**: Vùng điều hòa (chứa promoter khởi động phiên mã) + Vùng mã hóa (mang thông tin làm protein/RNA) + Vùng kết thúc (dừng phiên mã).",
        "**Bước 2 — Chọn đáp án**: Vùng điều hòa, vùng mã hóa và vùng kết thúc."
      ],
      wrongReasons: {
        1: "Không có khái niệm 'vùng cấu trúc' trong 3 phần của một gene điển hình (vùng đầu tiên phải là **vùng điều hòa**).",
        2: "'Vùng khởi động, vùng vận hành và vùng cấu trúc' là cấu trúc của một **Operon Lac** (gồm nhiều gene ở vi khuẩn), KHÔNG phải cấu trúc của 1 gene đơn lẻ.",
        3: "Vùng khởi động (promoter) chỉ là một phần nằm trong **vùng điều hòa** chứ chưa đầy đủ tên chuẩn của vùng đầu tiên."
      }
    },
    "pdf_mc5": {
      concept: "Phân loại gene có 2 cách chia hay bị hỏi lẫn: Chia theo **cấu trúc vùng mã hóa** → phân mảnh / không phân mảnh. Chia theo **chức năng sản phẩm** → gene cấu trúc / gene điều hòa.",
      steps: [
        "**Bước 1 — Xem bản chất 2 loại gene**: **Gene cấu trúc** tạo sản phẩm làm gạch xây/enzyme cho tế bào; **Gene điều hòa** tạo sản phẩm đi điều khiển mức độ hoạt động của gene khác.",
        "**Bước 2 — Kết luận tiêu chí phân loại**: Dựa hoàn toàn vào **chức năng sản phẩm của gene**."
      ],
      wrongReasons: {
        1: "Kiểu hình bên ngoài phụ thuộc cả gene và môi trường, không phải tiêu chí chia 2 nhóm gene cấu trúc vs điều hòa.",
        2: "'Kiểu tác động của gene' (trội/lặn, cộng gộp, át chế...) là cách tương tác tạo tính trạng, không phải cách phân loại cấu trúc vs điều hòa.",
        3: "Dựa vào **cấu trúc** (có intron hay không) người ta chia thành **gene phân mảnh** và **gene không phân mảnh**, KHÔNG phải gene cấu trúc và gene điều hòa!"
      }
    },
    "pdf_mc6": {
      concept: "Tên gọi nói lên tất cả: **vùng mã hóa** chứa các bộ ba mã di truyền trực tiếp quy định trình tự amino acid của phân tử protein.",
      steps: [
        "**Bước 1 — Xác định vai trò từng vùng**: Vùng điều hòa quyết định *lúc nào bật/tắt phiên mã*; Vùng kết thúc quyết định *chỗ dừng*; **Vùng mã hóa** quyết định *thứ tự amino acid tạo protein*.",
        "**Bước 2 — Chọn đáp án**: **Vùng mã hóa**."
      ],
      wrongReasons: {
        0: "Vùng Operator (vùng vận hành) chỉ có trong cấu trúc Operon ở vi khuẩn để protein ức chế bám vào khóa/mở phiên mã, không mã hóa amino acid của protein.",
        2: "Vùng kết thúc chỉ mang tín hiệu để enzyme RNA polymerase dừng phiên mã.",
        3: "Vùng điều hòa chỉ giúp enzyme nhận biết và điều khiển tốc độ phiên mã, bản thân nó không quy định trình tự amino acid."
      }
    },
    "pdf_mc7": {
      concept: "**Gene cấu trúc** = trực tiếp xây dựng & vận hành tế bào (protein cấu tạo, enzyme, vận chuyển...). **Gene điều hòa** = người quản lí (tạo protein kiểm soát việc bật/tắt các gene khác).",
      steps: [
        "**Bước 1 — Xác định vai trò của từng loại theo SGK**: Gene cấu trúc tạo ra protein tham gia cấu tạo hoặc xúc tác; Gene điều hòa tạo ra protein (như protein ức chế/hoạt hóa) kiểm soát hoạt động của các gene khác.",
        "**Bước 2 — Đối chiếu 4 phương án**: Đáp án đúng là phương án nêu rõ **gene cấu trúc mã hóa protein cấu tạo/xúc tác, còn gene điều hòa mã hóa protein kiểm soát hoạt động của gene khác**."
      ],
      wrongReasons: {
        0: "Cả sinh vật nhân sơ (như Operon Lac có gene điều hòa *lacI* và gene cấu trúc *lacZ, Y, A*) lẫn nhân thực đều có cả hai loại gene này.",
        1: "Sản phẩm của gene cấu trúc thường là **protein** (cũng có thể là rRNA, tRNA), còn gene điều hòa chủ yếu mã hóa **protein điều hòa**, không phải cứ chia cứng tRNA vs mRNA như vậy.",
        3: "Cả gene cấu trúc và gene điều hòa đều là những gene hoàn chỉnh nên **đều có đủ cả 3 vùng**: điều hòa, mã hóa và kết thúc."
      }
    },
    "pdf_mc8": {
      concept: "**Đột biến điểm** = đột biến nhỏ nhất ở mức độ gene, chỉ xảy ra tại **đúng 1 điểm = 1 cặp nucleotide** duy nhất.",
      steps: [
        "**Bước 1 — Tách nghĩa từ 'điểm'**: Giống một chấm nhỏ trên trang giấy, đột biến điểm chỉ liên quan đến **một cặp nucleotide** (mất 1 cặp, thêm 1 cặp hoặc thay thế 1 cặp).",
        "**Bước 2 — Chốt đáp án**: Chọn phương án **một cặp nucleotide**."
      ],
      wrongReasons: {
        1: "Biến đổi liên quan tới **một đoạn NST** (dài hàng chục tới hàng nghìn gene) là **đột biến cấu trúc nhiễm sắc thể**, không phải đột biến điểm.",
        2: "Biến đổi **số lượng NST** (như thể ba 2n+1, đa bội 3n, 4n) là **đột biến số lượng nhiễm sắc thể**.",
        3: "Biến đổi **nhiều cặp nu ở nhiều gene khác nhau** là nhiều đột biến chứ không còn gọi là một đột biến điểm."
      }
    },
    "pdf_mc9": {
      concept: "Phân biệt 2 mức: **1 hoặc một số cặp nucleotide** (nói chung) = **Đột biến gene**. Chỉ đúng **1 cặp nucleotide** = **Đột biến điểm**.",
      steps: [
        "**Bước 1 — Đọc kỹ cụm từ trong đề**: 'liên quan đến *một hay một số* cặp nucleotide'.",
        "**Bước 2 — Kết luận**: Khái niệm bao trùm cho cả một hay một số cặp nu là **đột biến gene**."
      ],
      wrongReasons: {
        0: "**Allele mới** là *kết quả/sản phẩm* do đột biến tạo ra, không phải tên gọi của sự biến đổi cấu trúc.",
        2: "**Đột biến điểm** chỉ giới hạn ở **đúng 1 cặp** nu; hễ có thêm chữ *'hay một số cặp'* thì phải chọn **đột biến gene**!",
        3: "**Thể đột biến** là **cơ thể sinh vật** mang gene đột biến đã biểu hiện thành kiểu hình."
      }
    },
    "pdf_mc10": {
      concept: "So ngay với Câu 9 vừa làm: hễ đề chỉ nói ngắn gọn liên quan đến **'một cặp nucleotide'** (không có chữ 'hay một số') → chọn **đột biến điểm**!",
      steps: [
        "**Bước 1 — Đọc từ khóa chốt**: 'liên quan đến *một* cặp nucleotide'.",
        "**Bước 2 — Chọn đáp án**: **Đột biến điểm**."
      ],
      wrongReasons: {
        0: "**Allele mới** là phiên bản gene mới sinh ra sau đột biến, không phải tên gọi quá trình biến đổi.",
        1: "Đột biến gene rộng hơn (gồm cả 1 cặp hoặc nhiều cặp); khi đề khoanh chính xác **1 cặp nucleotide** thì đáp án chuẩn nhất là **đột biến điểm**.",
        3: "**Thể đột biến** dùng để chỉ **cá thể sinh vật** đã biểu hiện kiểu hình đột biến."
      }
    },
    "pdf_mc11": {
      concept: "Nhớ điều kiện kép để được gọi là **THỂ ĐỘT BIẾN**: (1) Phải mang gene/NST đột biến VÀ (2) Đã **biểu hiện ra thành kiểu hình**! Ví dụ người mang `Aa` (mang allele lặn bệnh `a` nhưng bề ngoài bình thường) thì **CHƯA** gọi là thể đột biến.",
      steps: [
        "**Bước 1 — Đọc từ khóa**: '*Những cơ thể* mang gene đột biến *đã được biểu hiện ra thành kiểu hình*'.",
        "**Bước 2 — Kết luận**: Đó là định nghĩa chính xác của **thể đột biến**."
      ],
      wrongReasons: {
        0: "**Allele mới** là tên gọi của bản thân đoạn DNA bị biến đổi, không phải cá thể sinh vật.",
        1: "**Đột biến gene** là hiện tượng biến đổi cấu trúc phân tử DNA, không phải chỉ con vật/cái cây mang nó.",
        2: "**Đột biến điểm** chỉ là một dạng nhỏ của đột biến gene (biến đổi 1 cặp nu)."
      }
    },
    "pdf_mc12": {
      concept: "Mã di truyền đọc thành từng **nhóm 3 chữ (bộ ba)**: ví dụ `ABC DEF GHI`. Nếu mất 1 chữ ở đầu (`B` bị xóa), máy đọc dịch lại thành `ACD EFG HI...` → sai bét hết toàn bộ phần đuôi!",
      steps: [
        "**Bước 1 — So sánh 2 loại đột biến**: Thay thế 1 cặp nu thường chỉ đổi tối đa **1 bộ ba** (1 amino acid). Ngược lại, **mất (hoặc thêm) 1 cặp nu** ở đầu vùng mã hóa làm **dịch khung đọc (frameshift)**.",
        "**Bước 2 — Hệ quả**: Toàn bộ các bộ ba từ chỗ bị mất trở về sau đều bị lệch hàng loạt → tạo chuỗi polypeptide hoàn toàn khác lạ hoặc kết thúc sớm vô nghĩa."
      ],
      wrongReasons: {
        0: "Mất 1 cặp nu làm phân tử DNA ngắn đi đúng 1 cặp nu (3,4 Å) rồi nối lại liền mạch, **không hề làm đứt gãy toàn bộ phân tử DNA**.",
        2: "Mất 1 cặp nu ở đầu vùng mã hóa có thể tạo bộ ba kết thúc sớm ở đoạn sau chứ **không phải lúc nào cũng biến bộ ba mở đầu thành bộ ba kết thúc** (và bộ ba kết thúc chỉ dừng *dịch mã*, không ngăn *phiên mã*).",
        3: "Mất 1 cặp nu bé xíu ở cấp phân tử, hoàn toàn không làm thay đổi đáng kể kích thước NST dưới kính hiển vi hay cản trở nguyên phân."
      }
    },
    "pdf_mc13": {
      concept: "Công nghệ DNA tái tổ hợp giống trò cắt dán thủ công: Cần **Cây kéo (Restrictase)** để cắt đúng chỗ + **Hồ dán (Ligase)** để gắn đoạn gene vào vòng plasmid.",
      steps: [
        "**Bước 1 — Bước cắt**: Dùng enzyme cắt giới hạn **Restrictase** cắt cả gene cần chuyển lẫn vector (plasmid) để tạo đầu dính khớp nhau.",
        "**Bước 2 — Bước nối**: Dùng enzyme **Ligase** nối ghép 2 đầu dính thành phân tử DNA tái tổ hợp hoàn chỉnh."
      ],
      wrongReasons: {
        0: "**DNA polymerase** dùng để nhân đôi DNA và **RNA polymerase** dùng để phiên mã, cả hai đều không có vai trò cắt mở vòng plasmid.",
        1: "Cắt bằng **restrictase** là đúng, nhưng enzyme nối phải là **ligase** chứ không phải DNA polymerase.",
        3: "Thứ tự cắt trước nối sau bị đảo ngược và **helicase** chỉ có tác dụng tháo xoắn/tách 2 mạch DNA khi nhân đôi, không cắt được plasmid."
      }
    },
    "pdf_mc14": {
      concept: "Bẫy kiến thức giữa Nhân thực (Người) và Nhân sơ (Vi khuẩn E. coli): Gene người bị xen kẽ **intron** (giống quảng cáo), còn vi khuẩn **không có kéo cắt intron**. Nếu đưa thẳng gene người vào vi khuẩn, nó sẽ dịch luôn cả phần intron rác ra protein hỏng!",
      steps: [
        "**Bước 1 — Hiểu nguồn gốc mRNA trưởng thành**: Trong tế bào tuyến tụy người, tế bào đã tự **cắt sạch intron** để tạo ra mRNA trưởng thành chỉ toàn **exon**.",
        "**Bước 2 — Phiên mã ngược thành cDNA**: Lấy mRNA trưởng thành làm khuôn đúc ra đoạn **cDNA không còn intron**. Đưa cDNA vào *E. coli* thì vi khuẩn đọc một mạch ra đúng hormone insulin chuẩn."
      ],
      wrongReasons: {
        0: "Vi khuẩn *E. coli* **có đầy đủ enzyme phiên mã** (RNA polymerase) của riêng nó; lý do phải dùng cDNA là vì nó không biết cắt intron.",
        2: "mRNA trưởng thành đã cắt bỏ intron nên kích thước thực tế **nhỏ hơn rất nhiều** so với DNA hệ gene vùng nhân của vi khuẩn.",
        3: "Enzyme **ligase** nối được mọi đoạn DNA có đầu nối phù hợp bất kể nguồn gốc tự nhiên hay cDNA tổng hợp."
      }
    },
    "pdf_mc20": {
      concept: "Nhắc lại quy tắc '1 cặp nu': Đột biến điểm gồm đúng 3 hành động trên **1 cặp nu**: **Mất – Thêm – Thay thế 1 cặp nu**.",
      steps: [
        "**Bước 1 — Kiểm tra đơn vị**: Đột biến điểm xảy ra ở cấp độ **nucleotide** (phân tử DNA), gồm mất, thêm, thay thế 1 cặp nucleotide.",
        "**Bước 2 — Chọn đáp án**: Đáp án đầu tiên."
      ],
      wrongReasons: {
        1: "Mất đoạn, lặp đoạn, đảo đoạn NST là các dạng **đột biến cấu trúc NHIỄM SẮC THỂ** (cấp độ tế bào), không phải đột biến điểm trên gene.",
        2: "'Chuyển đoạn nhiễm sắc thể' cũng thuộc nhóm **đột biến cấu trúc NST**.",
        3: "'Đảo đoạn nhiễm sắc thể' thuộc nhóm **đột biến cấu trúc NST**, không phải đột biến điểm."
      }
    },
    "pdf_mc21": {
      concept: "Chiều dài gene `L = (N / 2) × 3,4 Å` (phụ thuộc số cặp nucleotide). Cứ giữ nguyên số cặp nu thì chiều dài **không đổi**!",
      steps: [
        "**Bước 1 — Kiểm tra từng hành động**: Mất 1 cặp → ngắn đi 3,4 Å; Thêm 1 cặp → dài thêm 3,4 Å; **Thay thế 1 cặp** (rút 1 cặp cũ, lắp 1 cặp mới) → tổng số cặp nu **giữ nguyên**.",
        "**Bước 2 — Kết luận**: Chiều dài không đổi chính là đột biến **thay thế một cặp nucleotide**."
      ],
      wrongReasons: {
        0: "Mất 1 cặp nu làm mất đi 2 nucleotide → gene **ngắn lại** 3,4 Å.",
        1: "Thêm 1 cặp nu làm tăng 2 nucleotide → gene **dài thêm** 3,4 Å.",
        3: "Mất 2 cặp nu làm gene bị ngắn lại `2 × 3,4 = 6,8 Å`."
      }
    },
    "pdf_mc22": {
      concept: "Muốn **tăng** tổng số nucleotide của gene thì bắt buộc phải **THÊM** cặp nucleotide mới vào.",
      steps: [
        "**Bước 1 — Đếm số nu thay đổi**: Thay thế thì '1 đổi 1' nên tổng số nu không đổi; Mất thì giảm đi 2 nu; **Thêm 1 cặp nu** làm tổng số nu **tăng thêm 2 nucleotide**.",
        "**Bước 2 — Chốt đáp án**: Chọn **Thêm một cặp nucleotide**."
      ],
      wrongReasons: {
        0: "Thay thế `A–T` bằng `G–C` chỉ làm tăng **1 liên kết hydrogen**, tổng số nucleotide giữ nguyên không đổi.",
        2: "Mất 1 cặp nucleotide làm **giảm** tổng số nucleotide đi 2.",
        3: "Thay thế `G–C` bằng `A–T` chỉ làm giảm **1 liên kết hydrogen**, tổng số nucleotide vẫn giữ nguyên."
      }
    },
    "pdf_mc23": {
      concept: "Công thức đếm liên kết Hydrogen (H) cần thuộc nằm lòng: **`A = T` nối bằng `2` liên kết H**; **`G ≡ C` nối bằng `3` liên kết H**!",
      steps: [
        "**Bước 1 — Giải mã 2 yêu cầu của đề**:",
        "• *'Không làm thay đổi tổng số nu'* → chắc chắn phải là đột biến **THAY THẾ** (loại ngay Thêm và Mất).",
        "• *'Làm GIẢM 1 liên kết H'* → phải thay cặp có **3 liên kết H (`G–C`)** bằng cặp có **2 liên kết H (`A–T`)** → giảm đi `3 - 2 = 1` liên kết H!"
      ],
      wrongReasons: {
        0: "Thêm 1 cặp `A–T` vừa làm **tăng 2 nucleotide** (trái đề), vừa làm **tăng 2 liên kết H**.",
        1: "Mất 1 cặp `G–C` làm **giảm 2 nucleotide** (trái yêu cầu không đổi số nu) và giảm tới 3 liên kết H.",
        2: "Thay `A–T` (2 H) bằng `G–C` (3 H) làm **TĂNG** thêm 1 liên kết H, không phải giảm."
      }
    },
    "pdf_mc24": {
      concept: "Nhắc lại bảng quy đổi: **1 cặp A–T** = `2 nu` + `2 liên kết H`. **1 cặp G–C** = `2 nu` + `3 liên kết H`.",
      steps: [
        "**Bước 1 — Đọc 2 dữ kiện**: Giảm **2 nucleotide** (tức mất **1 cặp nu**) VÀ giảm **3 liên kết hydrogen**.",
        "**Bước 2 — Tra bảng**: Cặp có `3` liên kết H chính là **`G – C`** → Đột biến **mất 1 cặp G – C**."
      ],
      wrongReasons: {
        1: "Mất 1 cặp `A–T` làm giảm 2 nucleotide nhưng chỉ giảm **2 liên kết hydrogen** (vì `A=T` chỉ có 2 liên kết H).",
        2: "Thêm 1 cặp `G–C` làm **TĂNG** thêm 2 nu và 3 liên kết H, trái với chữ 'giảm'.",
        3: "Thay thế `G–C` bằng `A–T` **không làm giảm tổng số nucleotide** (số nu giữ nguyên) và chỉ giảm **1 liên kết H**."
      }
    },
    "pdf_mc25": {
      concept: "Gặp câu cho 2 chuỗi chữ `A, T, G, C`, cứ **đếm tổng số chữ cái** ở 2 dòng trước rồi mới soi từng chữ!",
      steps: [
        "**Bước 1 — Đếm độ dài**: Trước ĐB `ATGCCATGA` = **9 chữ**; Sau ĐB `ATGGCATGA` = **9 chữ** → số nu bằng nhau nên chắc chắn là **THAY THẾ**.",
        "**Bước 2 — So từng vị trí từ trái sang phải**: Vị trí 1–3 giống nhau (`ATG`), **vị trí thứ 4 đổi từ `C` thành `G`**, vị trí 5–9 giống nhau (`CATGA`). Vậy chỉ thay thế **1 cặp nucleotide**."
      ],
      wrongReasons: {
        0: "Nếu mất 1 cặp nu thì đoạn sau ĐB chỉ còn **8 chữ** (ở đây vẫn đủ 9 chữ).",
        1: "Nếu thêm 1 cặp nu thì đoạn sau ĐB phải có **10 chữ**.",
        3: "Nếu mất 2 cặp nu thì đoạn sau ĐB chỉ còn **7 chữ**."
      }
    },
    "pdf_mc26": {
      concept: "**Quy tắc số 3 (dịch khung đọc)**: Mã di truyền đọc theo **bộ ba (3 nu/nhóm)**. Nếu thêm/mất **3, 6, 9... cặp nu (chia hết cho 3)** thì chỉ thêm/bớt nguyên vẹn 1, 2, 3... bộ ba, các bộ ba phía sau vẫn thẳng hàng! Chỉ khi số cặp thêm/mất **KHÔNG chia hết cho 3 (như 1 cặp, 2 cặp)** mới gây dịch khung đọc!",
      steps: [
        "**Bước 1 — Kiểm tra từng phương án**:",
        "• Thay thế 1 cặp → giữ nguyên tổng số nu → không dịch khung.",
        "• **Mất 1 cặp** (`1` không chia hết cho 3) → **lệch khung đọc toàn bộ đoạn sau**!",
        "• Thêm/Mất 3 cặp liên tiếp (`3` chia hết cho 3) → chỉ thêm hoặc bớt đúng 1 amino acid, phần sau đọc bình thường."
      ],
      wrongReasons: {
        0: "Thay thế 1 cặp nu giữ nguyên tổng số chữ và vị trí đọc các bộ ba nên **không gây dịch khung đọc**.",
        2: "Thêm **3 cặp nu liên tiếp** (= 1 bộ ba trọn vẹn) chỉ chèn thêm 1 amino acid tại chỗ đó, các bộ ba phía sau giữ nguyên khung đọc.",
        3: "Mất **3 cặp nu liên tiếp** (= 1 bộ ba trọn vẹn) chỉ làm mất 1 amino acid, không làm xô lệch khung đọc toàn đoạn sau."
      }
    },
    "pdf_mc27": {
      concept: "Nguyên nhân phân tử của đột biến gene tự phát: trong lúc nhân đôi DNA (ở pha S), các bazơ nitơ dạng hiếm bắt cặp nhầm **sai nguyên tắc bổ sung** (`G*–T`, `A*–C`...) làm phát sinh đột biến gene.",
      steps: [
        "**Bước 1 — Tìm ý ĐÚNG**: Nếu quá trình tự nhân đôi DNA **không theo nguyên tắc bổ sung** (bắt cặp sai `A` không đi với `T`, `G` không đi với `C`) thì chắc chắn mạch mới sẽ sai trình tự → **phát sinh đột biến gene**.",
        "**Bước 2 — Kiểm tra chéo 3 câu còn lại**: Đều có lỗi sai tuyệt đối (*'không có tác nhân thì không thể...'*, *'luôn gọi là thể đột biến'*, *'luôn di truyền cho thế hệ sau'*)."
      ],
      wrongReasons: {
        0: "Ngay cả khi không có tia UV hay hóa chất, tế bào tự nhân đôi đôi khi vẫn có bazơ dạng hiếm gây **đột biến tự phát**.",
        1: "Cơ thể mang gene đột biến lặn ở trạng thái dị hợp (`Aa`) **chưa biểu hiện thành kiểu hình** thì KHÔNG được gọi là thể đột biến!",
        2: "Đột biến xảy ra ở **tế bào sinh dưỡng (soma)** (như ở da, lá cây trưởng thành) khi cơ thể động vật sinh sản hữu tính sẽ **không di truyền qua tinh trùng/trứng** cho đời con."
      }
    },
    "pdf_mc28": {
      concept: "Giảm **2 liên kết H**: Nhớ ngay `1 cặp A–T = 2 liên kết H`, `1 cặp G–C = 3 liên kết H`.",
      steps: [
        "**Bước 1 — Thử từng phép tính**:",
        "• Mất 1 cặp `A–T` → mất đúng **`2` liên kết H** (CHỌN!).",
        "• Thay `G–C` bằng `A–T` → chỉ giảm `3 - 2 = 1` liên kết H.",
        "• Thay `G–C` bằng `C–G` → vẫn là 3 H = 3 H → giảm `0`.",
        "• Thay `A–T` bằng `G–C` → tăng thêm `1` liên kết H."
      ],
      wrongReasons: {
        1: "Thay 1 cặp `G–C` (3 H) bằng 1 cặp `A–T` (2 H) chỉ làm giảm **`1` liên kết hydrogen**, chưa đủ 2.",
        2: "Đổi chỗ `G–C` thành `C–G` thì cả hai bên đều có **3 liên kết H**, số liên kết H **không đổi** (`0`).",
        3: "Thay `A–T` (2 H) bằng `G–C` (3 H) làm **TĂNG thêm 1** liên kết H chứ không phải giảm!"
      }
    },
    "pdf_mc29": {
      concept: "Phân loại 3 nhóm tác nhân đột biến: **Vật lí** (tia UV, tia X, phóng xạ, sốc nhiệt) — **Hóa học** (`5-BU`, EMS, acridine...) — **Sinh học** (virus như viêm gan B, HPV...).",
      steps: [
        "**Bước 1 — Lọc chất hóa học**: Trong 4 đáp án, **`5-bromouracil` (`5-BU`)** là chất hóa học đồng đẳng của Thymine gây đột biến thay thế `A–T → G–C`.",
        "**Bước 2 — Loại tác nhân vật lí và sinh học**: Tia phóng xạ, tia tử ngoại thuộc vật lí; virus thuộc sinh học."
      ],
      wrongReasons: {
        0: "**Virus** là tác nhân **sinh học**, không phải hóa học.",
        1: "**Tia phóng xạ** (tia gamma, tia α, β...) là tác nhân **vật lí**.",
        3: "**Tia tử ngoại (UV)** là tác nhân **vật lí** (thường làm 2 base T trên cùng 1 mạch dính vào nhau)."
      }
    },
    "pdf_mc30": {
      concept: "Bệnh **hồng cầu hình liềm (`HbS`)** là ví dụ kinh điển SGK cho **đột biến điểm thay thế 1 cặp nucleotide** (`CTC → CAC` trên mạch khuôn → mRNA `GAG → GUG` → đổi amino acid `Glu → Val`).",
      steps: [
        "**Bước 1 — Quan sát hình 1**: Chuỗi DNA trước và sau đột biến vẫn giữ nguyên độ dài bộ ba (3 nu), chỉ có đúng cặp `T–A` ở giữa bộ ba `CTC` đổi thành cặp `A–T` thành `CAC`.",
        "**Bước 2 — Chốt dạng đột biến**: Số cặp nu giữ nguyên, chỉ đổi 1 cặp → **Thay thế 1 cặp nucleotide**."
      ],
      wrongReasons: {
        0: "Nếu mất 1 cặp nu thì chiều dài đoạn gene giảm đi 1 cặp và gây dịch khung đọc toàn bộ chuỗi globin phía sau, không chỉ đổi duy nhất 1 cặp `CTC → CAC` ở vị trí số 6.",
        1: "Nếu thêm 1 cặp nu thì bộ ba sẽ dài ra thêm chữ và gây dịch khung đọc.",
        3: "Nếu mất 2 cặp nu thì cả hình lẫn chuỗi polypeptide đều bị rút ngắn và dịch khung nặng nề."
      }
    },
    "pdf_mc31": {
      concept: "Đột biến gene có thể xảy ra ở bất kỳ tế bào nào đang phân chia (từ tế bào da/lá sinh dưỡng tới tế bào sinh tinh/trứng).",
      steps: [
        "**Bước 1 — Kiểm tra từng ý**: Đáp án đúng nêu chính xác rằng đột biến gene có thể phát sinh ngẫu nhiên hoặc do tác nhân ở **cả tế bào sinh dưỡng (soma) và tế bào sinh dục**.",
        "**Bước 2 — Loại 3 ý sai**: Đột biến gene không phải lúc nào cũng di truyền/biểu hiện ngay, và là nguyên liệu **sơ cấp** (không phải thứ cấp)."
      ],
      wrongReasons: {
        0: "Đột biến ở tế bào sinh dưỡng (ví dụ tế bào da) của cơ thể đa bào sinh sản hữu tính thường chết theo cơ thể, **không phải lúc nào cũng di truyền cho đời sau**.",
        2: "Đột biến lặn ở trạng thái dị hợp (`Aa`) bị allele trội `A` che lấp nên **chưa biểu hiện thành kiểu hình**.",
        3: "**BẪY TỪ KHÓA!** Đột biến gene cung cấp nguyên liệu **SƠ CẤP** (gốc ban đầu) cho tiến hóa, còn biến dị tổ hợp mới là nguyên liệu *thứ cấp*!"
      }
    },
    "pdf_mc32": {
      concept: "**Góc nhìn cá thể vs Tiến hóa**: Có lợi cho **sinh vật** = giúp nó ăn khỏe, sống dai hơn. Có ý nghĩa với **tiến hóa** = bắt buộc phải **truyền được gene đó cho đời con cháu**!",
      steps: [
        "**Bước 1 — Xét với bản thân sinh vật**: Mắt lồi giúp kiếm ăn tốt, chống chịu tốt → **có lợi cho sinh vật**.",
        "**Bước 2 — Xét với tiến hóa**: Con đột biến bị **MẤT KHẢ NĂNG SINH SẢN** (vô sinh) → chết là hết, không để lại gene cho thế hệ sau → **vô nghĩa đối với tiến hóa**!"
      ],
      wrongReasons: {
        0: "Tuy có lợi cho cá thể sống sót nhưng nó bị **mất khả năng sinh sản**, gene không thể truyền qua các thế hệ nên **không có ý nghĩa với tiến hóa**.",
        1: "Kiếm ăn tốt và chống chịu giỏi là điều **có lợi** cho sinh vật, không phải có hại.",
        2: "Đề nói rõ giúp kiếm ăn tốt hơn và chống chịu tốt hơn → bản thân cá thể được lợi chứ không phải bị hại."
      }
    },
    "pdf_mc34": {
      concept: "Chú ý **chiều đột biến**: Gene bình thường **`A, B` (trội hoàn toàn)** bị đột biến thành **`a, b` (lặn)**! Muốn là **THỂ ĐỘT BIẾN** thì kiểu hình phải biểu hiện tính trạng lặn (`aa` hoặc `bb`)!",
      steps: [
        "**Bước 1 — Phân tích biểu hiện từng kiểu gene**:",
        "• `AABB, AABb, AaBB, AaBb`: Đều mang ít nhất 1 chữ hoa `A` và 1 chữ hoa `B` → **kiểu hình bình thường 100%** (chưa biểu hiện đột biến!).",
        "• **`aaBB`** (biểu hiện đột biến lặn `aa`) và **`AAbb`** (biểu hiện đột biến lặn `bb`) → **đã biểu hiện ra kiểu hình đột biến** → chính là **thể đột biến**!"
      ],
      wrongReasons: {
        0: "Cả `AaBb` và `AaBB` đều mang đủ `A` và `B` (trội hoàn toàn át mất `a, b`), nên bề ngoài vẫn **bình thường hoàn toàn**, không phải thể đột biến.",
        1: "`AABB` mang 100% gene bình thường và `AABb` cũng có kiểu hình bình thường.",
        2: "`AaBb` và `AABb` đều chỉ là thể dị hợp mang allele đột biến ẩn bên trong, **chưa biểu hiện thành kiểu hình đột biến**."
      }
    },
    "pdf_mc35": {
      concept: "Vì sao đổi mã mà không đổi amino acid? Đó là nhờ **tính thoái hóa** của mã di truyền (ví dụ `CUU` và `CUC` đều mã hóa cùng 1 amino acid Leucine nên đổi `U → C` protein vẫn y nguyên!).",
      steps: [
        "**Bước 1 — Nhận diện tính thoái hóa**: Nhiều bộ ba (codon) khác nhau cùng mã hóa cho **một loại amino acid**.",
        "**Bước 2 — Chốt đáp án**: Nếu bộ ba cũ bị đột biến thành bộ ba mới nhưng 2 bộ ba này cùng đọc ra 1 amino acid giống nhau → chuỗi polypeptide **không thay đổi**."
      ],
      wrongReasons: {
        0: "'Một bộ ba chỉ mã hóa cho một loại amino acid' là **tính đặc hiệu** — nó không giải thích được tại sao khi đổi sang một bộ ba khác mà amino acid lại giữ nguyên.",
        2: "**SAI kiến thức sinh học!** Mã di truyền KHÔNG có tính chất '1 bộ ba mã hóa nhiều amino acid' (nếu thế tế bào sẽ dịch nhầm loạn xạ).",
        3: "'Tất cả các loài dùng chung một bộ mã' là **tính phổ biến**, dùng để giải thích nguồn gốc chung của sinh giới hoặc tại sao vi khuẩn đọc được gene người, không giải thích đột biến câm."
      }
    },
    "pdf_mc36": {
      concept: "Soi từng chữ cái trên bộ ba ở hình: Trước đột biến **`CAT`** → Sau đột biến **`CCT`**.",
      steps: [
        "**Bước 1 — Đếm chữ cái**: Trước `CAT` (3 chữ), Sau `CCT` (3 chữ) → số lượng chữ không đổi → là **THAY THẾ**.",
        "**Bước 2 — Xem chữ nào đổi**: Chữ ở giữa đổi từ **`A`** (trên mạch khuôn, bắt cặp với `T`) thành **`C`** (bắt cặp với `G`) → **Thay thế một cặp A–T bằng cặp C–G**."
      ],
      wrongReasons: {
        0: "Nếu thêm 1 cặp `C–G` thì từ 3 nu `CAT` phải biến thành 4 nu chứ không còn 3 nu `CCT`.",
        2: "Ngược chiều thay thế! Trước đột biến là chữ `A` (`CAT`), sau mới thành `C` (`CCT`), nên phải là **thay A–T bằng C–G**.",
        3: "Nếu mất 1 cặp `A–T` thì `CAT` chỉ còn 2 nu `CT`, không phải `CCT`."
      }
    },
    "pdf_mc37": {
      concept: "**Bộ ba kết thúc** (`UAA, UAG, UGA`) giống biển báo **STOP** cho ribosome dừng tổng hợp protein. Nếu biển STOP bị xóa mất, xe ribosome cứ chạy tuốt qua luôn!",
      steps: [
        "**Bước 1 — Xem điều gì xảy ra khi mất mã kết thúc**: Ribosome không nhận được tín hiệu dừng ở vị trí cũ nên tiếp tục đọc trượt sang các bộ ba kế tiếp cho tới khi gặp bộ ba kết thúc ngẫu nhiên khác.",
        "**Bước 2 — Hậu quả**: Chuỗi polypeptide sẽ bị **dài ra** hơn bình thường."
      ],
      wrongReasons: {
        0: "Chuỗi polypeptide chỉ bị **ngắn lại** khi một bộ ba mã hóa amino acid bị đột biến thành **bộ ba kết thúc SỚM** (đột biến vô nghĩa), ngược với mất mã kết thúc.",
        2: "Từ đầu đến vị trí kết thúc cũ các amino acid vẫn giữ nguyên (chỉ dài thêm phần đuôi chứ không đổi toàn bộ và không giữ nguyên chiều dài).",
        3: "Ribosome nhận biết vị trí bắt đầu nhờ vùng đầu `5'` (trình tự mở đầu `AUG`), mất mã kết thúc ở cuối không cản ribosome gắn vào khởi động dịch mã."
      }
    },
    "pdf_mc38": {
      concept: "Công nghệ thao tác trực tiếp trên **hệ gene** (chỉnh sửa hoặc chuyển thêm gene mới vào sinh vật) chính là **công nghệ gene**.",
      steps: [
        "**Bước 1 — Đọc từ khóa**: '*hệ gene bị biến đổi* hoặc *được bổ sung gene mới*'.",
        "**Bước 2 — Chọn đáp án**: **Công nghệ gene**."
      ],
      wrongReasons: {
        0: "Công nghệ hóa sinh nghiên cứu các phản ứng, hợp chất hóa học trong sinh vật để sản xuất chế phẩm, không phải quy trình biến đổi hệ gene.",
        1: "Công nghệ vi sinh vật ứng dụng vi khuẩn, nấm men trong lên men/sản xuất (dù có dùng vi sinh vật nhưng không phải tên gọi công nghệ biến đổi hệ gene).",
        2: "Công nghệ enzyme tập trung thu nhận, tinh sạch và cố định enzyme phục vụ công nghiệp."
      }
    },
    "pdf_mc40": {
      concept: "Câu hỏi nhắc lại bộ đôi vàng trong **tạo DNA tái tổ hợp**: Cắt = **Restrictase**; Nối = **Ligase**.",
      steps: [
        "**Bước 1 — Bước cắt**: Mở vòng plasmid + cắt gene ngoại lai bằng enzyme cắt giới hạn **Restrictase**.",
        "**Bước 2 — Bước nối**: Dán khớp các đầu dính lại thành DNA tái tổ hợp bằng enzyme nối **Ligase**."
      ],
      wrongReasons: {
        0: "**DNA polymerase** chỉ kéo dài mạch DNA mới khi nhân đôi, không có chức năng dán nối 2 đoạn DNA thành vòng tái tổ hợp.",
        1: "**DNA polymerase** không làm nhiệm vụ cắt giới hạn vị trí xác định trên plasmid.",
        3: "Cả **DNA polymerase** và **RNA polymerase** đều là enzyme tổng hợp mạch polynucleotide, không phải cặp cắt–nối DNA tái tổ hợp."
      }
    },
    "pdf_mc41": {
      concept: "Vì sao không dùng kéo cắt bừa mà phải dùng **Restrictase**? Vì restrictase là chiếc kéo thông minh chỉ cắt tại **đúng trình tự nucleotide đặc hiệu** để chừa sẵn 2 đầu dính khớp khít với nhau!",
      steps: [
        "**Bước 1 — Phân biệt vai trò từng enzyme**: **Restrictase** làm nhiệm vụ **CẮT** cả DNA ngoại lai lẫn vector tại các trình tự nhận biết đặc hiệu.",
        "**Bước 2 — Chốt đáp án**: Chọn phương án mô tả cắt tại vị trí nhận biết đặc hiệu."
      ],
      wrongReasons: {
        0: "Enzyme restrictase không biết phân biệt hay phân loại theo tính chất gene nào tốt/xấu, nó chỉ nhận diện một đoạn trình tự base ngắn (4–8 cặp nu).",
        1: "Nối gene vào thể truyền là nhiệm vụ của enzyme **ligase**, KHÔNG phải restrictase.",
        3: "Đánh dấu thể truyền là vai trò của **gene đánh dấu** (ví dụ gene kháng kháng sinh) nằm sẵn trên plasmid, không phải do restrictase làm."
      }
    },
    "pdf_mc42": {
      concept: "**Restrictase** là tên gọi ngắn gọn của **Restriction endonuclease** (enzyme cắt giới hạn bên trong mạch DNA, dùng để mở vòng plasmid).",
      steps: [
        "**Bước 1 — Nhớ tên tiếng Anh đầy đủ**: Restrictase = **Restriction endonuclease**.",
        "**Bước 2 — Chức năng**: Cắt mở vòng DNA plasmid tại điểm đặc hiệu."
      ],
      wrongReasons: {
        1: "**Ligase** là enzyme **nối** đóng vòng lại chứ không dùng để cắt mở vòng.",
        2: "**ADN polymerase** tổng hợp mạch ADN mới trong tái bản, không cắt mở vòng plasmid.",
        3: "**ARN polymerase** tổng hợp phân tử ARN trong quá trình phiên mã."
      }
    },
    "pdf_mc43": {
      concept: "Đọc kỹ câu chữ chuẩn SGK Kết nối tri thức về **Công nghệ gene**: đối tượng tạo ra là **'những tế bào hoặc sinh vật'** (vì có khi người ta chỉ biến đổi dòng tế bào vi khuẩn hoặc dòng tế bào gốc chứ không nhất thiết tạo cả cơ thể đa bào hoàn chỉnh).",
      steps: [
        "**Bước 1 — Xác định đối tượng của công nghệ gene**: Áp dụng cho cả **tế bào** đơn lẻ lẫn **sinh vật** đa bào hoàn chỉnh.",
        "**Bước 2 — Đối chiếu định nghĩa**: Quy trình tạo ra **những tế bào hoặc sinh vật có gene bị biến đổi hoặc có thêm gene mới**."
      ],
      wrongReasons: {
        0: "Chi tiết '*có mang các tế bào chứa gene đột biến*' bị hẹp và không chuẩn: công nghệ gene tạo ra sinh vật mang **DNA tái tổ hợp / gene mới**, đồng thời có thể áp dụng trên **tế bào** đơn lẻ.",
        2: "Chỉ nói '*những tế bào trên cơ thể sinh vật*' làm sót trường hợp tạo nguyên **sinh vật chuyển gene** (như cừu, chuột, cây bông chuyển gene) và các tế bào vi khuẩn độc lập.",
        3: "Công nghệ gene là chỉnh sửa, gắn ghép gene có chủ đích chứ không phải chỉ làm mất 1 cặp nu."
      }
    },
    "pdf_mc45": {
      concept: "Logic thực tế quy trình tạo **động vật chuyển gene** (không cần học vẹt vẫn xếp đúng!): Lấy trứng → Thụ tinh tạo hợp tử → Bơm gene vào hợp tử → Đem phôi cấy vào bụng mẹ nuôi.",
      steps: [
        "**Bước 1**: Lấy trứng ra khỏi con cái **(1)**.",
        "**Bước 2**: Cho trứng thụ tinh trong ống nghiệm để có hợp tử **(3)**.",
        "**Bước 3**: Vi tiêm gene cần chuyển vào nhân hợp tử và nuôi phát triển thành phôi **(4)**.",
        "**Bước 4**: Cấy phôi đã chuyển gene vào tử cung con cái mang thai hộ **(2)**.",
        "**Kết luận**: Trình tự chuẩn là **(1) → (3) → (4) → (2)**."
      ],
      wrongReasons: {
        0: "Bắt đầu bằng bước (2) cấy phôi khi chưa hề lấy trứng hay thụ tinh là vô lí hoàn toàn.",
        2: "Bắt đầu bằng (3) thụ tinh khi chưa lấy trứng ra khỏi con vật ở bước (1) là sai thứ tự.",
        3: "Ở (4) đã tiêm gene vào **hợp tử** mà chưa trải qua bước (3) cho trứng thụ tinh thành hợp tử là bị ngược trình tự!"
      }
    },
    "pdf_mc46": {
      concept: "Làm công nghệ sinh học để sản xuất dược phẩm (Insulin chữa tiểu đường) thì mục đích cuối cùng phải là **thu được thật nhiều PROTEIN HORMONE INSULIN** để đóng lọ tiêm cho bệnh nhân, chứ không phải chỉ dừng ở bước sao chép DNA!",
      steps: [
        "**Bước 1 — Soi từng phát biểu trên sơ đồ sản xuất Insulin**:",
        "• Dùng plasmid vi khuẩn làm vector + cắt nối bằng restrictase/ligase + biến nạp vào *E. coli* → đều ĐÚNG.",
        "• Phát biểu nói mục đích cuối cùng chỉ là *'tạo ra lượng lớn bản sao gene'* → **SAI**, mục đích cuối cùng là cho vi khuẩn **biểu hiện gene tổng hợp thật nhiều protein Insulin** (như ô cuối cùng trong hình ghi 'Trích xuất Insulin')."
      ],
      wrongReasons: {
        0: "Phát biểu này **ĐÚNG** vì hình vẽ sử dụng vòng DNA nhỏ của vi khuẩn (plasmid) làm vector chuyển gene — mà đề đang tìm câu **SAI**.",
        1: "Phát biểu này **ĐÚNG** vì để gắn gene Insulin vào plasmid bắt buộc dùng enzyme cắt (restrictase) và enzyme nối (ligase).",
        3: "Phát biểu này **ĐÚNG** vì để đưa plasmid tái tổ hợp xuyên qua màng tế bào vi khuẩn, người ta dùng phương pháp vật lí (xung điện) hoặc hóa học (`CaCl₂` sốc nhiệt)."
      }
    },
    "pdf_mc47": {
      concept: "Công nghệ gene có 3 bước lớn: (1) **Tạo DNA tái tổ hợp** (cắt + nối gene vào vector) → (2) Đưa DNA tái tổ hợp vào tế bào nhận → (3) Phân lập dòng tế bào mang DNA tái tổ hợp.",
      steps: [
        "**Bước 1 — Quan sát hình 4**: Hình minh họa kéo cắt vòng plasmid, cắt đoạn gene ngoại lai, sau đó enzyme dán nối ghép thành một vòng plasmid mới mang đoạn gene gắn thêm.",
        "**Bước 2 — Gọi tên giai đoạn**: Đây chính là giai đoạn **Tạo DNA tái tổ hợp**."
      ],
      wrongReasons: {
        0: "Plasmid là DNA vòng tự nhiên đã tách sẵn từ vi khuẩn từ trước, bước trong hình là **gắn ghép gene lạ vào plasmid** chứ không phải tổng hợp ra plasmid từ đầu.",
        1: "Thể truyền (vector) chỉ là cái plasmid gốc trước khi được ghép thêm gene ngoại lai.",
        3: "Hình mới dừng lại ở phân tử DNA trong ống nghiệm, **chưa đưa vào tế bào sống** nên chưa tạo thành sinh vật biến đổi gene."
      }
    },
    "pdf_mc52": {
      concept: "Lặp lại ý cốt lõi của câu 14: **E. coli (nhân sơ) KHÔNG biết cắt intron**, còn gene trong nhân tế bào người (nhân thực) lại **chứa nhiều intron**. Dùng cDNA phiên mã ngược từ mRNA trưởng thành là cách 'dọn sạch intron' trước khi gửi cho *E. coli*!",
      steps: [
        "**Bước 1 — Phân tích sự khác biệt nhân thực vs nhân sơ**: Tế bào người cắt intron tạo mRNA trưởng thành; vi khuẩn *E. coli* không có bộ máy cắt intron.",
        "**Bước 2 — Mục đích phiên mã ngược mRNA → cDNA**: Thu được bản gene **không còn intron** để gắn vào plasmid và cho *E. coli* dịch mã ra đúng chuỗi insulin."
      ],
      wrongReasons: {
        0: "Tạo cDNA giúp bỏ phần intron thừa đúng là có làm gọn gene, nhưng mục đích sống còn không phải để 'dễ chui qua màng', mà vì nếu còn intron thì *E. coli* sẽ **dịch nhầm luôn đoạn intron** tạo protein hỏng!",
        2: "Tốc độ nhân đôi của plasmid phụ thuộc vào điểm khởi đầu tái bản (*ori*) của bản thân plasmid, không phải nhờ cDNA.",
        3: "Các vị trí cắt đặc hiệu của restrictase vẫn được thiết kế hoặc gắn ở hai đầu đoạn DNA nối vào vector, không liên quan việc phải đi từ mRNA trưởng thành."
      }
    },
    "pdf_mc53": {
      concept: "Nhớ tên viết tắt 3 loại RNA thông dụng: **m**RNA = messenger (thông tin), **t**RNA = transfer (vận chuyển amino acid), **r**RNA = **ribosomal** (cấu tạo nên **ribosome**)!",
      steps: [
        "**Bước 1 — Giải mã chữ `r` trong `rRNA`**: Chữ **r** viết tắt của **ribosome**.",
        "**Bước 2 — Kết luận**: Thành phần nucleic acid cấu tạo nên ribosome là **`rRNA`** (kết hợp cùng protein)."
      ],
      wrongReasons: {
        0: "**tRNA** làm nhiệm vụ **vận chuyển amino acid** tới ribosome khi dịch mã, không phải vật liệu xây khung ribosome.",
        2: "**DNA** nằm trong nhân (hoặc vùng nhân) để lưu giữ thông tin di truyền, không phải thành phần cấu tạo ribosome.",
        3: "**mRNA** làm **khuôn mẫu** chạy xuyên qua ribosome để đọc mã dịch mã, chứ không phải thành phần cấu tạo cố định của ribosome."
      }
    },
    "pdf_mc54": {
      concept: "Khi trộn hàng triệu vi khuẩn với plasmid tái tổ hợp, chỉ một tỉ lệ nhỏ vi khuẩn nhận được plasmid. **Gene đánh dấu** (như gene kháng thuốc kháng sinh) giúp ta **lọc ra được đúng con vi khuẩn nào đã nhận được DNA tái tổ hợp**!",
      steps: [
        "**Bước 1 — Thí dụ dễ hiểu**: Gắn thêm gene kháng kháng sinh Ampicillin lên plasmid. Sau đó rải tất cả vi khuẩn lên đĩa chứa Ampicillin: con nào **chết** = chưa nhận plasmid; con nào **sống** = đã nhận DNA tái tổ hợp!",
        "**Bước 2 — Chốt đáp án**: Giúp **nhận biết được tế bào nào đã nhận được DNA tái tổ hợp**."
      ],
      wrongReasons: {
        1: "Việc cắt ghép tạo DNA tái tổ hợp nhờ vào enzyme restrictase và ligase, không phải do gene đánh dấu thực hiện.",
        2: "Đưa DNA tái tổ hợp vào tế bào nhận là nhờ xung điện hoặc hóa chất `CaCl₂` làm tăng tính thấm màng tế bào.",
        3: "Gene đã ghép có biểu hiện được hay không phụ thuộc vào **vùng điều hòa (promoter)** gắn trước gene đó, không phải do gene đánh dấu."
      }
    },
    "pdf_mc55": {
      concept: "Bài toán đếm liên kết Hydrogen lặp lại để chắc điểm: `A–T` có **2** liên kết H, `G–C` có **3** liên kết H. Muốn giảm **đúng 2 liên kết H** → mất **1 cặp A–T**!",
      steps: [
        "**Bước 1 — Tính số liên kết H thay đổi ở từng đáp án**:",
        "• Thêm 1 cặp `A–T` → tăng `+2` liên kết H.",
        "• Thay `G–C` bằng `A–T` → giảm `1` liên kết H (`3 - 2 = 1`).",
        "• **Mất 1 cặp `A–T`** → giảm đúng **`2` liên kết H**!",
        "• Thay `A–T` bằng `G–C` → tăng `+1` liên kết H."
      ],
      wrongReasons: {
        0: "**Thêm** 1 cặp `A–T` làm **TĂNG** thêm 2 liên kết hydrogen chứ không phải giảm.",
        1: "Thay 1 cặp `G–C` (3 H) bằng 1 cặp `A–T` (2 H) chỉ làm giảm **`1`** liên kết H thôi!",
        3: "Thay 1 cặp `A–T` (2 H) bằng 1 cặp `G–C` (3 H) làm **TĂNG** thêm 1 liên kết H."
      }
    },

    // ======================== CHỦ ĐỀ 2 (8 CÂU) ========================
    "pdf_mc58": {
      concept: "Cơ sở tế bào học của sự **phân li đồng đều các allele** trong giảm phân: **allele nằm trên NST**, nên khi 2 chiếc của cặp NST tương đồng chia đôi về 2 cực tế bào thì 2 allele cũng chia đều theo!",
      steps: [
        "**Bước 1 — Vị trí của 2 allele (`A` và `a`)**: Nằm ở **2 locus tương ứng trên 2 chiếc khác nhau của cặp NST tương đồng** (1 chiếc chứa `A`, 1 chiếc chứa `a`).",
        "**Bước 2 — Sự kiện giảm phân I**: Cặp NST tương đồng tách nhau ra đi về 2 cực → 1 cực nhận `A`, cực kia nhận `a` → tạo 50% `A` và 50% `a`."
      ],
      wrongReasons: {
        0: "Hai chromatid trong **1 NST kép** (sau nhân đôi bình thường) chỉ mang **2 bản sao giống hệt nhau** (`A` và `A`), không chứa cặp allele khác nhau `A` và `a`!",
        2: "Gene quy luật Mendel nằm **trong nhân trên NST**, không phải phân bố ngẫu nhiên trôi nổi trong tế bào chất.",
        3: "Mỗi NST mang **hàng trăm tới hàng nghìn gene** (tạo thành một nhóm gene liên kết), hoàn toàn không phải chỉ mang 1 gene duy nhất."
      }
    },
    "pdf_mc59": {
      concept: "Quy tắc đếm nhanh **số loại giao tử tối đa** của một kiểu gene: Tách riêng **từng cặp NST độc lập** đếm số loại giao tử của cặp đó rồi **NHÂN** tất cả lại!",
      steps: [
        "**Bước 1 — Cặp NST số 1 (`Aa`)**: Dị hợp 1 cặp → tạo **2 loại** giao tử (`A, a`).",
        "**Bước 2 — Cặp NST số 2 (`Bb`)**: Dị hợp 1 cặp → tạo **2 loại** giao tử (`B, b`).",
        "**Bước 3 — Cặp NST số 3 (`DE/de`, liên kết hoàn toàn!)**: Vì D và E **dính chặt hoàn toàn** không hoán vị, cả thanh trên `DE` đi chung và thanh dưới `de` đi chung → chỉ tạo **2 loại** giao tử (`DE, de`)!",
        "**Bước 4 — Nhân tất cả lại**: Tổng số loại giao tử = `2 × 2 × 2` = **`8`**."
      ],
      wrongReasons: {
        0: "`4` chỉ đúng nếu bạn tính thiếu một cặp (chẳng hạn `2 × 2 = 4`), quên mất cơ thể có tận 3 nhóm NST độc lập (`Aa`, `Bb`, `DE/de`).",
        1: "`6` bị **CỘNG** nhầm (`2 + 2 + 2 = 6`) thay vì **NHÂN** (`2 × 2 × 2 = 8`)!",
        3: "**`16`** (`2⁴`) chỉ đúng nếu 4 cặp gene `A, B, D, E` **phân li độc lập** hoặc cặp `DE/de` **có hoán vị gene** (cho 4 loại: `DE, de, De, dE`). Đề nói rõ **D và E liên kết hoàn toàn**, nên `DE/de` chỉ cho **2 loại** thôi (`2 × 2 × 2 = 8`)!"
      }
    },
    "pdf_mc61": {
      concept: "Phân biệt 2 khái niệm dễ lộn: **Locus** là *địa chỉ căn nhà* (vị trí xác định trên NST). **Allele** là *những kiểu thiết kế khác nhau của cùng 1 ngôi nhà* tại địa chỉ đó (trình tự nucleotide hơi khác nhau, vd `A` vs `a`).",
      steps: [
        "**Bước 1 — Đọc kỹ mô tả**: '*tại một locus xác định*', 2 NST mang các trình tự nu khác nhau của **cùng một gene**.",
        "**Bước 2 — Khớp định nghĩa**: Chúng chính là **hai allele của cùng một gene**."
      ],
      wrongReasons: {
        0: "Hai gene **không allele** nằm ở **2 locus khác nhau**, quy định các sản phẩm khác nhau, không nằm tại cùng 1 locus.",
        2: "Một gene trên 1 cặp NST tương đồng chỉ chiếm **1 locus xác định**, chứ không có chuyện hai trình tự khác nhau ở cùng chỗ lại gọi là 'hai locus'.",
        3: "Nhóm gene liên kết là tập hợp **nhiều gene khác nhau** nằm dọc trên cùng một NST."
      }
    },
    "pdf_mc62": {
      concept: "**Locus** = đếm theo **hàng ngang** (mỗi cặp vị trí đối diện nhau trên 2 chiếc NST tương đồng là 1 locus). **Cặp dị hợp** = 2 chữ tại hàng ngang đó **khác kiểu nhau** (1 hoa, 1 thường).",
      steps: [
        "**Bước 1 — Đếm số locus từ trên xuống dưới trên hình**: Hàng 1 (`A / a`), Hàng 2 (`B / B`), Hàng 3 (`d / d`), Hàng 4 (`E / e`) → có **4 locus gene**.",
        "**Bước 2 — Đếm cặp allele dị hợp (khác nhau)**:",
        "• `A / a`: chữ hoa + chữ thường → **dị hợp** (1)",
        "• `B / B`: giống hệt nhau → đồng hợp trội",
        "• `d / d`: giống hệt nhau → đồng hợp lặn",
        "• `E / e`: chữ hoa + chữ thường → **dị hợp** (2)",
        "**Bước 3 — Kết luận**: Có **4 locus gene và 2 cặp allele dị hợp**."
      ],
      wrongReasons: {
        0: "Có 8 chữ cái trên 2 chiếc NST, nhưng mỗi cặp chữ đối xứng nằm tại **cùng 1 locus** (cùng 1 gene), nên chỉ có **4 locus**, không phải 8 locus của 8 gene.",
        1: "Có 4 locus đúng rồi, nhưng `B/B` và `d/d` là **đồng hợp**; chỉ có `A/a` và `E/e` là dị hợp nên chỉ có **2 cặp dị hợp**, không phải 3.",
        3: "Bạn bị **đảo ngược** giữa số locus (4) và số cặp dị hợp (2)!"
      }
    },
    "pdf_mc63": {
      concept: "Trong tế bào sinh dưỡng, 1 chiếc NST trong cặp tương đồng có nguồn gốc từ **bố**, 1 chiếc từ **mẹ** — nên chúng xếp cùng thứ tự các gene nhưng nội dung chữ cái tại một số locus có thể mang **các allele khác nhau** (`A` vs `a`).",
      steps: [
        "**Bước 1 — Xác định nguồn gốc cặp NST tương đồng**: 1 chiếc nhận từ bố, 1 chiếc nhận từ mẹ.",
        "**Bước 2 — Giải thích hiện tượng**: Vì thế các gene xếp cùng trật tự nhưng tại những locus tương ứng có thể tồn tại **các allele khác nhau của cùng 1 gene** (ví dụ `A` và `a`)."
      ],
      wrongReasons: {
        1: "Hai NST **tương đồng** luôn mang **cùng một bộ gene giống nhau** theo cùng trật tự (chỉ khác nhau về allele chứ không mang các gene hoàn toàn khác loại).",
        2: "Mỗi gene có **locus cố định xác định** trên NST, hoàn toàn không phân bố ngẫu nhiên lộn xộn.",
        3: "Các allele của cùng một gene bắt buộc nằm ở **CÙNG một vị trí locus tương ứng** trên cặp NST tương đồng, không thể nằm lệch chỗ nhau."
      }
    },
    "pdf_mc64": {
      concept: "Kiểm tra từng câu nhận định **(1) → (4)** theo đúng tính chất bản đồ NST và locus.",
      steps: [
        "**(1) ĐÚNG**: Các gene nằm nối tiếp nhau dọc theo chiều dài phân tử DNA trong NST.",
        "**(2) ĐÚNG**: Các allele của cùng 1 gene nằm tại cùng vị trí locus đối ứng trên cặp NST tương đồng.",
        "**(3) SAI**: Mật độ gene giữa các NST và giữa các vùng trên 1 NST là **khác nhau rất rõ** (có vùng giàu gene, có vùng tâm động/đầu mút hầu như không có gene mã hóa).",
        "**(4) ĐÚNG**: Nếu đồng hợp (`AA`) thì giống nhau; nếu dị hợp (`Aa`) thì khác nhẹ ở điểm đột biến.",
        "**Kết luận**: Có **3 phát biểu đúng** `(1, 2, 4)`."
      ],
      wrongReasons: {
        0: "Bị thiếu quá nhiều: cả (1), (2), (4) đều là những kiến thức chuẩn về sự phân bố gene trên NST.",
        1: "Bị thiếu 1 phát biểu đúng (trong 3 ý (1), (2), (4)).",
        3: "Bạn đã chọn nhầm ý **(3)** là đúng! Thực tế mật độ gene trên các NST **không hề giống nhau** (ví dụ NST X có rất nhiều gene còn NST Y nhỏ mang rất ít gene)."
      }
    },
    "pdf_mc66": {
      concept: "Gặp câu đếm nhóm ý đúng **(1)–(4)**, bí quyết nhanh nhất là **tìm ngay ý SAI rõ ràng để loại trừ các đáp án có chứa số đó**!",
      steps: [
        "**Bước 1 — Soi ý (1)**: 'Sự phân li của *tất cả* NST đơn về *một cực* tế bào' → **SAI NGAY LẬP TỨC!** Bình thường NST phải chia đều về **HAI cực** tế bào; chạy hết về 1 cực là đột biến gây chết/đa bội chứ không phải diễn biến bình thường.",
        "**Bước 2 — Loại sạch đáp án chứa số 1**: Loại ngay `1, 3, 4` và `1, 2, 3, 4` — chỉ còn lại `(2, 4)` hoặc `(2, 3, 4)`.",
        "**Bước 3 — Kiểm tra (3) thụ tinh**: Sự tổ hợp ngẫu nhiên giữa các giao tử đực và cái trong **thụ tinh** chính là bước khép kín tạo **biến dị tổ hợp** → **(2), (3), (4)** đều đúng!"
      ],
      wrongReasons: {
        0: "Có chứa ý **(1)** sai hoàn toàn (NST phân li về **hai cực**, không phải một cực!).",
        1: "Bỏ sót ý **(3)**: chính sự kết hợp ngẫu nhiên của các giao tử khác nhau trong **thụ tinh** mới kết hợp lại tạo ra vô số tổ hợp kiểu gene mới ở đời con!",
        3: "Có chứa ý **(1)** sai hoàn toàn: ở kì sau nguyên phân, các NST đơn trong mỗi NST kép phải phân li đồng đều về **hai cực** tế bào (chạy hết về một cực là rối loạn phân bào, không phải diễn biến bình thường tạo biến dị tổ hợp)."
      }
    },
    "pdf_mc68": {
      concept: "**BẪY NGUYÊN PHÂN KÌ SAU**: Ở kì trung gian (pha S), DNA và từng gene nhân đôi hết (`AaBb → AAaaBBbb`), tồn tại dưới dạng `2n` NST **KÉP** (`4n` chromatid). Tới **kì sau**, mỗi NST kép tách tâm động làm đôi → biến thành **`4n` NST ĐƠN**, nhưng tất cả **chưa cắt tế bào chất**, vẫn nằm chung trong **1 tế bào** nên bộ allele lúc đó vẫn là **`AAaaBBbb`**!",
      steps: [
        "**Bước 1 — Tính số NST đơn ở kì sau nguyên phân**: Ban đầu `2n = 24`. Ở kì sau nguyên phân, 24 NST kép tách đôi thành `2 × 24` = **`48 NST đơn`** (lúc này đang dạt về 2 cực nhưng vẫn trong 1 tế bào).",
        "**Bước 2 — Xác định thành phần allele lúc chưa tách 2 tế bào con**: Vì chưa kết thúc kì cuối nên toàn bộ vật chất đã nhân đôi từ pha S vẫn nằm trong tế bào đó → **`AAaaBBbb`**."
      ],
      wrongReasons: {
        0: "Thành phần allele `AAaaBBbb` đúng rồi, nhưng ở **kì sau** mỗi NST kép đã tách thành 2 NST đơn nên số lượng NST đơn phải gấp đôi thành **`48`**, không còn là `24` nữa!",
        2: "`48 NST đơn` đúng rồi, nhưng ghi thành phần allele `AaBb` lại **quên rằng trước khi tách đơn thì DNA đã nhân đôi** ở kì trung gian thành `AAaaBBbb`!",
        3: "`24 NST đơn; AaBb` là trạng thái của tế bào bình thường lúc **chưa bước vào nhân đôi (pha G1)** hoặc sau khi đã chia xong về tế bào con mới, KHÔNG phải ở **kì sau**."
      }
    },

    // ======================== CHỦ ĐỀ 3 (21 CÂU) ========================
    "pdf_mc69": {
      concept: "Gặp chữ **'trao đổi giữa HAI NST KHÔNG TƯƠNG ĐỒNG'** (khác cặp, khác bộ gene), nhớ ngay tới **Đột biến chuyển đoạn**.",
      steps: [
        "**Bước 1 — Phân biệt 4 dạng cấu trúc NST**: Mất đoạn (bị cắt mất), Lặp đoạn (thừa đoạn), Đảo đoạn (quay ngược 180° trên cùng 1 NST), **Chuyển đoạn** (di chuyển/đổi đoạn sang chỗ khác hoặc NST khác).",
        "**Bước 2 — Chốt đáp án**: Trao đổi đoạn giữa 2 NST không tương đồng là **Chuyển đoạn**."
      ],
      wrongReasons: {
        0: "**Mất đoạn** chỉ là bị đứt rơi mất 1 đoạn khỏi NST, không có sự đổi qua lại với NST khác.",
        1: "**Lặp đoạn** xảy ra do trao đổi chéo không cân giữa 2 NST **tương đồng**, không phải trao đổi đoạn giữa 2 NST khác cặp.",
        2: "**Đảo đoạn** chỉ diễn ra trên nội bộ **1 chiếc NST** (cắt đoạn ra quay ngược 180° rồi nối lại)."
      }
    },
    "pdf_mc71": {
      concept: "So sánh **chiều dài NST** sau đột biến: **Mất đoạn → ngắn lại**; **Lặp đoạn → dài ra**; **Đảo đoạn / Chuyển đoạn trong 1 NST → độ dài không đổi**.",
      steps: [
        "**Bước 1 — Đọc từ khóa**: '*kích thước ngắn hơn* so với NST bình thường'.",
        "**Bước 2 — Kết luận**: Chiếc NST đó đã bị **Mất đoạn NST**."
      ],
      wrongReasons: {
        0: "**Đảo đoạn NST** chỉ xoay ngược trật tự gene bên trong, tổng chiều dài NST **giữ nguyên không đổi**.",
        2: "**Lặp đoạn NST** gắn thêm đoạn trùng lặp nên làm NST **dài hơn** bình thường, không phải ngắn hơn.",
        3: "**Chuyển đoạn trong một NST** chỉ dời một đoạn từ vị trí này sang vị trí khác trên cùng NST đó nên độ dài vẫn **không đổi**."
      }
    },
    "pdf_mc72": {
      concept: "Số **bản sao** của một gene chỉ tăng lên khi có một đoạn NST được **chép lặp lại thêm lần nữa** ngay trên chiếc NST ấy.",
      steps: [
        "**Bước 1 — Đối chiếu 4 dạng**: Mất đoạn làm giảm số gene; Đảo đoạn giữ nguyên số gene; Chuyển đoạn tương hỗ đổi đoạn qua lại giữa 2 NST khác nhau.",
        "**Bước 2 — Chốt đáp án**: **Lặp đoạn** chắc chắn gắn thêm bản sao lặp lại nên làm tăng số bản sao của gene."
      ],
      wrongReasons: {
        0: "**Mất đoạn** làm **giảm** (mất bớt) số lượng gene trên NST.",
        1: "**Đảo đoạn** chỉ đổi chiều sắp xếp gene, **không làm thay đổi số lượng hay số bản sao gene**.",
        3: "**Chuyển đoạn** có thể là chuyển đoạn tương hỗ (đổi ngang qua NST khác) hoặc chuyển đoạn trên 1 NST nên không chắc chắn tăng số bản sao của gene trên NST."
      }
    },
    "pdf_mc73": {
      concept: "Hãy tưởng tượng 2 chiếc NST tương đồng xếp lệch nhau lúc tiếp hợp rồi cắt trao đổi: Chiếc bị cướp mất 1 khúc → **Mất đoạn**; chiếc nhận ké thêm khúc đó → **Lặp đoạn**!",
      steps: [
        "**Bước 1 — Hình dung cơ chế trao đổi chéo không cân**: 2 chromatid khác nguồn cùng cặp tương đồng bắt chéo lệch vị trí.",
        "**Bước 2 — Kết quả**: Một chromatid thừa ra 1 đoạn (**lặp đoạn**), chromatid còn lại thiếu đúng đoạn đó (**mất đoạn**)."
      ],
      wrongReasons: {
        1: "**Đảo đoạn** phát sinh do 1 NST đứt ở 2 chỗ rồi tự nối ngược lại, không phải do trao đổi chéo không cân giữa 2 chromatid.",
        2: "**Chuyển đoạn** xảy ra giữa **2 NST KHÔNG tương đồng**, còn đề nói rõ là *'trong một cặp NST tương đồng'*!",
        3: "**Chuyển đoạn tương hỗ** diễn ra giữa **2 NST KHÔNG tương đồng**, không phải trong 1 cặp tương đồng."
      }
    },
    "pdf_mc74": {
      concept: "**Ứng dụng thực tiễn của Mất đoạn nhỏ**: Đoạn NST nào chứa toàn gene xấu gây sâu bệnh/năng suất kém, nhà chọn giống dùng đột biến **mất đoạn nhỏ** để cắt vứt nó đi mà cây vẫn sống khỏe!",
      steps: [
        "**Bước 1 — Xác định mục tiêu**: *'Loại bỏ các gene bất lợi'* nghĩa là làm cho nó **mất khỏi NST**.",
        "**Bước 2 — Chọn dạng đột biến**: **Mất đoạn** (nhỏ)."
      ],
      wrongReasons: {
        1: "**Lặp đoạn** giữ nguyên thậm chí nhân đôi thêm gene, thường dùng để tăng hoạt tính enzyme (vd tăng amylase đại mạch làm bia) chứ không loại bỏ gene xấu.",
        2: "**Đảo đoạn** chỉ xoay ngược chứ không xóa bỏ gene xấu khỏi NST.",
        3: "**Chuyển đoạn** thường chuyển sang NST khác trong tế bào (nên gene đó vẫn còn trong tế bào) hoặc chuyển đoạn nhỏ đưa gene quý từ loài dại sang cây trồng, chứ không dùng để xóa bỏ đơn thuần."
      }
    },
    "pdf_mc75": {
      concept: "Muốn chiếc NST nhận **tăng thêm số lượng gene**: Hoặc tự **lặp thêm bản sao** của mình (**Lặp đoạn**), hoặc nhận hẳn đoạn NST từ chiếc khác bắn sang mà không cho lại gì (**Chuyển đoạn không tương hỗ**).",
      steps: [
        "**Bước 1 — Lọc các dạng KHÔNG làm tăng số gene**: Mất đoạn (giảm gene), Đảo đoạn (số gene giữ nguyên).",
        "**Bước 2 — Chọn 2 dạng làm tăng**: **Lặp đoạn** và **Chuyển đoạn không tương hỗ** (ở NST nhận đoạn mới)."
      ],
      wrongReasons: {
        0: "**Đảo đoạn** không làm tăng số lượng gene (chỉ đảo ngược trật tự gene sẵn có).",
        2: "**Mất đoạn** làm **giảm** bớt số lượng gene trên NST.",
        3: "**Đảo đoạn** không làm tăng số gene trên NST."
      }
    },
    "pdf_mc76": {
      concept: "Ý nghĩa tiến hóa kinh điển của **Lặp đoạn**: Khi 1 gene được nhân thành 2 bản sao giống hệt nhau, 1 bản tiếp tục làm việc cũ cho tế bào sống, bản dư thừa còn lại tha hồ 'thử nghiệm' đột biến mới để tạo thành **gene mới, protein chức năng mới**!",
      steps: [
        "**Bước 1 — Đọc bối cảnh**: Hai gene khác chức năng (*α-lactalbumin* tạo sữa và *enzyme lysozyme*) được tiến hóa phân hóa từ **1 gene gốc ban đầu**.",
        "**Bước 2 — Chốt cơ chế**: Nhờ **Lặp đoạn NST** tạo 2 bản sao của gene gốc, rồi 1 bản sao tích lũy đột biến tiến hóa thành gene mới."
      ],
      wrongReasons: {
        0: "**Mất đoạn** xóa bớt gene đi nên không thể từ 1 gene nhân thành 2 gene phân hóa khác chức năng.",
        1: "**Đảo đoạn** chỉ đổi chiều vị trí của gene chứ không nhân đôi tạo thêm bản sao gene mới.",
        3: "**Chuyển đoạn** chỉ đổi chỗ gene sang NST khác chứ tự nó không tạo ra bản sao thừa để phân hóa chức năng."
      }
    },
    "pdf_mc77": {
      concept: "Cứ tưởng tượng một nhà máy: **Thừa** thêm công nhân (lặp đoạn) thì hơi tốn cơm chút nhưng vẫn chạy được; **Thiếu/Mất** hẳn kỹ sư trưởng (mất đoạn) thì nhà máy sập tiệm luôn!",
      steps: [
        "**Bước 1 — So sánh bản chất**: Mất đoạn làm **biến mất hẳn nhiều gene quan trọng** trên NST, còn lặp đoạn chỉ dư thêm bản sao.",
        "**Bước 2 — Hậu quả**: Thiếu hụt các protein thiết yếu gây **mất cân bằng hệ gene nghiêm trọng**, dễ chết hoặc giảm sức sống nặng hơn hẳn lặp đoạn."
      ],
      wrongReasons: {
        0: "Mất đoạn làm **mất/giảm** sản phẩm của gene chứ không phải 'tăng quá mức'.",
        2: "Mất đoạn là đột biến **cấu trúc NST** (một chiếc NST bị ngắn đi), **KHÔNG làm thay đổi tổng số lượng NST** (`2n` vẫn giữ nguyên).",
        3: "Lặp đoạn chỉ thêm bản sao nguyên vẹn của gene đó chứ không làm 'biến đổi cấu trúc bậc một của toàn bộ protein trong cơ thể'."
      }
    },
    "pdf_mc78": {
      concept: "Từ khóa nhìn phát ăn ngay: **'đứt ra và gắn trở lại ... theo chiều ngược lại'** = **Đảo đoạn**!",
      steps: [
        "**Bước 1 — Mô phỏng**: Ví dụ `ABCDE` bị đứt khúc `BCD`, quay ngược `180°` thành `DCB` rồi nối lại ngay vào NST ban đầu thành `ADCBE`.",
        "**Bước 2 — Gọi tên**: Đó chính là **đột biến đảo đoạn**."
      ],
      wrongReasons: {
        0: "**Mất đoạn** là đoạn bị đứt rơi ra ngoài luôn và bị tiêu biến, không gắn lại.",
        1: "**Lặp đoạn** là thêm một bản sao đoạn giống y hệt đoạn cũ, không phải quay ngược đoạn sẵn có.",
        3: "**Chuyển đoạn** là đoạn bị đứt ra rồi gắn sang **vị trí mới trên cùng NST hoặc sang NST khác**, chứ không phải xoay ngược chiều ngay tại chỗ."
      }
    },
    "pdf_mc80": {
      concept: "Tại sao **quả không hạt** (dưa hấu 3n, nho 3n, chuối 3n) lại bắt nguồn từ đa bội **lẻ (`3n`)**? Vì số **3 là số lẻ**, khi giảm phân chia đôi về 2 cực không thể chia đều `3 : 2 = 1,5`, làm rối loạn giao tử → cây bất thụ (không tạo hạt)!",
      steps: [
        "**Bước 1 — Kiểm tra quá trình giảm phân ở cây tam bội (`3n`)**: Trong tế bào có 3 chiếc NST cho mỗi nhóm tương đồng (số lẻ). Khi giảm phân, sự tiếp hợp và phân li thành 2 cực bị rối loạn nặng (chiếc 2 đi bên trái, chiếc 1 đi bên phải lung tung).",
        "**Bước 2 — Hậu quả**: Hầu như không tạo được giao tử bình thường (bất thụ) → không thụ tinh tạo hạt → ra **quả to không hạt**."
      ],
      wrongReasons: {
        0: "Cây tam bội vẫn ra hoa có nhị, nhụy bình thường (thậm chí cơ quan sinh dưỡng, hoa quả còn to hơn cây 2n).",
        1: "**Nguyên phân** chỉ cần nhân đôi từng chiếc NST rồi tách đôi bình thường nên cây tam bội **vẫn nguyên phân sinh trưởng rất tốt** (nếu không nguyên phân được thì cây đã chết chứ không lớn thành quả to được!).",
        3: "Thậm chí cây đa bội 3n còn sản sinh nhiều hormone sinh trưởng hơn giúp quả phát triển to hơn bình thường, không phải do thiếu hormone."
      }
    },
    "pdf_mc81": {
      concept: "**Lệch bội** (`2n + 1`, `2n - 1`) là chỉ hỏng **1 (hoặc một vài) cặp NST**, KHÔNG phải tất cả các cặp (`3n`, `4n` đa bội mới là toàn bộ các cặp!).",
      steps: [
        "**Bước 1 — Soi hình 8**: Cặp NST nhỏ vẫn phân li 1–1 bình thường; chỉ có **một cặp NST lớn không phân li** trong giảm phân.",
        "**Bước 2 — Hệ quả**: Tạo ra giao tử thừa 1 chiếc `(n+1)` và giao tử thiếu 1 chiếc `(n-1)`."
      ],
      wrongReasons: {
        0: "Nếu **tất cả** các cặp NST cùng không phân li trong giảm phân thì sẽ tạo giao tử **`2n`**, dẫn tới **đột biến ĐA BỘI (`3n, 4n`)**, chứ không phải lệch bội `(n+1)` và `(n-1)`!",
        1: "Trao đổi chéo không cân gây **lặp đoạn và mất đoạn** (đột biến cấu trúc NST), không tạo giao tử `(n+1)` và `(n-1)`.",
        3: "Nhân đôi ở pha S tạo chromatid chị em; việc chia sai số lượng NST vào giao tử `(n+1)` và `(n-1)` xảy ra do thoi phân bào kéo sai ở **kì sau giảm phân** (không phân li)."
      }
    },
    "pdf_mc82": {
      concept: "**Hiệu ứng vị trí của Đảo đoạn**: Giống như một học sinh giỏi ngồi bàn đầu học rất tốt, bị dời xuống góc cuối lớp gần khu ồn ào thì... ngừng hoạt động! Một gene nằm yên bình thường bị đảo đoạn dời sang vùng dị nhiễm sắc đóng xoắn chặt có thể bị **tắt/ngừng hoạt động**.",
      steps: [
        "**Bước 1 — Đọc từ khóa**: Gene *'được chuyển sang vị trí mới làm ngừng hoạt động'* (trên NST) mà không làm mất gene.",
        "**Bước 2 — Chốt đáp án**: Trong 4 phương án, **đảo đoạn** (làm đổi vị trí gene trên NST) có thể thay đổi mức độ hoạt động hoặc bất hoạt gene tại chỗ mới."
      ],
      wrongReasons: {
        0: "**Mất đoạn** là xóa mất hẳn gene đó khỏi tế bào luôn chứ không phải chuyển gene sang vị trí mới.",
        1: "**Đa bội hóa** tăng nguyên cả bộ NST (`2n → 4n`), không dời gene sang vị trí mới trên NST.",
        2: "**Lặp đoạn** tăng thêm bản sao nên thường làm **tăng** lượng sản phẩm của gene chứ không dời vị trí để bất hoạt gene cũ."
      }
    },
    "pdf_mc83": {
      concept: "Mỗi NST = 1 **nhóm gene liên kết**. Muốn gene từ nhóm liên kết này nhảy sang nhóm liên kết khác thì nó phải **nhảy từ NST này sang NST không tương đồng khác** = **Chuyển đoạn**!",
      steps: [
        "**Bước 1 — Hiểu 'nhóm gene liên kết'**: Mỗi NST mang 1 nhóm gene liên kết riêng.",
        "**Bước 2 — Xác định dạng đổi nhóm liên kết**: Chỉ có **Chuyển đoạn** (giữa 2 NST không tương đồng) mới đưa gene từ NST này sang nằm trên NST khác."
      ],
      wrongReasons: {
        0: "**Lặp đoạn** xảy ra trên NST thuộc cùng nhóm liên kết đó nên không đưa gene sang nhóm liên kết khác.",
        2: "**Mất đoạn** làm rơi mất gene ra ngoài, không chuyển nó sang NST khác.",
        3: "**Đảo đoạn** chỉ quay ngược gene ngay tại chỗ trên cùng 1 NST (cùng nhóm liên kết)."
      }
    },
    "pdf_mc84": {
      concept: "Đảo đoạn có 2 loại: **Chứa tâm động** (đoạn quay 180° ôm luôn cái cục tròn tâm động ở giữa) và **Không chứa tâm động** (chỉ quay ở một cánh NST).",
      steps: [
        "**Bước 1 — Quan sát hình 1**: Đoạn bị đứt gãy gồm `D – E – tâm động – F` quay ngược `180°` thành `F – tâm động – E – D` tạo trình tự mới `ABCFEDGH`.",
        "**Bước 2 — Kết luận**: Vì cục **tâm động nằm gọn bên trong đoạn quay** nên đây là **đảo đoạn nhiễm sắc thể có chứa tâm động**."
      ],
      wrongReasons: {
        1: "Chữ cái từ `A` đến `H` vẫn đủ 8 đoạn trên NST mới (`ABCFEDGH`), **không bị mất đoạn nào**.",
        2: "Không phải mất đoạn (và mất hẳn tâm động sẽ làm NST không gắn được thoi phân bào và bị tiêu biến).",
        3: "Nhìn trực tiếp vào hình thấy **tâm động (nút tròn)** nằm giữa E và F đã tham gia quay ngược chiều cùng đoạn đứt nên phải là **có chứa tâm động**, không phải 'không chứa tâm động'."
      }
    },
    "pdf_mc85": {
      concept: "Câu hỏi tổng hợp **cơ chế phát sinh đột biến cấu trúc NST**: gồm **CẢ 3** tác nhân cơ học/phân tử: (1) Đứt gãy NST, (2) Ảnh hưởng tự nhân đôi DNA, (3) Tiếp hợp / trao đổi chéo không đều giữa các chromatid.",
      steps: [
        "**Bước 1 — Liệt kê 3 cơ chế chuẩn**: (1) Đứt gãy NST, (2) Ảnh hưởng tự nhân đôi DNA, (3) Tiếp hợp / trao đổi chéo không đều giữa các chromatid.",
        "**Bước 2 — So sánh 4 phương án**: Phương án đúng là phương án đầy đủ nhất gộp **cả 3 ý trên**, còn 3 phương án kia đều bị thiếu bớt 1–2 cơ chế."
      ],
      wrongReasons: {
        1: "Phương án này bị **thiếu** cơ chế *'tiếp hợp hoặc trao đổi chéo không đều giữa các chromatid'* (vốn tạo mất đoạn và lặp đoạn).",
        2: "Phương án này bị **thiếu** nguyên nhân trực tiếp do *'đứt gãy NST hoặc rối loạn tự nhân đôi DNA'*.",
        3: "Phương án này viết **thiếu** vai trò của rối loạn tự nhân đôi DNA."
      }
    },
    "pdf_mc87": {
      concept: "Mỗi vị trí khác nhau trên NST chứa các **gene hoàn toàn khác nhau** (vị trí này giữ gene màu mắt, vị trí kia giữ gene chiều dài cánh...) → mất chỗ khác nhau thì bệnh/kiểu hình khác nhau!",
      steps: [
        "**Bước 1 — Xác định quy luật vị trí gene**: Các vùng khác nhau (và các NST khác nhau) mang những gene khác nhau quy định những tính trạng khác nhau.",
        "**Bước 2 — Chốt phát biểu đúng**: Đáp án đúng là *Các đột biến mất đoạn NST ở các vị trí khác nhau có thể biểu hiện kiểu hình khác nhau*."
      ],
      wrongReasons: {
        0: "Mất ở 2 vị trí khác nhau trên cùng 1 NST sẽ mất **2 nhóm gene khác nhau** → biểu hiện kiểu hình **khác nhau**, không thể giống nhau.",
        1: "Mất trên các NST khác nhau (ví dụ mất trên NST số 5 gây hội chứng mèo kêu vs mất trên NST khác) làm mất các gene khác nhau hoàn toàn → kiểu hình khác nhau.",
        2: "Mất độ dài khác nhau (ví dụ mất 1 đoạn ngắn ít gene vs mất đoạn dài rất nhiều gene) sẽ gây hậu quả nặng nhẹ khác nhau, không thể giống nhau."
      }
    },
    "pdf_mc89": {
      concept: "Mẹo nhìn hình đọc ngay bản chất: Kiểm tra xem 2 chiếc NST trên hình có **cùng dãy chữ cái `A–H` giống nhau** không! Nếu giống nhau = **2 NST TƯƠNG ĐỒNG** → trao đổi chéo không cân tạo **Lặp đoạn + Mất đoạn** (KHÔNG phải Chuyển đoạn tương hỗ)!",
      steps: [
        "**Bước 1 — Soi hình vẽ**: Hai NST đều mang cùng trình tự gene `A B C D E F G H` (tương đồng!). Sau trao đổi lệch, 1 chiếc thành `A B C D E H` (**mất đoạn FG**), chiếc kia thành `A B C D E F G F G H` (**lặp đoạn FG**).",
        "**Bước 2 — Tìm phát biểu SAI**: Phương án viết *'Đây là dạng đột biến chuyển đoạn tương hỗ giữa 2 nhiễm sắc thể'* → **SAI ngay** vì chuyển đoạn tương hỗ chỉ xảy ra giữa 2 NST **không tương đồng** mang các gene khác nhau!"
      ],
      wrongReasons: {
        1: "Đề tìm phát biểu **SAI**, nhưng nhận định này **ĐÚNG** (lặp đoạn làm tăng biểu hiện gene, mất đoạn làm giảm/mất biểu hiện gene).",
        2: "Đề tìm phát biểu **SAI**, nhưng nhận định này **ĐÚNG** theo tài liệu tham chiếu của đề (mất/lặp đoạn trên NST số 1 thường ảnh hưởng nghiêm trọng đến sinh sản).",
        3: "Đề tìm phát biểu **SAI**, nhưng nhận định này **ĐÚNG** theo SGK Sinh học 12 (lặp đoạn ở gene mã hóa α-synuclein trên NST số 4 liên quan bệnh Parkinson)."
      }
    },
    "pdf_mc90": {
      concept: "**BẪY NGUYÊN PHÂN KINH ĐIỂN**: Quan sát rõ hình dạng và kích thước đặc trưng của NST tốt nhất vào **KÌ GIỮA** (khi NST đóng xoắn cực đại và xếp thành 1 hàng ngang trên mặt phẳng xích đạo), **KHÔNG phải kì đầu**!",
      steps: [
        "**Bước 1 — Tìm ý SAI**:",
        "• **Đúng**: NST nhân thực cấu tạo từ DNA và protein histone.",
        "• **Đúng**: Vùng đầu mút bảo vệ giúp các NST không dính vào nhau.",
        "• **Đúng**: Mỗi loài có bộ NST đặc trưng về hình thái, cấu trúc, số lượng gene.",
        "• **SAI (đáp án cần chọn)**: NST co xoắn cực đại dễ nhìn rõ nhất vào **KÌ GIỮA**, không phải kì đầu!"
      ],
      wrongReasons: {
        0: "Phát biểu này **ĐÚNG** (NST cấu tạo từ DNA quấn quanh protein histone) — mà đề yêu cầu tìm phát biểu **SAI**.",
        1: "Phát biểu này **ĐÚNG** (đầu mút NST bảo vệ và chống dính nối các đầu NST) — mà đề yêu cầu tìm câu **SAI**.",
        2: "Phát biểu này **ĐÚNG** (bộ NST đặc trưng ổn định của loài) — mà đề yêu cầu tìm câu **SAI**."
      }
    },
    "pdf_mc91": {
      concept: "Dưa hấu không hạt, nho không hạt, chuối không hạt = **Thể đa bội lẻ (`3n` - tam bội)**!",
      steps: [
        "**Bước 1 — Nhớ cơ chế**: Cây tam bội `3n` có tế bào to (quả to, ngọt) và khi giảm phân cặp 3 chiếc bị rối loạn không chia đều được → không tạo hạt (quả không hạt).",
        "**Bước 2 — Chọn đáp án**: **Đột biến tự đa bội lẻ (`3n`)**."
      ],
      wrongReasons: {
        1: "Đột biến **chuyển đoạn NST** là đột biến cấu trúc (thường gây giảm sức sinh sản nhẹ hoặc biến dị cấu trúc), không phải phương pháp chuẩn tạo giống quả to không hạt `3n`.",
        2: "**Thể ba (`2n + 1`)** là lệch bội chỉ thừa đúng 1 chiếc NST (ở thực vật thường sinh trưởng kém hoặc biến dị hình dạng chứ không tạo bộ `3n` quả to không hạt đồng loạt).",
        3: "**Lặp đoạn NST** chỉ lặp một khúc nhỏ trên 1 NST, không tạo giống tam bội không hạt."
      }
    },
    "pdf_mc92": {
      concept: "**Chú ý chữ KHÔNG TƯƠNG ĐỒNG vs TƯƠNG ĐỒNG**: Chuyển đoạn giữa 2 NST khác nhau chỉ có nghĩa khi chúng thuộc **2 cặp NST KHÔNG TƯƠNG ĐỒNG** (khác bộ gene mới làm thay đổi nhóm liên kết)!",
      steps: [
        "**Bước 1 — Đọc kỹ nhận định sai**: Phương án viết *'Đột biến chuyển đoạn giữa hai NST **tương đồng** làm thay đổi nhóm gene liên kết'*.",
        "**Bước 2 — Bắt lỗi sai kép**: Chuyển đoạn đổi nhóm liên kết chỉ xảy ra giữa **2 NST KHÔNG tương đồng**, còn 2 NST tương đồng vốn đã cùng 1 nhóm liên kết rồi!"
      ],
      wrongReasons: {
        1: "Phát biểu này **ĐÚNG** (đảo đoạn & chuyển đoạn trong 1 NST chỉ đổi trật tự gene, không thêm bớt số gene) — mà đề đang tìm câu **SAI**.",
        2: "Phát biểu này **ĐÚNG** (chuyển đoạn gồm chuyển trong 1 NST và chuyển giữa 2 NST không tương đồng) — mà đề tìm câu **SAI**.",
        3: "Phát biểu này **ĐÚNG** (cắt bên này ghép sang bên kia không tương đồng làm đổi độ dài/hình thái NST) — mà đề tìm câu **SAI**."
      }
    },
    "pdf_mc93": {
      concept: "Con đường hình thành loài mới rất hay thi: **Lai xa** (2 loài khác nhau lai tạo cây lai mang `n₁ + n₂` NST, bị **bất thụ** vì không có cặp tương đồng) + **Đa bội hóa** (gấp đôi lên thành **`2n₁ + 2n₂`** giúp mỗi NST có bạn tương đồng giảm phân bình thường → **hữu thụ**)!",
      steps: [
        "**Bước 1 — Phân tích số NST của cây lai**: Loài 1 cho giao tử `n₁ = 31`; Loài 2 cho giao tử `n₂ = 30`. Cây lai có `31 + 30 = 61 NST` (tất cả đều đứng lẻ loi, không ghép cặp tương đồng nên bất thụ).",
        "**Bước 2 — Cơ chế tạo loài mới hữu thụ *S. anglica***: Cây lai `61 NST` được **đa bội hóa (tăng gấp đôi)** thành `2n₁ + 2n₂ = 62 + 60 = 122 NST` → mỗi NST đều có 1 chiếc giống hệt nó bắt cặp → giảm phân bình thường → **hữu thụ**!"
      ],
      wrongReasons: {
        0: "`61` là số NST của **cây lai bất thụ ban đầu**; sau khi đa bội hóa thành loài mới hữu thụ *S. anglica*, số NST trong tế bào soma phải gấp đôi thành **`122`**, không phải 61!",
        1: "Cây lai xa mang 31 NST của loài 1 và 30 NST của loài 2 (hai bộ đơn bội khác loài nhau) nên tế bào soma của cây lai **KHÔNG có cặp NST tương đồng**.",
        2: "Hai loài *S. alterniflora* và *S. maritima* lai với nhau sinh ra cây lai `61 NST` bị **bất thụ**, đó chính là biểu hiện của **cách li sinh sản sau hợp tử** (có chứ không phải 'không có'!)."
      }
    },

    // ======================== CHỦ ĐỀ 4: MENDEL (13 CÂU) ========================
    "pdf_mc94": {
      concept: "Điều kiện tiên quyết nhất để 2 cặp gene **phân li độc lập** (không dính vào nhau khi tạo giao tử): mỗi cặp phải nằm trên **một cặp NST tương đồng riêng biệt khác nhau**.",
      steps: [
        "**Bước 1 — Xác định vị trí cặp gene**: Cặp `A, a` nằm trên cặp NST số 1 và cặp `B, b` nằm trên cặp NST số 2 (các cặp NST tương đồng khác nhau).",
        "**Bước 2 — Kết luận**: Cặp 1 và cặp 2 chia tách độc lập khi giảm phân → thỏa mãn quy luật phân li độc lập."
      ],
      wrongReasons: {
        1: "Nếu 2 cặp allele nằm trên **CÙNG 1 cặp NST tương đồng và liên kết hoàn toàn**, chúng đi chung thành 1 nhóm (Morgan), KHÔNG tuân theo phân li độc lập nữa!",
        2: "Bố mẹ đem lai ở thí nghiệm Mendel có thể thuần chủng trội (`AABB`) × lặn (`aabb`) hoặc dị hợp (`AaBb × AaBb`), hoàn toàn không bắt buộc cả hai bên đều lặn.",
        3: "1 gene chi phối nhiều tính trạng là hiện tượng **gene đa hiệu**, không phải điều kiện nghiệm đúng của phân li độc lập."
      }
    },
    "pdf_mc95": {
      concept: "**Giảm phân** là quá trình **giảm một nửa** số NST và allele (`2n → n`). Bố mẹ có 2 chữ cái (`Aa`) thì mỗi giao tử bình thường chỉ nhận **1 trong 2 chữ cái đó**!",
      steps: [
        "**Bước 1 — Tách đôi cặp allele `Aa`**: Khi cặp NST tương đồng phân li trong giảm phân bình thường, 1 giao tử nhận chiếc mang `A`, giao tử kia nhận chiếc mang `a`.",
        "**Bước 2 — Kết luận**: Mỗi giao tử chỉ chứa **một allele của cặp, hoặc `A` hoặc `a`** (tỉ lệ 50% : 50%)."
      ],
      wrongReasons: {
        1: "Mỗi giao tử chứa **cả 2 allele `A` và `a`** chỉ xảy ra nếu cặp NST bị **đột biến rối loạn không phân li** (tạo giao tử `n+1`), không phải giảm phân bình thường.",
        2: "Giao tử đơn bội bình thường chỉ mang **1 allele** đơn chiếc (`A` hoặc `a`), KHÔNG mang cặp kép `AA` hay `aa` (trừ trường hợp đột biến giao tử `2n` hoặc không phân li giảm phân II).",
        3: "Trong giao tử trưởng thành cuối cùng sau giảm phân II, NST ở trạng thái **NST ĐƠN** (không còn NST kép mang `A` và `a`)."
      }
    },
    "pdf_mc96": {
      concept: "Nguyên tắc giải mọi bài lai nhiều cặp phân li độc lập: **Cứ tách riêng cặp A với cặp B, tính từng cặp rồi NHÂN tỉ lệ lại** (không bao giờ kẻ bảng 4×2 tốn thời gian)!",
      steps: [
        "**Bước 1 — Tách riêng cặp A (`Aa × Aa`)**: Đời con ra `1 AA : 2 Aa : 1 aa` → kiểu hình **3 hạt vàng (`A_`) : 1 hạt xanh (`aa`)**.",
        "**Bước 2 — Tách riêng cặp B (`Bb × bb`)**: Đời con ra `1 Bb : 1 bb` → kiểu hình **1 hạt trơn (`Bb`) : 1 hạt nhăn (`bb`)**.",
        "**Bước 3 — Nhân phân phối 2 cặp lại**: `(3 : 1) × (1 : 1)` = **`3 : 3 : 1 : 1`** (tương ứng 3 vàng-trơn : 3 vàng-nhăn : 1 xanh-trơn : 1 xanh-nhăn)."
      ],
      wrongReasons: {
        0: "`9 : 3 : 3 : 1` là tỉ lệ của **`AaBb × AaBb`** (`(3:1) × (3:1)`). Nhưng ở đề này bên thứ hai là **`Aabb`** (cặp B là `Bb × bb` chỉ cho `1:1`, không phải `3:1`)!",
        2: "`1 : 1 : 1 : 1` là tỉ lệ của phép lai phân tích **`AaBb × aabb`** (`(1:1) × (1:1)`), còn ở đây cặp A là `Aa × Aa` (cho `3:1`)!",
        3: "`3 : 1` mới chỉ là tỉ lệ của **1 cặp** tính trạng (`Aa × Aa`), thiếu mất sự phân li `1 : 1` của cặp B (`Bb × bb`)."
      }
    },
    "pdf_mc97": {
      concept: "**Tế bào sinh dưỡng (`2n` - lưỡng bội)** luôn có `2` chiếc NST cho mỗi loại (1 từ bố, 1 từ mẹ), nên mỗi gene cũng tồn tại thành **từng cặp tương đồng** (2 allele: `AA`, `Aa` hoặc `aa`).",
      steps: [
        "**Bước 1 — So sánh trạng thái trong tế bào sinh dưỡng (`2n`) vs giao tử (`n`)**: Tế bào sinh dưỡng mang 2 NST cho mỗi cặp (1 từ bố, 1 từ mẹ).",
        "**Bước 2 — Chốt đáp án**: Các nhân tố di truyền tồn tại thành **từng cặp tương đồng** (ví dụ `AA, Aa, aa`)."
      ],
      wrongReasons: {
        0: "Tồn tại thành **chiếc riêng lẻ** là trạng thái trong **giao tử (`n`)**, không phải tế bào sinh dưỡng (`2n`).",
        2: "'Chuỗi đơn' thường dùng mô tả cấu trúc mạch RNA hoặc polypeptide, không phải cách tồn tại các cặp allele trong tế bào sinh dưỡng.",
        3: "Nhóm liên kết dùng để chỉ **nhiều gene khác nhau** cùng nằm trên 1 NST (khái niệm của Morgan), không phải 2 bản sao của 1 cặp nhân tố di truyền Mendel."
      }
    },
    "pdf_mc98": {
      concept: "Phân tích chuẩn xác theo đề bài: Bố mẹ đều **tóc xoăn (`A_`)** mà sinh **con gái tóc thẳng (`aa`)** → Bắt buộc cả bố và mẹ đều phải mang allele lặn `a` → **Bố `Aa` × Mẹ `Aa`** → Đời con gồm: **`1/4 AA : 2/4 Aa : 1/4 aa`**. Mỗi lần sinh con là **độc lập**, và đề **không cho biết** kiểu hình người con còn lại nên phải xét trên cả 4 tổ hợp (`2/4 = 1/2`).",
      steps: [
        "**Bước 1 — Tìm kiểu gene bố mẹ**: Bố tóc xoăn (`A_`) × Mẹ tóc xoăn (`A_`) sinh con gái tóc thẳng (`aa`). Đứa con `aa` nhận `1 a` từ bố và `1 a` từ mẹ → **Bố `Aa` × Mẹ `Aa`**.",
        "**Bước 2 — Lập tỉ lệ đời con của `Aa × Aa`**: `1/4 AA (tóc xoăn) : 2/4 Aa (tóc xoăn) : 1/4 aa (tóc thẳng)`.",
        "**Bước 3 — Tính xác suất người con còn lại dị hợp `Aa`**: Vì mỗi lần sinh con hoàn toàn **độc lập** và đề **không nói trước** người con còn lại tóc xoăn hay tóc thẳng, nên xét trên toàn bộ **4 tổ hợp** → P(`Aa`) = **`2/4 = 1/2` (Đáp án B)**.",
        "**(Cảnh báo lỗi đánh máy ở đề cương trường)**: Bản PDF gốc của trường gạch chân nhầm **C (`2/3`)**. `2/3` **CHỈ ĐÚNG** nếu đề ghi rõ thêm điều kiện *'biết người con còn lại cũng có tóc xoăn'* (khi đó thu hẹp không gian mẫu còn `1 AA : 2 Aa`, tỉ lệ dị hợp = `2/3`)."
      ],
      wrongReasons: {
        0: "`1/4` là xác suất người con đó có kiểu gene **đồng hợp trội `AA`** hoặc **đồng hợp lặn `aa`**, không phải dị hợp `Aa` (`2/4 = 1/2`).",
        2: "`2/3` là bẫy điều kiện! Tỉ lệ `2/3` **CHỈ ĐÚNG** khi đề ghi rõ *'biết người con còn lại có tóc xoăn'* (chỉ xét trong nhóm `1 AA : 2 Aa`). Đề câu 98 không hề cho biết kiểu hình người con còn lại nên phải xét cả 4 tổ hợp → **`2/4 = 1/2` (B)**. *(Lưu ý: file đề cương PDF gốc của trường gạch chân nhầm C!)*",
        3: "`3/4` là tỉ lệ **kiểu hình tóc xoăn** (`1/4 AA + 2/4 Aa`) ở đời con của `Aa × Aa`, không phải tỉ lệ kiểu gene dị hợp."
      }
    },
    "pdf_mc100": {
      concept: "Đọc thật kỹ 3 từ khóa: **thân cao (`A_`)**, **hoa trắng (`bb`)**, và **THUẦN CHỦNG** (cả 2 cặp đều phải đồng hợp) → kiểu gene cần tìm chỉ có duy nhất **`AAbb`**!",
      steps: [
        "**Bước 1 — Xác định kiểu gene cây bố mẹ tự thụ phấn**: Cây thân cao, hoa đỏ dị hợp 2 cặp → **`AaBb × AaBb`**.",
        "**Bước 2 — Xác định đúng kiểu gene đề hỏi**: Thân cao, hoa trắng (`A_bb`) gồm `AAbb` (thuần chủng) và `Aabb` (không thuần chủng). Vì đề đòi **THUẦN CHỦNG** → chỉ lấy **`AAbb`**!",
        "**Bước 3 — Tách cặp nhân xác suất**:",
        "• `Aa × Aa` → tỉ lệ `AA = 1/4`.",
        "• `Bb × Bb` → tỉ lệ `bb = 1/4`.",
        "• Nhân lại: **`AAbb = 1/4 × 1/4 = 1/16`**!"
      ],
      wrongReasons: {
        0: "**BẪY NẶNG!** `3/16` là tỉ lệ kiểu hình **thân cao, hoa trắng nói chung (`A_bb`)** (gồm cả `1/16 AAbb` + `2/16 Aabb`). Vì đề có thêm chữ **THUẦN CHỦNG** nên phải bỏ `Aabb` đi, chỉ còn **`1/16 AAbb`** thôi!",
        2: "`9/16` là tỉ lệ **thân cao, hoa đỏ (`A_B_`)**, vừa sai tính trạng hoa trắng vừa chưa thuần chủng.",
        3: "`1/4` (= `4/16`) là tỉ lệ các cây thuần chủng nói chung cả 4 loại (`AABB + AAbb + aaBB + aabb`), còn riêng `AAbb` chỉ có `1/16`."
      }
    },
    "pdf_mc101": {
      concept: "Muốn đời con xuất hiện **cả cây thân thấp (`aa`)** lẫn **thân cao (`A_`)**, thì **cả bố và mẹ đều phải cho được giao tử `a`** (để gặp nhau thành `aa`), đồng thời ít nhất một bên phải có **`A`** (để ra `A_`)!",
      steps: [
        "**Bước 1 — Thử nhanh 4 phép lai**:",
        "• **`Aa × Aa`** → `1 AA : 2 Aa : 1 aa` → `3 cao : 1 thấp` (CÓ CẢ CAO VÀ THẤP!).",
        "• `Aa × AA` → `1 AA : 1 Aa` → 100% cao.",
        "• `AA × aa` → `100% Aa` → 100% cao.",
        "• `aa × aa` → `100% aa` → 100% thấp."
      ],
      wrongReasons: {
        1: "`Aa × AA` tạo ra `50% AA : 50% Aa` → **100% thân cao** (vì bên `AA` luôn cho giao tử trội `A` át mất `a`), không có cây thấp.",
        2: "`AA × aa` tạo ra `100% Aa` → **100% thân cao**, không có cây thân thấp.",
        3: "`aa × aa` tạo ra `100% aa` → **100% thân thấp**, không có cây thân cao."
      }
    },
    "pdf_mc102": {
      concept: "Để đời con có kiểu gene chia đúng **`1 : 1`** (2 loại bằng nhau), thì 1 bên bố/mẹ chỉ cho **1 loại giao tử**, bên kia cho **2 loại giao tử** (1 thuần chủng × 1 dị hợp)!",
      steps: [
        "**Bước 1 — Viết đời con từng phép lai**:",
        "• `aa × aa` → `100% aa` (chỉ 1 kiểu gene).",
        "• `Aa × Aa` → `1 AA : 2 Aa : 1 aa` (tỉ lệ `1 : 2 : 1`).",
        "• **`Aa × aa`** → `1/2 Aa : 1/2 aa` → tỉ lệ kiểu gene **`1 : 1`**!",
        "• `AA × AA` → `100% AA` (chỉ 1 kiểu gene)."
      ],
      wrongReasons: {
        0: "`aa × aa` sinh ra **100% `aa`** (đồng nhất 1 kiểu gene, không phân li `1:1`).",
        1: "`Aa × Aa` cho tỉ lệ kiểu gene là **`1 AA : 2 Aa : 1 aa`** (`1 : 2 : 1`), KHÔNG phải `1 : 1`.",
        3: "`AA × AA` sinh ra **100% `AA`** (chỉ 1 kiểu gene duy nhất)."
      }
    },
    "pdf_mc103": {
      concept: "**Kiểu gene dị hợp (`Aa`)** bắt buộc phải nhận **1 chữ hoa `A`** từ bố (hoặc mẹ) và **1 chữ thường `a`** từ bên còn lại! Vậy muốn **100% con đều `Aa`**, một bên chỉ toàn `A` (**`AA`**), bên kia chỉ toàn `a` (**`aa`**)!",
      steps: [
        "**Bước 1 — Chọn giao tử bố mẹ**: Để 100% con là `Aa`, bên thứ nhất chỉ tạo giao tử `A` (`AA`), bên thứ hai chỉ tạo giao tử `a` (`aa`).",
        "**Bước 2 — Kiểm tra phép lai `AA × aa`**: `AA` cho 100% `A`, `aa` cho 100% `a` → ghép lại ra **100% `Aa`** (toàn kiểu gene dị hợp)!"
      ],
      wrongReasons: {
        0: "`Aa × Aa` cho `1 AA : 2 Aa : 1 aa` → chỉ có 50% dị hợp `Aa`, còn lại 50% là đồng hợp (`AA` và `aa`).",
        2: "`Aa × aa` cho `1 Aa : 1 aa` → có 50% là đồng hợp lặn `aa`, không phải toàn dị hợp.",
        3: "`AA × Aa` cho `1 AA : 1 Aa` → có 50% là đồng hợp trội `AA`, không phải toàn dị hợp."
      }
    },
    "pdf_mc104": {
      concept: "Phân biệt tên 2 quy luật Mendel bằng thuật ngữ hiện đại: **Quy luật phân li** chỉ nói về **1 cặp allele** chia đều vào giao tử; **Quy luật phân li độc lập** phải nói đến sự chia tách độc lập giữa **cặp allele này với các cặp allele khác**!",
      steps: [
        "**Bước 1 — Đọc kỹ từ khóa của Phân li độc lập**: Phải xuất hiện chữ '*phân li độc lập với các cặp allele khác*' trong quá trình hình thành giao tử.",
        "**Bước 2 — Đối chiếu 4 phương án**: Chỉ phương án nói *'Mỗi cặp allele phân li độc lập với các cặp allele khác trong quá trình hình thành giao tử'* mới phát biểu trọn vẹn nội dung quy luật phân li độc lập."
      ],
      wrongReasons: {
        0: "Đây là cơ sở tế bào học của **quy luật phân li** (chỉ xét 1 cặp allele trên 1 cặp NST), chưa đề cập đến việc độc lập với các cặp allele khác.",
        1: "Đây là nội dung của **quy luật phân li** (lai 1 cặp tính trạng).",
        2: "Phát biểu này mới chỉ nêu **điều kiện vị trí** (nằm trên các cặp NST khác nhau), chưa nêu nội dung quy luật (các cặp allele phân li độc lập khi tạo giao tử)."
      }
    },
    "pdf_mc105": {
      concept: "Mẹo cực nhanh tìm phép lai ra **100% trội 2 tính trạng (`A_B_`)**: Tách riêng từng cặp sao cho cặp A ra **100% `A_`** VÀ cặp B ra **100% `B_`**!",
      steps: [
        "**Bước 1 — Kiểm tra từng đáp án**:",
        "• `AaBB × aabb`: Cặp A (`Aa × aa`) ra `50% aa` (thân thấp!) → LOẠI.",
        "• `AABb × aabb`: Cặp B (`Bb × bb`) ra `50% bb` (hạt xanh!) → LOẠI.",
        "• **`AAbb × aaBB`**: Cặp A (`AA × aa → 100% Aa` cao); Cặp B (`bb × BB → 100% Bb` vàng) → ghép lại **`100% AaBb` (đồng loạt cao, vàng)** → CHỌN!",
        "• `AABb × Aabb`: Cặp B (`Bb × bb`) ra `50% bb` (hạt xanh!) → LOẠI."
      ],
      wrongReasons: {
        0: "Ở cặp A: `Aa × aa` tạo ra `50% Aa : 50% aa` (có tới **50% cây thân thấp**), không đồng loạt thân cao!",
        1: "Ở cặp B: `Bb × bb` tạo ra `50% Bb : 50% bb` (có tới **50% hạt xanh**), không đồng loạt hạt vàng!",
        3: "Ở cặp B: `Bb × bb` cũng tạo ra `50% bb` (**50% hạt xanh**), không đồng loạt vàng!"
      }
    },
    "pdf_mc106": {
      concept: "Câu hỏi ngược lại của Điều kiện nghiệm đúng Phân li độc lập: Nằm trên **các cặp NST tương đồng KHÁC NHAU** → **Phân li độc lập**!",
      steps: [
        "**Bước 1 — Điều kiện vị trí**: Các cặp allele nằm trên **các cặp NST tương đồng khác nhau** và không đột biến.",
        "**Bước 2 — Kết quả tất yếu**: Chúng **sẽ phân li độc lập** trong quá trình giảm phân hình thành giao tử."
      ],
      wrongReasons: {
        0: "Di truyền cùng nhau tạo nhóm gene liên kết chỉ xảy ra khi chúng nằm trên **CÙNG MỘT NST**, không phải các cặp NST khác nhau.",
        2: "Các gene quy định các tính trạng khác nhau thì số lượng, thành phần và trật tự nucleotide **khác nhau hoàn toàn** (mỗi gene là một đoạn DNA riêng).",
        3: "Nằm trên các cặp NST khác nhau thì chúng **có thể** quy định các tính trạng hoàn toàn tách rời nhau (như màu hạt & vỏ hạt đậu Hà Lan), không phải lúc nào cũng tương tác quy định 1 tính trạng."
      }
    },
    "pdf_mc107": {
      concept: "Gặp phép **lai phân tích (`Cây cần tìm × aabb`)**, ta tách riêng **tỉ lệ từng tính trạng ở đời con** để suy ngược ngay ra kiểu gene mỗi cặp của cây đó!",
      steps: [
        "**Bước 1 — Tách tính trạng màu hạt (Vàng/Lục)**: Đời con có `50% vàng : 50% lục` (= `1 : 1`). Trong lai phân tích (`× aa`), để ra `1 : 1` thì cặp A của cây trội phải là dị hợp **`Aa`**.",
        "**Bước 2 — Tách tính trạng vỏ hạt (Trơn/Nhăn)**: Đời con có `50% + 50% = 100% trơn` (tức đồng tính trội `B_`, không hề thấy hạt nhăn `bb`!). Trong lai phân tích (`× bb`), muốn `100%` ra trơn thì cặp B của cây đó phải thuần chủng **`BB`**.",
        "**Bước 3 — Ghép 2 cặp lại**: Kiểu gene cây đậu Hà Lan là **`AaBB`**."
      ],
      wrongReasons: {
        0: "`AABb` khi lai phân tích (`× aabb`) sẽ cho đời con `100% vàng` và `1 trơn : 1 nhăn` (ngược hoàn toàn với dữ kiện `50% vàng : 50% lục` và `100% trơn`)!",
        1: "`Aabb` có kiểu hình là vàng **nhăn** (lặn về vỏ hạt), khi lai với `aabb` sẽ sinh ra `50% vàng nhăn : 50% lục nhăn`, không phải trơn.",
        2: "`AaBb` khi lai phân tích (`× aabb`) sẽ ra 4 kiểu hình tỉ lệ `1 : 1 : 1 : 1` (có cả hạt nhăn), trái với kết quả `100% trơn` của đề."
      }
    },

    // ======================== CHỦ ĐỀ 5: MORGAN & XY (11 CÂU) ========================
    "pdf_mc109": {
      concept: "Hai hoặc nhiều gene ngồi chung trên **1 chiếc nhiễm sắc thể** → giống hành khách đi chung 1 toa tàu → di truyền cùng nhau gọi là **Liên kết gene**.",
      steps: [
        "**Bước 1 — Đọc từ khóa**: '*nằm trên cùng một NST*', '*di truyền cùng nhau*'.",
        "**Bước 2 — Chọn đáp án**: **Liên kết gene**."
      ],
      wrongReasons: {
        0: "**Phân li độc lập** xảy ra khi các gene nằm trên **các cặp NST tương đồng KHÁC NHAU**, không nằm cùng 1 NST.",
        1: "**Tương tác bổ sung** là sự phối hợp sản phẩm của nhiều gene quy định 1 tính trạng (thường nằm trên các NST khác nhau).",
        3: "**Di truyền ngoài nhân** là di truyền của các gene nằm ở ti thể, lục lạp trong tế bào chất, không phải trên NST trong nhân."
      }
    },
    "pdf_mc111": {
      concept: "**CẨN THẬN GẠCH CHÉO `Ab/aB`**: Nhìn xem 2 chữ **`A` và `B` có nằm cùng 1 phía của dấu gạch `/` không!** Trong `Ab/aB`, `A` nằm bên trên với `b`, `B` nằm bên dưới với `a` → để `A` gặp `B` thành `AB` thì bắt buộc phải **hoán vị gene**!",
      steps: [
        "**Bước 1 — Xác định `AB` thuộc nhóm giao tử nào**: Kiểu gene `Ab/aB` (dị hợp chéo) có 2 giao tử liên kết là `Ab, aB` và **2 giao tử hoán vị là `AB, ab`**.",
        "**Bước 2 — Áp dụng công thức giao tử hoán vị**: `AB = f / 2 = 20% / 2` = **`10%`**."
      ],
      wrongReasons: {
        1: "**`20%`** chính là **tần số hoán vị `f`** của cả 2 loại giao tử hoán vị cộng lại (`AB + ab = 20%`). Đề chỉ hỏi riêng 1 loại `AB` nên phải chia đôi thành `20% / 2 = 10%`!",
        2: "**`40%`** (= `(100% - 20%)/2`) là **BẪY CỰC DỄ DÍNH** nếu bạn nhìn lướt `Ab/aB` thành dị hợp đều `AB/ab`! Ở đây `Ab/aB` có `Ab` và `aB` mới là 40%, còn `AB` chỉ là 10%!",
        3: "**`30%`** không đúng công thức nào với `f = 20%` (`30%` chỉ là giao tử liên kết nếu `f = 40%`)."
      }
    },
    "pdf_mc112": {
      concept: "**Ý nghĩa của Liên kết gene hoàn toàn**: Giữ cho tổ hợp gene quý đi cùng nhau, **hạn chế biến dị tổ hợp**, đảm bảo di truyền bền vững từng nhóm tính trạng tốt!",
      steps: [
        "**Bước 1 — Phân biệt ý nghĩa**:",
        "• **Liên kết gene** → Hạn chế biến dị tổ hợp + Đảm bảo sự di truyền bền vững từng nhóm gene/tính trạng.",
        "• **Hoán vị gene** → Tăng biến dị tổ hợp + Tái tổ hợp gene quý trên 2 NST tương đồng + Lập bản đồ gene.",
        "**Bước 2 — Chốt đáp án**: Chọn phương án *đảm bảo sự di truyền bền vững của từng nhóm gene và hạn chế sự xuất hiện của biến dị tổ hợp*."
      ],
      wrongReasons: {
        0: "Làm **tăng** biến dị tổ hợp và đa dạng sinh giới là ý nghĩa của **hoán vị gene** và **phân li độc lập**, ngược với liên kết gene.",
        1: "**BẪY NỬA CÂU ĐÚNG!** Vế đầu '*hạn chế biến dị tổ hợp*' đúng, nhưng vế sau '*tạo điều kiện cho các gene quý trên 2 NST tương đồng tái tổ hợp*' lại là vai trò của **hoán vị gene** (liên kết không tái tổ hợp được 2 NST tương đồng!).",
        3: "**Lập bản đồ gene** dựa vào **tần số hoán vị gene (`1% = 1 cM`)**, không phải do liên kết hoàn toàn."
      }
    },
    "pdf_mc113": {
      concept: "Kiểm tra khái niệm chuẩn của **Liên kết gene**: không phải tất cả gene trong tế bào đều tụ vào 1 nhóm (tế bào có `2n` chiếc = `n` nhóm liên kết), mà các gene trên cùng 1 NST đảm bảo **di truyền bền vững từng nhóm tính trạng**.",
      steps: [
        "**Bước 1 — Nhớ đặc điểm nhóm liên kết**: Các gene cùng nằm trên 1 NST di truyền cùng nhau; tế bào có `n` nhóm gene liên kết.",
        "**Bước 2 — Đọc từng phát biểu**: Phát biểu đúng là *Liên kết gene đảm bảo sự di truyền bền vững của từng nhóm tính trạng*."
      ],
      wrongReasons: {
        0: "Sai chữ *'một nhóm liên kết'*! Sinh vật có `n` cặp NST thì có **`n` nhóm gene liên kết** (ví dụ người có 23 nhóm, ruồi giấm có 4 nhóm), không phải tất cả dồn vào 1 nhóm.",
        2: "Liên kết gene làm **hạn chế (giảm)** biến dị tổ hợp chứ không phải 'làm tăng' (hoán vị mới làm tăng).",
        3: "Không phải lúc nào liên kết gene hoàn toàn cũng chỉ có ở giới đực mọi loài động vật (ví dụ ở con **tằm** thì giới **cái** mới liên kết hoàn toàn còn con đực có hoán vị!)."
      }
    },
    "pdf_mc114": {
      concept: "Quy tắc khoảng cách trên NST: Hai gene đứng **càng xa nhau** trên cùng 1 sợi NST thì đoạn giữa càng dài → khả năng bị cắt chéo giữa 2 gene càng nhiều → tần số hoán vị `f` càng **LỚN** (tối đa `50%`)!",
      steps: [
        "**Bước 1 — Nhớ mối liên hệ khoảng cách & `f`**: Gene nằm càng **xa** nhau trên NST thì trao đổi chéo càng dễ xảy ra → `f` càng **lớn** (tối đa `50%`).",
        "**Bước 2 — Bắt lỗi phát biểu SAI**: Phát biểu viết *'càng xa nhau thì tần số hoán vị gene càng BÉ'* → **SAI NGƯỢC HOÀN TOÀN!**"
      ],
      wrongReasons: {
        0: "Đề tìm phát biểu **KHÔNG đúng**, nhưng phát biểu này **ĐÚNG** (hoán vị đổi chỗ allele giữa 2 chiếc của cặp NST tương đồng tạo tổ hợp mới).",
        1: "Đề tìm câu **KHÔNG đúng**, nhưng phát biểu này **ĐÚNG** (tần số hoán vị `f ≤ 50%`).",
        2: "Đề tìm câu **KHÔNG đúng**, nhưng phát biểu này **ĐÚNG** (trao đổi chéo xảy ra ở giảm phân I)."
      }
    },
    "pdf_mc115": {
      concept: "Phân biệt công dụng đối lập giữa **Hoán vị gene** (xáo trộn tạo cái mới) vs **Liên kết gene** (giữ nguyên cái cũ ổn định).",
      steps: [
        "**Bước 1 — Kiểm tra 3 ý đúng về Hoán vị gene**: Lập bản đồ di truyền, đổi chỗ allele tạo tổ hợp mới, tăng biến dị tổ hợp đều ĐÚNG.",
        "**Bước 2 — Bắt lỗi ý SAI**: Phát biểu nói *'đảm bảo sự di truyền ổn định của từng nhóm tính trạng'* là vai trò của **LIÊN KẾT GENE hoàn toàn**, không phải hoán vị gene!"
      ],
      wrongReasons: {
        0: "Đề tìm câu **KHÔNG đúng**, trong khi dựa vào tần số hoán vị `f` (`1% = 1 cM`) để **lập bản đồ di truyền** là phát biểu **ĐÚNG**.",
        1: "Đề tìm câu **KHÔNG đúng**, trong khi sự trao đổi các allele tương ứng trên cặp NST tương đồng tạo tổ hợp mới là mô tả **ĐÚNG**.",
        2: "Đề tìm câu **KHÔNG đúng**, trong khi **tăng biến dị tổ hợp** cho tiến hóa và chọn giống là vai trò **ĐÚNG** của hoán vị gene."
      }
    },
    "pdf_mc116": {
      concept: "Dạng kinh điển của Morgan: **Ruồi đực `BV/bv`** (liên kết hoàn toàn, kể cả đề không nói thì ruồi giấm đực vẫn liên kết hoàn toàn!) lai với **ruồi cái `bv/bv`** (lai phân tích).",
      steps: [
        "**Bước 1 — Xác định giao tử**:",
        "• Ruồi đực `BV/bv` liên kết hoàn toàn → tạo 2 loại giao tử bằng nhau: **`50% BV : 50% bv`**.",
        "• Ruồi cái `bv/bv` → tạo duy nhất **`100% bv`**.",
        "**Bước 2 — Ghép tạo đời con**: `50% BV/bv` (**thân xám, cánh dài**) : `50% bv/bv` (**thân đen, cánh cụt**)."
      ],
      wrongReasons: {
        1: "`25% : 25% : 25% : 25%` chỉ ra nếu 2 cặp gene **phân li độc lập** (hoặc hoán vị `f = 50%`), nhưng đề cho **liên kết hoàn toàn** trên cùng 1 NST!",
        2: "`75% : 25%` (`3 : 1`) là kết quả khi cho 2 con dị hợp lai với nhau (`BV/bv × BV/bv` liên kết hoàn toàn), không phải lai phân tích `× bv/bv`.",
        3: "**Ngược tính trạng liên kết!** Kiểu gene bố là `BV/bv` nên 2 giao tử liên kết là `BV` (xám-dài) và `bv` (đen-cụt), KHÔNG phải `Bv` (xám-cụt) và `bV` (đen-dài)!"
      }
    },
    "pdf_mc117": {
      concept: "Bài toán **2 bẫy lồng nhau** rất hay ra thi: (1) Ở ruồi giấm, **chỉ cái có hoán vị (`20 cM = 20%`), đực không hoán vị (`f = 0%`)**; (2) Tính tỉ lệ kiểu gene `BV/bv` (dị hợp 2 cặp xám-dài) có tới **2 trường hợp ghép** (hoặc `BV(cái) × bv(đực)` hoặc `bv(cái) × BV(đực)`)!",
      steps: [
        "**Bước 1 — Viết chuẩn giao tử của ruồi CÁI và ruồi ĐỰC**:",
        "• Ruồi CÁI `BV/bv` có `f = 20%` → cho 4 giao tử: **`0,4 BV : 0,4 bv : 0,1 Bv : 0,1 bV`**.",
        "• Ruồi ĐỰC `BV/bv` **KHÔNG hoán vị** → chỉ cho 2 giao tử: **`0,5 BV : 0,5 bv`**.",
        "**Bước 2 — Tính F1 để đối chiếu với 4 phát biểu**:",
        "• **Kết luận đúng**: Thân xám, cánh dài dị hợp 2 gene chỉ có kiểu `BV/bv` (vì đực không tạo `Bv` hay `bV` nên không thể sinh ra `Bv/bV`!) → `BV/bv = 0,4 BV(cái) × 0,5 bv(đực) + 0,4 bv(cái) × 0,5 BV(đực) = 0,20 + 0,20 = 0,40` = **`40%`**!"
      ],
      wrongReasons: {
        0: "Cá thể **CÁI** ở ruồi giấm **CÓ hoán vị gene (`20%`)** nên tạo tới **4 loại giao tử** (`BV, bv, Bv, bV`), không phải chỉ 2 loại (chỉ con ĐỰC mới tạo 2 loại)! *(Lưu ý thêm: file đề cương PDF gốc in nhầm chữ 'cái' thành 'đực' ở phương án A — nếu đọc nguyên văn chữ 'đực' thì ý A cũng đúng vì ruồi đực không hoán vị, nhưng đáp án tô đỏ của trường là **D = 40%**.)*",
        1: "Với `f = 20%`, ở cá thể cái `BV/bv`, giao tử liên kết `BV = (100% - 20%) / 2` = **`40%`** (chứ không phải `20%`).",
        2: "Tỉ lệ cá thể thân đen, cánh cụt (`bv/bv`) = `0,4 bv(cái) × 0,5 bv(đực)` = **`20%`**, không phải `30%`!"
      }
    },
    "pdf_mc118": {
      concept: "Câu cơ bản cần thuộc lòng cho Bài 11: Hoán vị gene = **Trao đổi chéo** giữa **2 chromatid KHÁC NGUỒN GỐC** trong cặp NST kép tương đồng tại **kì đầu giảm phân I**.",
      steps: [
        "**Bước 1 — Xác định 3 yếu tố bắt buộc của hoán vị gene**: (1) *Trao đổi chéo*, (2) *2 chromatid khác nguồn gốc*, (3) *kì đầu giảm phân I*.",
        "**Bước 2 — Chốt đáp án**: Chọn phương án nêu đủ **trao đổi chéo giữa hai chromatid khác nguồn gốc trong cặp NST tương đồng kép ở kì đầu giảm phân I**."
      ],
      wrongReasons: {
        0: "Phân li độc lập và tổ hợp tự do giữa **các cặp NST tương đồng khác nhau** là cơ sở của **quy luật Mendel (phân li độc lập)**, không phải hoán vị gene.",
        2: "Nhân đôi DNA ở kì trung gian chỉ sao chép y nguyên các sợi NST, chưa có sự trao đổi chéo giữa các gene.",
        3: "Tiếp hợp và trao đổi đoạn giữa **2 NST KHÔNG tương đồng trong nguyên phân** là sai (nếu đổi đoạn giữa 2 NST không tương đồng thì là đột biến chuyển đoạn, và tiếp hợp trao đổi chéo bình thường chỉ xảy ra ở giảm phân I)."
      }
    },
    "pdf_mc119": {
      concept: "Mỗi NST đơn trong nhân = 1 nhóm gene liên kết. Trong tế bào lưỡng bội (`2n`), hai chiếc của cùng 1 cặp giống hệt nhau nên gộp chung làm 1 nhóm → Tổng số nhóm gene liên kết = **`n`** (số NST trong bộ **đơn bội**).",
      steps: [
        "**Bước 1 — Hiểu ý nghĩa 'nhóm liên kết'**: Hai NST tương đồng mang cùng 1 bộ locus giống nhau nên ghép chung thành 1 nhóm.",
        "**Bước 2 — Chốt công thức**: Số nhóm gene liên kết = **số NST trong bộ đơn bội (`n`)**."
      ],
      wrongReasons: {
        0: "**BẪY KINH ĐIỂN!** Số lượng NST trong bộ lưỡng bội **`2n`** gấp đôi số nhóm gene liên kết (vì mỗi cặp NST tương đồng gồm 2 chiếc đều mang cùng 1 nhóm các locus gene như nhau nên chỉ tính là 1 nhóm).",
        2: "Mỗi loài có hàng nghìn tính trạng do hàng chục nghìn gene quy định, số nhóm gene liên kết chỉ bằng số NST đơn bội `n`, không bằng số cặp tính trạng.",
        3: "Số allele trong tế bào sinh dưỡng rất lớn (ít nhất `2 × tổng số gene`), không bằng số nhóm liên kết `n`."
      }
    },
    "pdf_mc120": {
      concept: "Khi **liên kết HOÀN TOÀN**, đừng bị hoa mắt bởi 2 chữ cái `AB` hay `ab`! Cứ coi nguyên thanh **`AB` giống như 1 chữ `X`**, nguyên thanh **`ab` giống như 1 chữ `x`** → `Xx × Xx` ra ngay **`1 XX : 2 Xx : 1 xx`**!",
      steps: [
        "**Bước 1 — Đọc giao tử khi liên kết hoàn toàn**: `AB/ab` chỉ tạo **2 loại giao tử**: `1/2 AB : 1/2 ab`.",
        "**Bước 2 — Tự thụ phấn (`AB/ab × AB/ab`)**: Kết hợp bảng 2×2:",
        "• `1/2 AB × 1/2 AB` = `1/4 AB/AB`",
        "• `2 × (1/2 AB × 1/2 ab)` = `2/4 AB/ab`",
        "• `1/2 ab × 1/2 ab` = `1/4 ab/ab`",
        "**Bước 3 — Chốt**: **`1 AB/AB : 2 AB/ab : 1 ab/ab`**."
      ],
      wrongReasons: {
        1: "`1 Ab/Ab : 2 Ab/aB : 1 aB/aB` là kết quả của phép lai dị hợp **CHÉO (`Ab/aB × Ab/aB`)**, còn đề bài cho dị hợp **ĐỀU (`AB/ab`)**!",
        2: "`9 : 3 : 3 : 1` chỉ đúng khi 2 cặp gene **phân li độc lập** (không phải liên kết hoàn toàn), và đó là tỉ lệ *kiểu hình* chứ không phải tỉ lệ *kiểu gene*.",
        3: "`1 AB/ab : 1 ab/ab` là kết quả của phép **lai phân tích (`AB/ab × ab/ab`)**, không phải tự thụ phấn (`AB/ab × AB/ab`)!"
      }
    }

  },
  tf: {
    "pdf_tf3": {
      a: {
        explanation: "**SAI.** Phân loại thành gene cấu trúc và gene điều hòa là dựa vào **CHỨC NĂNG sản phẩm của gene**. Dựa vào *cấu trúc* (có intron hay không) mới chia thành gene phân mảnh và không phân mảnh.",
        trapNote: "Bạn chọn ĐÚNG là đã nhầm chữ 'cấu trúc' trong tên *gene cấu trúc* với tiêu chí phân loại (vốn dựa vào *chức năng sản phẩm*)!"
      },
      b: {
        explanation: "**ĐÚNG.** Thành tế bào, protein màng sinh chất, enzyme xúc tác... đều là sản phẩm trực tiếp xây dựng hoặc vận hành tế bào nên do **gene cấu trúc** mã hóa.",
        trapNote: "Nếu bạn chọn SAI thì nhớ: gene điều hòa chỉ làm nhiệm vụ bật/tắt điều khiển gene khác; mọi protein cấu tạo màng hay enzyme chuyển hóa đều do gene cấu trúc tạo ra."
      },
      c: {
        explanation: "**SAI (NGƯỢC VAI TRÒ!).** Gene A có nhiệm vụ điều khiển mức độ phiên mã của gene khác nên **A mới là gene điều hòa**, còn B là gene chịu sự điều khiển (thường là gene cấu trúc).",
        trapNote: "Bạn chọn ĐÚNG là do đọc ngược vai trò giữa 'người điều khiển' (A = gene điều hòa) và 'người bị điều khiển' (B)!"
      },
      d: {
        explanation: "**SAI.** Gene không phân mảnh (ở vi khuẩn) có vùng mã hóa **liên tục chỉ gồm toàn EXON**, **HOÀN TOÀN KHÔNG chứa intron**!",
        trapNote: "Bạn chọn ĐÚNG là đã nhầm ngược giữa Exon (đoạn mã hóa giữ lại) và Intron (đoạn xen kẽ không mã hóa)!"
      }
    },
    "pdf_tf65": {
      a: {
        explanation: "**SAI.** Sự tiếp hợp và trao đổi chéo giữa các chromatid chỉ diễn ra tại **KÌ ĐẦU của giảm phân I**, tuyệt đối không diễn ra ở kì sau.",
        trapNote: "Bạn chọn ĐÚNG là bị bẫy nửa câu ('kì đầu hoặc kì sau'); sang kì sau là lúc NST tách nhau ra phân li chứ không còn tiếp hợp trao đổi chéo!"
      },
      b: {
        explanation: "**SAI.** Ở ruồi giấm, **giới ĐỰC hoàn toàn KHÔNG xảy ra hoán vị gene** (liên kết gene hoàn toàn), chỉ có **ruồi cái** mới xảy ra trao đổi chéo gây hoán vị gene.",
        trapNote: "Bạn chọn ĐÚNG là đã dính bẫy kinh điển 'ruồi giấm đực'! Nhớ luôn: Ruồi giấm đực không có hoán vị!"
      },
      c: {
        explanation: "**SAI.** Phải là sự trao đổi chéo giữa 2 chromatid **KHÁC NGUỒN GỐC** (không chị em — 1 sợi từ bố, 1 sợi từ mẹ). Nếu 2 chromatid cùng nguồn giống hệt nhau đổi chỗ thì không tạo ra tổ hợp gene mới.",
        trapNote: "Bạn chọn ĐÚNG là do đọc lướt mất chữ 'cùng nguồn gốc' — phải là **KHÁC nguồn gốc** mới đúng!"
      },
      d: {
        explanation: "**ĐÚNG.** Hoán vị gene tạo ra các tổ hợp allele mới trên NST (biến dị tổ hợp), làm tăng tính đa dạng di truyền cung cấp nguyên liệu cho chọn giống và tiến hóa.",
        trapNote: "Nếu chọn SAI thì nhớ: Hoán vị gene và phân li độc lập đều làm **TĂNG** biến dị tổ hợp cho tiến hóa."
      }
    },
    "pdf_tf86": {
      a: {
        explanation: "**SAI.** Quan sát 2 NST trên hình: 1 chiếc mang gene `A–H`, chiếc kia mang `M–R` (khác hẳn bộ gene nhau!) → đây là 2 NST **KHÔNG tương đồng** (chuyển đoạn tương hỗ), không phải cặp tương đồng.",
        trapNote: "Bạn chọn ĐÚNG là chưa để ý tên các chữ cái trên 2 NST khác nhau (`A–H` vs `M–R`)!"
      },
      b: {
        explanation: "**ĐÚNG.** Đoạn `CDEFGH` chuyển sang gắn với `MNO` và `PQR` chuyển sang gắn với `AB` nên đã đưa gene từ NST này sang nằm chung với gene NST khác → **làm thay đổi nhóm gene liên kết**.",
        trapNote: "Nếu chọn SAI: Hễ có trao đổi giữa **2 NST không tương đồng** thì nhóm gene liên kết chắc chắn thay đổi!"
      },
      c: {
        explanation: "**SAI.** Thể đột biến chuyển đoạn lớn thường giảm phân rối loạn tạo nhiều giao tử thừa/thiếu đoạn mất cân bằng gene → **giảm mạnh khả năng sinh sản (bán bất thụ)**.",
        trapNote: "Bạn chọn ĐÚNG tức là đánh giá thấp hậu quả của chuyển đoạn lớn trong giảm phân."
      },
      d: {
        explanation: "**SAI.** Một NST nhận đoạn dài (`CDEFGH`) gắn vào `MNO` sẽ dài hẳn ra, còn NST kia chỉ còn `ABPQR` nên ngắn đi → **kích thước 2 NST bị thay đổi rõ rệt**.",
        trapNote: "Bạn chọn ĐÚNG là do tưởng chuyển đoạn tương hỗ lúc nào cũng cắt hai khúc dài bằng hệt nhau!"
      }
    },
    "pdf_tf88": {
      a: {
        explanation: "**SAI.** Theo hình trên cùng, 2 NST tham gia trao đổi chéo không cân đều mang **cùng dãy chữ cái `A–H`**, tức là **2 NST TƯƠNG ĐỒNG**, không phải không tương đồng.",
        trapNote: "Bạn chọn ĐÚNG là đã nhầm lẫn giữa **mất/lặp đoạn** (2 NST tương đồng) với **chuyển đoạn** (2 NST không tương đồng)!"
      },
      b: {
        explanation: "**ĐÚNG.** Trên hình minh họa, đoạn `FG` bị đứt ra ngay trên chính chiếc NST đó, quay 180° thành `GF` rồi gắn lại vào vị trí cũ → **đảo đoạn xảy ra trên 1 NST**.",
        trapNote: "Nếu chọn SAI thì nhớ: Đảo đoạn là chuyện nội bộ trên **1 chiếc NST** duy nhất."
      },
      c: {
        explanation: "**SAI.** Mất đoạn thường làm mất nhiều gene thiết yếu gây chết hoặc giảm sức sống nặng; lặp đoạn cũng làm mất cân bằng biểu hiện gene (ví dụ làm giảm mắt ở ruồi giấm).",
        trapNote: "Bạn chọn ĐÚNG là do nghĩ lặp đoạn thêm gene chắc không sao — nhưng thực tế cả mất đoạn và lặp đoạn đều có thể ảnh hưởng rõ rệt tới kiểu hình/sức sống!"
      },
      d: {
        explanation: "**SAI.** Chuyển đoạn tương hỗ giữa 2 NST **không tương đồng** chuyển gene từ nhóm liên kết này sang nhóm liên kết kia nên **chắc chắn làm thay đổi thành phần và nhóm gene liên kết** trên cả 2 NST.",
        trapNote: "Bạn chọn ĐÚNG là nhầm sang **đảo đoạn** (chỉ đảo đoạn và chuyển đoạn trong *cùng 1 NST* mới giữ nguyên nhóm gene liên kết)."
      }
    },
    "pdf_tf121": {
      a: {
        explanation: "**ĐÚNG.** Nhìn bảng hình: Dạng 1 mất 1 chiếc của cặp NST số 2 (**thể một `2n - 1`**, giảm DNA); Dạng 2 thừa 1 chiếc ở cặp NST số 1 (**thể ba `2n + 1`**, tăng DNA). Cả hai đều làm đổi hàm lượng DNA trong nhân.",
        trapNote: "Nếu chọn SAI thì nhớ: Mọi đột biến **số lượng NST** (thêm/bớt nguyên chiếc NST) đều làm thay đổi hàm lượng DNA trong nhân."
      },
      b: {
        explanation: "**SAI.** Ở Dạng 3, đoạn `AB` từ NST số 1 (`A–M`) nhảy sang gắn lên NST số 2 (`N–Y`) → đây là chuyển đoạn giữa **2 NST KHÔNG tương đồng**, không phải giữa 2 NST tương đồng.",
        trapNote: "Bạn chọn ĐÚNG là đã đọc lướt chữ 'tương đồng' thay vì 'không tương đồng'!"
      },
      c: {
        explanation: "**ĐÚNG.** Dạng 1 là **thể một (`2n - 1`)**, phát sinh khi 1 cặp NST tương đồng không phân li trong giảm phân tạo giao tử thiếu (`n - 1`), thụ tinh với giao tử bình thường (`n`) thành `2n - 1`.",
        trapNote: "Nếu chọn SAI: Hãy nhớ cơ chế chuẩn tạo lệch bội (`2n-1`, `2n+1`) là rối loạn phân li NST trong phân bào."
      },
      d: {
        explanation: "**ĐÚNG.** Quan sát hình Dạng 4: NST số 1 ban đầu gồm 11 gene (`A–B–C–D–E–G–H–I–K–L–M`), sau đột biến mất đoạn `HI` chỉ còn 9 gene (`A–B–C–D–E–G–K–L–M`). Mất hẳn 2 gene `H, I` khỏi NST số 1 nên chắc chắn **làm thay đổi thành phần (và số lượng) gene của nhóm gene liên kết** (chỉ có *đảo đoạn* và *chuyển đoạn trong cùng 1 NST* mới không làm thay đổi số lượng và thành phần gene trong nhóm liên kết — đối chiếu ngay Câu 92 ý B!).",
        trapNote: "Nếu chọn SAI là bạn đã nhầm 'thay đổi thành phần nhóm gene liên kết' (mất đoạn làm mất bớt gene khỏi nhóm → có đổi thành phần!) với 'chuyển gene sang nhóm liên kết khác' (đặc trưng của chuyển đoạn giữa 2 NST không tương đồng)."
      }
    },
    "pdf_tf122": {
      a: {
        explanation: "**ĐÚNG.** Đếm ở cặp NST số 21 của người bệnh trên hình có **3 chiếc** (tổng cộng 47 NST, thừa 1 chiếc số 21 → **`2n + 1` = thể ba**, gây **Hội chứng Down**).",
        trapNote: "Nếu chọn SAI thì phóng to vị trí cặp 21 trên ảnh: bên bình thường có 2 vạch, bên người bệnh có 3 vạch rõ rệt!"
      },
      b: {
        explanation: "**ĐÚNG.** Hội chứng Down phát sinh do rối loạn số lượng NST (thừa 1 NST 21) → thuộc nhóm bệnh di truyền do **đột biến NST**.",
        trapNote: "Nếu chọn SAI: Cần phân biệt đột biến gene (mù màu, máu khó đông, hồng cầu hình liềm) với đột biến NST (Down, Turner, Klinefelter)."
      },
      c: {
        explanation: "**ĐÚNG.** Phóng to cặp NST giới tính số 23 của người bệnh trên hình sẽ thấy **2 chiếc X lớn bằng nhau và giống hệt nhau về hình thái (`XX`)** → người bệnh có giới tính **NỮ** (mắc hội chứng Down thể ba 21: `47, XX, +21`).",
        trapNote: "Nếu chọn SAI là bạn chưa soi kỹ cặp số 23 ở góc dưới bên phải: cặp 23 có 2 chiếc kích thước tương đương nhau (`XX` = nữ), không phải 1 chiếc dài 1 chiếc ngắn (`XY` = nam)."
      },
      d: {
        explanation: "**SAI.** Bố mẹ hoàn toàn bình thường (`2n = 46`) vẫn có thể xảy ra **rối loạn không phân li cặp NST 21 khi giảm phân** (đặc biệt ở người mẹ lớn tuổi), tạo giao tử `(n + 1)` mang 2 chiếc số 21, sinh ra con bị hội chứng Down (`2n + 1`).",
        trapNote: "Bạn chọn ĐÚNG là tưởng bệnh di truyền phải do bố mẹ mang sẵn kiểu hình bệnh; thực tế đột biến lệch bội hoàn toàn có thể mới phát sinh trong giảm phân của bố mẹ bình thường!"
      }
    },
    "pdf_tf123": {
      a: {
        explanation: "**SAI.** Quan sát Thể đột biến 1: mỗi cụm gồm **2 chiếc màu đậm** và **2 chiếc màu nhạt kích thước khác hẳn** — chứng tỏ ghép từ bộ NST của **2 loài khác nhau** → đây là **đa bội KHÁC NGUỒN (song nhị bội `2n₁ + 2n₂`)**, không phải cùng nguồn.",
        trapNote: "Bạn chọn ĐÚNG là chưa để ý sự khác nhau về hình dạng/màu sắc giữa 2 cặp NST của 2 loài trong Thể đột biến 1."
      },
      b: {
        explanation: "**SAI.** Trong Thể đột biến 1, 2 chiếc đậm và 2 chiếc nhạt đến từ **2 loài khác nhau** nên không tương đồng với nhau — thực tế mỗi cụm gồm **2 cặp riêng biệt (`2 + 2`)** chứ không phải 4 chiếc tương đồng giống hệt nhau (4 chiếc tương đồng giống hệt nhau là ở **Thể đột biến 2**!).",
        trapNote: "Bạn chọn ĐÚNG là đã nhầm mô tả của **Thể đột biến 2 (tứ bội cùng nguồn `4n`)** sang cho Thể đột biến 1!"
      },
      c: {
        explanation: "**ĐÚNG.** Thể đột biến 2 là thể **tứ bội chẵn (`4n`)**: mỗi loại NST có 4 chiếc (số chẵn) nên khi giảm phân chia đôi đều thành giao tử `2n` cân đối → **sinh sản hữu tính bình thường**.",
        trapNote: "Nếu chọn SAI thì nhớ: Đa bội **CHẴN** (`4n`, `6n`) thường **hữu thụ**; chỉ có đa bội **LẺ** (`3n`, `5n`) mới bất thụ!"
      },
      d: {
        explanation: "**ĐÚNG.** Đếm ở Thể đột biến 2 (`4n`): có **4 cụm**, mỗi cụm **4 chiếc NST** → tổng `4n = 4 × 4 = 16` → `n = 4` → loài lưỡng bội gốc có **`2n = 8`**.",
        trapNote: "Nếu chọn SAI: Lấy tổng số NST của thể `4n` (16 chiếc) chia đôi (`4n / 2 = 2n`) sẽ ra ngay **`2n = 8`**!"
      }
    },
    "pdf_tf124": {
      a: {
        explanation: "**SAI.** Hội chứng Down do thừa 1 **NST thường số 21**, nên xảy ra ở **cả nam lẫn nữ** với tỉ lệ tương đương nhau (dù hình minh họa cụ thể đang chụp bộ NST của một người bệnh nữ `XX`).",
        trapNote: "Bạn chọn ĐÚNG là nhầm giữa *'hình minh họa là nữ XX'* với *'bệnh chỉ xảy ra ở nữ'* (chỉ các bệnh trên NST giới tính như Turner `XO` mới chỉ gặp ở nữ)."
      },
      b: {
        explanation: "**SAI.** Bệnh do đột biến lệch bội thừa nguyên 1 chiếc NST số 21 (`47` chiếc trong mọi tế bào phôi) nên y học hiện nay **không thể sửa/chữa khỏi** bằng thuốc hay phẫu thuật.",
        trapNote: "Bạn chọn ĐÚNG là nhầm giữa **đột biến NST** (không chữa khỏi bộ NST) với một số bệnh rối loạn chuyển hóa có thể ăn kiêng/điều trị triệu chứng (như PKU)."
      },
      c: {
        explanation: "**ĐÚNG.** Kỹ thuật sàng lọc trước sinh như **chọc dò dịch ối** hoặc **sinh thiết tua nhau thai** lấy tế bào thai nhi làm tiêu bản NST (Karyotype) giúp phát hiện sớm thừa NST 21.",
        trapNote: "Nếu chọn SAI: Hãy nhớ mục đích chính của chọc ối / sinh thiết gai nhau trong SGK Sinh 12 là xét nghiệm sớm bất thường NST ở thai nhi!"
      },
      d: {
        explanation: "**SAI.** Cơ chế tích tụ chất độc chuyển hóa từ amino acid (dư thừa **phenylalanine** — chứ không phải tyrosine — chuyển lên não đầu độc tế bào thần kinh) là của bệnh **Phenylketonuria (PKU — đột biến gene trên NST thường)**, KHÔNG phải hội chứng Down.",
        trapNote: "Bạn chọn ĐÚNG là đã nhầm cơ chế bệnh học giữa **PKU** và **Down**!"
      }
    },
    "pdf_tf125": {
      a: {
        explanation: "**ĐÚNG.** Ruồi giấm có cặp NST giới tính giống động vật có vú/người: con cái **`XX`** (đồng giao tử), con đực **`XY`** (dị giao tử).",
        trapNote: "Nếu chọn SAI: Đừng nhầm ruồi giấm với chim/gà (`♂ ZZ – ♀ ZW`)!"
      },
      b: {
        explanation: "**SAI (BẪY KINH ĐIỂN!).** Gene nằm trên vùng không tương đồng của **NST X** có quy luật **DI TRUYỀN CHÉO** (bố truyền X cho con gái, mẹ truyền X cho con trai). Còn **di truyền thẳng** (bố truyền trực tiếp cho 100% con trai) là đặc điểm của gene nằm trên **NST Y**!",
        trapNote: "Bạn chọn ĐÚNG là đã đảo lộn 2 khái niệm tối quan trọng của Bài 10: **Trên X = Chéo**, **Trên Y = Thẳng**!"
      },
      c: {
        explanation: "**ĐÚNG.** Con đực `XY` chỉ có duy nhất 1 chiếc X (trên Y vùng không tương đồng không có allele tương ứng để át chế), nên chỉ cần 1 allele lặn `X^w Y` là biểu hiện ngay mắt trắng.",
        trapNote: "Nếu chọn SAI: Nhớ rằng chữ `Y` 'trống trơn' ở vùng không tương đồng của X, không mang allele trội `W` để che cho `w`."
      },
      d: {
        explanation: "**SAI (BẪY TỈ LỆ CHUNG vs TỈ LỆ RIÊNG GIỚI!).** Viết phép lai `X^W X^w × X^w Y`: Con sinh ra gồm `1/4 X^W X^w` (**cái đỏ = 25%**) : `1/4 X^w X^w` (cái trắng = 25%) : `1/4 X^W Y` (đực đỏ = 25%) : `1/4 X^w Y` (đực trắng = 25%). Vì đề hỏi *'trong TỔNG SỐ cá thể F1'* nên cái mắt đỏ chỉ chiếm **`25%`**, KHÔNG phải 50%!",
        trapNote: "Bạn chọn ĐÚNG là đã tính **riêng trong số ruồi cái (`50%`)** mà quên đọc cụm từ **'trong TỔNG SỐ cá thể'** (`25%`)!"
      }
    },
    "pdf_tf126": {
      a: {
        explanation: "**ĐÚNG.** Ruồi giấm thuộc hệ **cái `XX` – đực `XY`**.",
        trapNote: "Nếu chọn SAI: Chỉ chim, bướm mới là `♂ ZZ – ♀ ZW`; ruồi giấm luôn là `♀ XX – ♂ XY`."
      },
      b: {
        explanation: "**ĐÚNG.** Vì gene màu mắt chỉ nằm trên vùng không tương đồng của X (trên Y không có allele này), nên con đực mắt đỏ viết là **`X^W Y`** và đực mắt trắng viết là **`X^w Y`**.",
        trapNote: "Nếu chọn SAI: Kiểm tra lại chữ viết ký hiệu: không bao giờ gắn chữ `W` hay `w` lên chữ `Y` ở bài này!"
      },
      c: {
        explanation: "**ĐÚNG.** Đây chính là **phép lai nghịch của Morgan**: Mẹ `X^w X^w` cho `100% X^w`; Bố `X^W Y` cho `1/2 X^W : 1/2 Y` → F1 thu được 100% con gái `X^W X^w` (**mắt đỏ giống bố**) và 100% con đực `X^w Y` (**mắt trắng giống mẹ**).",
        trapNote: "Nếu chọn SAI thì nhớ: Đây là hiện tượng **di truyền chéo** nổi tiếng ở đời F1 khi lai `♀ lặn × ♂ trội`!"
      },
      d: {
        explanation: "**SAI (GIỐNG BẪY CÂU 125d!).** Cho cái F1 (`X^W X^w`) × đực trắng (`X^w Y`) → F2 gồm `1/4 X^W X^w` (**cái mắt đỏ = 25%**) : `1/4 X^w X^w` (cái trắng = 25%) : `1/4 X^W Y` (đực đỏ = 25%) : `1/4 X^w Y` (đực trắng = 25%). Tính trên toàn F2 thì cái mắt đỏ chỉ là **`25%`**, không phải 50%!",
        trapNote: "Bạn chọn ĐÚNG là bị bẫy nhầm `50%` (riêng trong nhóm con cái) thay vì `25%` (trên tổng đàn F2)!"
      }
    },
    "pdf_tf127": {
      a: {
        explanation: "**ĐÚNG.** Gene nằm ở đoạn không tương đồng trên NST X truyền từ bố → con gái → cháu trai (gọi là **di truyền chéo**).",
        trapNote: "Nếu chọn SAI: Nhớ cặp đôi chuẩn SGK: Trên X không tương đồng = Di truyền chéo."
      },
      b: {
        explanation: "**ĐÚNG.** Gene ở vùng không tương đồng trên NST Y chỉ có ở giới XY nên truyền trực tiếp bố → con trai → cháu trai (gọi là **di truyền thẳng**).",
        trapNote: "Nếu chọn SAI: Nhớ cặp đôi chuẩn SGK: Trên Y không tương đồng = Di truyền thẳng."
      },
      c: {
        explanation: "**ĐÚNG** (ở mức nhận biết SGK). Tại **vùng tương đồng** (đoạn giống nhau nằm trên cả X và Y), một cá thể XY cũng có đủ **2 allele** (1 trên X, 1 trên Y) phân li thành cặp như một cặp NST thường. *Lưu ý nâng cao cho đề thi khó: phép lai như `X^aX^a × X^AY^a` vẫn cho tỉ lệ kiểu hình khác nhau giữa hai giới nên một số đề THPT QG có thể xét là Sai.*",
        trapNote: "Nếu chọn SAI: Lưu ý SGK chỉ rõ vùng *tương đồng* có các cặp allele tương ứng trên cả X và Y nên quy luật phân li tương tự NST thường (trừ lưu ý nâng cao khi tách riêng giới)."
      },
      d: {
        explanation: "**ĐÚNG** (khi xét ở giới dị giao tử `XY` mang NST Y). Vì chỉ có 1 chiếc Y (trên X vùng không tương đồng của Y không có allele tương ứng nào), nên gene nằm ở vùng không tương đồng của Y — dù trội hay lặn — hễ có mặt ở nam giới XY là **luôn biểu hiện thành kiểu hình**. *Lưu ý: giới `XX` không mang NST Y nên không biểu hiện.*",
        trapNote: "Nếu chọn SAI: Xét trên cơ thể mang NST Y (`XY`), không có bản sao thứ hai trên X để che chắn nên gene trên vùng không tương đồng của Y luôn được biểu hiện."
      }
    }
  },
  sa: {
    "pdf_sa128": {
      concept: "Cách làm cực dễ: Chép lại trình tự ban đầu và trình tự sau đột biến thẳng hàng với nhau rồi gạch bỏ những chữ giống nhau — chữ nào biến mất chính là đoạn bị mất!",
      steps: [
        "**Bước 1 — Đối chiếu từng chữ cái**:",
        "• Bình thường: `A - B - C - D - E - F - G - H` (8 gene).",
        "• Đột biến: `A - B - C - _ - _ - F - G - H` (còn 6 gene).",
        "**Bước 2 — Đếm chữ bị mất**: Hai chữ bị mất là **`D` và `E`** → tổng cộng **`2` gene**."
      ],
      commonMistakes: "Thường chỉ nhầm nếu đếm nhầm chữ (hoặc trả lời thành số gene *còn lại* = `6` thay vì số gene *bị mất* = `2`)."
    },
    "pdf_sa134a": {
      concept: "Đột biến cấu trúc NST làm thay đổi bộ gene trên giao tử (xuất hiện **chữ cái lạ** không thuộc cặp NST ban đầu, hoặc bị mất/lặp chữ cái). Còn **hoán vị gene bình thường** chỉ đổi vị trí `A/a, B/b, D/d, E/e` chứ **không tạo chữ cái lạ**!",
      steps: [
        "**Bước 1 — Kiểm tra 4 hình giao tử**:",
        "• Hình (1), (2), (3): Đều chỉ mang đúng 4 locus quen thuộc `A/a, B/b, D/d, E/e` (chỉ là giao tử liên kết hoặc hoán vị bình thường).",
        "• **Hình (4)**: Tự dưng xuất hiện thêm **2 gene lạ `M, N`** nhảy từ NST khác sang gắn vào → đây là giao tử mang NST bị đột biến **chuyển đoạn**.",
        "**Bước 2 — Chốt đáp số**: **`4`**."
      ],
      commonMistakes: "Dễ chọn nhầm sang hình **(2) hoặc (3)** vì thấy chữ cái in hoa/thường bị đổi chỗ (tưởng đột biến, thực ra đó chỉ là **hoán vị gene bình thường** chứ bộ gene `A, B, D, E` vẫn giữ nguyên!)."
    },
    "pdf_sa129": {
      concept: "**Độ dài phân tử DNA** tăng hoặc giảm khi tổng số cặp nucleotide (hoặc tổng chiều dài đoạn NST) thay đổi. Nếu chỉ **đảo chiều** hoặc **đổi ngang bằng nhau** thì độ dài giữ nguyên!",
      steps: [
        "**Bước 1 — Kiểm tra từng trường hợp (1) → (5)**:",
        "• **(1) Mất đoạn NST**: Làm ngắn đi → **CÓ đổi độ dài** (✓).",
        "• **(2) Lặp đoạn NST**: Làm dài ra → **CÓ đổi độ dài** (✓).",
        "• (3) Đảo đoạn NST: Chỉ quay ngược `180°` giữ nguyên số nu → KHÔNG đổi độ dài (✗).",
        "• **(4) Chuyển đoạn KHÔNG tương hỗ**: Một NST nhận thêm đoạn dài ra, NST cho mất đoạn ngắn đi → **CÓ đổi độ dài** (✓).",
        "• (5) Trao đổi chéo **cân** (hoán vị gene bình thường): Đổi 2 đoạn bằng nhau y hệt trong cặp tương đồng → KHÔNG đổi độ dài (✗).",
        "**Bước 2 — Đếm số trường hợp đúng**: `(1), (2), (4)` → tổng **`3`**."
      ],
      commonMistakes: "Hay đếm thiếu **(4) Chuyển đoạn không tương hỗ** (trả lời `2`), hoặc đếm nhầm thêm **(5)** (tưởng hoán vị gene làm đổi độ dài DNA, nhưng trao đổi chéo *cân* giữ nguyên độ dài)."
    },
    "pdf_sa130": {
      concept: "Công thức tách cặp phân li độc lập: **Số loại kiểu hình tối đa = Tích số loại kiểu hình của từng cặp**.",
      steps: [
        "**Bước 1 — Tách riêng 3 cặp**:",
        "• Cặp A (`Aa × Aa`): Cho `3/4 A_ : 1/4 aa` → **2 kiểu hình**.",
        "• Cặp B (`Bb × Bb`): Cho `3/4 B_ : 1/4 bb` → **2 kiểu hình**.",
        "• Cặp D (`Dd × dd`): Cho `1/2 Dd : 1/2 dd` → **2 kiểu hình**.",
        "**Bước 2 — Nhân lại**: Số loại kiểu hình = `2 × 2 × 2` = **`8`**."
      ],
      commonMistakes: "Thường nhầm sang tính **số loại KIỂU GENE** (`3 × 3 × 2 = 18`), hoặc lấy **cộng** (`2 + 2 + 2 = 6`) thay vì **nhân**."
    },
    "pdf_sa131": {
      concept: "Cặp allele `A, a` (1 locus gồm 2 allele) đứng riêng có **3 kiểu gene** (`AA, Aa, aa`). Khi xét đồng thời 2 cặp nằm trên 2 cặp NST khác nhau, chỉ cần **nhân** số kiểu gene từng cặp lại!",
      steps: [
        "**Bước 1 — Đếm số kiểu gene của từng cặp**:",
        "• Cặp 1 (`A, a`): `AA, Aa, aa` → **3 kiểu gene**.",
        "• Cặp 2 (`B, b`): `BB, Bb, bb` → **3 kiểu gene**.",
        "**Bước 2 — Nhân lại**: `3 × 3` = **`9` kiểu gene** (chính là `AABB, AABb, AaBB, AaBb, AAbb, Aabb, aaBB, aaBb, aabb`)."
      ],
      commonMistakes: "Rất hay nhầm với số **tổ hợp giao tử `4 × 4 = 16`** hoặc lấy `3 + 3 = 6`."
    },
    "pdf_sa132": {
      concept: "**Trội không hoàn toàn** ở hoa mõm chó: `AA` (đỏ), **`Aa` (hồng)**, `aa` (trắng). Tự thụ phấn cây hoa hồng là **`Aa × Aa`**.",
      steps: [
        "**Bước 1 — Viết sơ đồ lai `Aa × Aa`**: Cho `1/4 AA` (25% đỏ) : **`2/4 Aa` (50% hồng)** : `1/4 aa` (25% trắng).",
        "**Bước 2 — Chốt tỉ lệ % hoa hồng**: `2/4 = 1/2` = **`50%`**."
      ],
      commonMistakes: "Thường hay nhầm sang trội hoàn toàn (`75%`), hoặc nhầm `2/4` thành `25%`."
    },
    "pdf_sa133": {
      concept: "Quy đổi mô tả chữ của đề sang ký hiệu quen thuộc: Có cả A và B (`A_B_`) = **Đỏ**. Chỉ có A (`A_bb`) hoặc chỉ có B (`aaB_`) = **Vàng**. Không có cả hai (`aabb`) = **Trắng**. Yêu cầu: Đếm số **KIỂU GENE** quy định **hoa vàng**!",
      steps: [
        "**Bước 1 — Tìm xem `AaBb × AaBb` tạo ra những kiểu gene nào thuộc nhóm hoa vàng (`A_bb` và `aaB_`)**:",
        "• Nhóm chỉ có A (`A_bb`) gồm **2 kiểu gene**: `AAbb`, `Aabb`.",
        "• Nhóm chỉ có B (`aaB_`) gồm **2 kiểu gene**: `aaBB`, `aaBb`.",
        "**Bước 2 — Đếm tổng**: `2 + 2` = **`4` kiểu gene**."
      ],
      commonMistakes: "Lỗi sai phổ biến nhất: Đọc nhầm đề tưởng hỏi **tỉ lệ kiểu hình hoa vàng** (`6/16`), nên điền nhầm `6` (vì nhớ hệ số `9 : 6 : 1`), hoặc chỉ đếm 1 nhóm `A_bb` mà quên `aaB_` nên điền `2`!"
    },
    "pdf_sa134b": {
      concept: "Nhóm máu AB luôn có kiểu gene duy nhất là **`I^A I^B`**. Bài toán hỏi xác suất **'con GÁI mang nhóm máu A'** nên nhớ phải **nhân thêm `1/2` giới tính nữ**!",
      steps: [
        "**Bước 1 — Tính xác suất sinh con nhóm máu A từ bố mẹ `I^A I^B × I^A I^B`**:",
        "• Giao tử mỗi bên: `1/2 I^A : 1/2 I^B`.",
        "• Đời con: `1/4 I^A I^A` (nhóm máu **A**) : `2/4 I^A I^B` (nhóm AB) : `1/4 I^B I^B` (nhóm B) → tỉ lệ **nhóm máu A = `1/4` (`25%`)**.",
        "**Bước 2 — Nhân thêm xác suất sinh con gái (`1/2`)**: `(1/4) × (1/2) = 1/8` = **`12,5%`** (nhập `12.5` hoặc `12,5`)."
      ],
      commonMistakes: "Sai kinh điển: Quên nhân `1/2` (con gái) nên điền thẳng **`25%`**!"
    },
    "pdf_sa135": {
      concept: "Trội không hoàn toàn: Hoa đỏ chỉ có 1 kiểu gene duy nhất **`RR`**, hoa hồng chỉ có 1 kiểu gene duy nhất **`Rr`**. Viết phép lai `RR × Rr` rồi đếm số kiểu gene đời con!",
      steps: [
        "**Bước 1 — Viết phép lai**: `RR` (hoa đỏ) × `Rr` (hoa hồng).",
        "**Bước 2 — Đời con**: `1/2 RR` (đỏ) : `1/2 Rr` (hồng) → có **`2` kiểu gene**."
      ],
      commonMistakes: "Chỉ sai nếu nhầm hoa đỏ có 2 kiểu gene `RR` và `Rr` như trội hoàn toàn."
    },
    "pdf_sa136": {
      concept: "Trội không hoàn toàn: Muốn đời con phân li kiểu hình **`1 : 2 : 1`** (tổng cộng 4 tổ hợp, 3 kiểu hình phân biệt rõ cả 3 kiểu gene `AA`, `Aa`, `aa`), thì cả bố lẫn mẹ bắt buộc đều phải tạo được 2 loại giao tử `A` và `a`!",
      steps: [
        "**Bước 1 — Thử các phép lai có thể xảy ra ở 1 cặp gene (`AA, Aa, aa`)**: Chỉ duy nhất phép lai giữa **2 cây dị hợp (`Aa × Aa`)** mới cho `1 AA : 2 Aa : 1 aa` → tỉ lệ kiểu hình **`1 : 2 : 1`**!",
        "**Bước 2 — Chốt số lượng phép lai**: **`1`**."
      ],
      commonMistakes: "Đừng nhầm lẫn liệt kê thêm `AA × aa` (ra 100% dị hợp) hay `Aa × aa` (ra `1:1`)."
    },
    "pdf_sa137": {
      concept: "Quy trình 3 bước tính tỉ lệ **`ab/ab`** khi tự thụ phấn: (1) Xác định `ab` là giao tử liên kết hay hoán vị → (2) Tính tỉ lệ giao tử `ab` → (3) Bình phương lên (`ab/ab = ab × ab`)!",
      steps: [
        "**Bước 1 — Tính tỉ lệ giao tử `ab` từ `AB/ab` (`f = 20%`)**: Vì `AB/ab` là dị hợp ĐỀU nên `ab` là **giao tử LIÊN KẾT**: `ab = (100% - 20%) / 2 = 40% = 0,4`.",
        "**Bước 2 — Tính đồng hợp lặn `ab/ab` khi tự thụ phấn (hoán vị cả 2 giới `20%`)**: `ab/ab = 0,4 × 0,4 = 0,16` = **`16%`**."
      ],
      commonMistakes: "Hay nhầm lấy `ab = 20%` → tính ra `4%`, hoặc quên tự thụ phấn là `0,4 × 0,4` mà lấy thẳng `40%`."
    },
    "pdf_sa138": {
      concept: "Hai điều cần nhớ để giải bài này trong 3 giây: (1) **`20 cM` ⇔ `f = 20%`**; (2) Trong `AB/ab`, **`Ab` là giao tử HOÁN VỊ** (`= f / 2`)!",
      steps: [
        "**Bước 1 — Đổi khoảng cách ra tần số hoán vị `f`**: `20 cM` → `f = 20%`.",
        "**Bước 2 — Tính giao tử hoán vị `Ab`**: `Ab = f / 2 = 20% / 2` = **`10%`**."
      ],
      commonMistakes: "Rất nhiều bạn quên chia 2 nên điền luôn **`20`**, hoặc dùng công thức giao tử liên kết `(100%-20%)/2 = 40`!"
    },
    "pdf_sa139": {
      concept: "**BẪY RUỒI GIẤM ĐỰC + SUY NGƯỢC TỪ `ab/ab = 4%`**: Nhớ cứng: Ở **ruồi giấm**, con **đực KHÔNG có hoán vị** (`f = 0%`)! Nếu con đực là dị hợp đều `AB/ab` thì giao tử `ab` của nó là **`0,5`**, từ đó chia ngược tìm ngay giao tử `ab` của con cái!",
      steps: [
        "**Bước 1 — Phân tích kiểu gene ruồi ĐỰC**: Muốn tạo được đời con đồng hợp lặn **`ab/ab` (= 4% ≠ 0)** thì cả bố và mẹ đều phải tạo được giao tử **`ab`**. Mà ruồi đực không hoán vị, nên để có `ab` thì ruồi đực bắt buộc phải có kiểu gene **`AB/ab`** → cho giao tử **`ab(đực) = 0,5`**!",
        "**Bước 2 — Tính giao tử `ab` của ruồi CÁI**: Ta có `ab/ab = ab(cái) × ab(đực) = 0,04` → `ab(cái) = 0,04 / 0,5 = 0,08` (**`8%`**).",
        "**Bước 3 — Tìm `f` từ `ab(cái) = 8%`**: Vì `8% < 25%` nên ở ruồi cái, **`ab` là giao tử HOÁN VỊ** (tức ruồi cái dị hợp chéo `Ab/aB`, và `ab = f / 2`) → `f = 2 × 8%` = **`16%`**!"
      ],
      commonMistakes: "Sai 2 kiểu cực hay gặp: (1) Quên ruồi đực không hoán vị nên khai căn `√0,04 = 0,2` (rồi suy sai `f = 40%`); (2) Tìm được `ab(cái) = 8%` xong quên nhân 2 nên điền nhầm **`8%`**!"
    },
    "pdf_sa140": {
      concept: "Mẹo vẽ nhanh **bản đồ di truyền**: Luôn tìm **cặp có khoảng cách LỚN NHẤT đặt ở 2 đầu mút**, rồi lấy tổng cộng lại để kiểm tra xem các điểm còn lại nằm chen vào khúc nào!",
      steps: [
        "**Bước 1 — Tìm 2 gene ở 2 đầu mút**: `H – G = 20 cM` là lớn nhất → `H` và `G` nằm ở 2 đầu đoạn NST dài 20 cM.",
        "**Bước 2 — Đặt điểm `A`**: Ta có `H – A = 18 cM` và `A – G = 2 cM`. Vì `18 + 2 = 20` nên **`A` nằm giữa `H` và `G`, rất sát `G`** (cách `H` 18 cM, cách `G` 2 cM).",
        "**Bước 3 — Đặt điểm `B`**: Ta có `H – B = 8 cM` và `B – A = 10 cM`. Vì `8 + 10 = 18` (= `H–A`), nên **`B` nằm giữa `H` và `A`** (cách `H` 8 cM).",
        "**Bước 4 — Chốt trật tự & đối chiếu hình**: Trật tự đúng là **`H – B – A – G`** (hoặc đọc ngược `G – A – B – H`), tương ứng **Hình số `4`**!"
      ],
      commonMistakes: "Cần cộng kiểm tra đủ đoạn thẳng chứ không chỉ nhìn 2 cặp đầu; cẩn thận chọn nhầm hình đặt `B` ra ngoài hoặc đổi vị trí `A` gần `H`."
    },
    "pdf_sa141": {
      concept: "**LIÊN HỆ GIỮA TỈ LỆ TẾ BÀO HOÁN VỊ VÀ TẦN SỐ HOÁN VỊ `f`**: Mỗi 1 tế bào sinh hạt phấn giảm phân có trao đổi chéo chỉ tạo **50% giao tử hoán vị** (`2/4` hạt phấn). Do đó: **Tỉ lệ TẾ BÀO xảy ra hoán vị luôn GẤP ĐÔI tần số hoán vị `f` (`% tế bào HV = 2f`)**!",
      steps: [
        "**Bước 1 — Tính % tế bào ĐÃ xảy ra hoán vị**: Với `f = 20%`, tỉ lệ tế bào sinh hạt phấn xảy ra hoán vị = `2 × f = 2 × 20%` = **`40%`**.",
        "**Bước 2 — Suy ra % tế bào KHÔNG xảy ra hoán vị**: `100% - 40%` = **`60%`**.",
        "**Bước 3 — Tính số tế bào không hoán vị trên tổng 3000 tế bào**: `60% × 3000 = 0,6 × 3000` = **`1800` tế bào**."
      ],
      commonMistakes: "Lỗi sai phổ biến nhất: tưởng `% tế bào hoán vị = f = 20%`, rồi lấy `80% × 3000 = 2400` — hoặc tính ra số tế bào *có* hoán vị (`1200`) rồi quên lấy `3000 - 1200 = 1800`!"
    }
  }
};
