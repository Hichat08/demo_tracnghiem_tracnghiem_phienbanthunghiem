const questions = [
  [
    "Thuộc tính CSS nào quy định cỡ chữ của phần tử văn bản?",
    "A. font-style",
    "B. font-weight",
    "C. font-size",
    "D. text-align",
  ],
  [
    "Để định dạng một phần tử HTML theo lớp (class), trong CSS bạn dùng ký tự nào?",
    "A. #",
    "B. .",
    "C. @",
    "D. $",
  ],
  [
    "Trong CSS, ký hiệu nào biểu thị cho bộ chọn tất cả các phần tử?",
    "A. #",
    "B. .",
    "C. *",
    "D. %",
  ],
  [
    "Câu lệnh CSS nào sau đây đúng để thay đổi màu nền cho một phần tử có id là 'menu'?",
    "A. .menu {background-color: red;}",
    "B. menu {background-color: red;}",
    "C. #menu {background-color: red;}",
    "D. $menu {background-color: red;}",
  ],
  [
    "Trong mô hình hộp CSS, phần nào xác định khoảng cách giữa nội dung và đường viền?",
    "A. Margin",
    "B. Padding",
    "C. Border",
    "D. Content",
  ],
  [
    "Thành phần nào trong mô hình hộp điều chỉnh khoảng cách với phần tử bên ngoài?",
    "A. Padding",
    "B. Margin",
    "C. Border",
    "D. Content",
  ],
  [
    "Thuộc tính nào được dùng để định dạng kiểu viền như nét liền, nét đứt...?",
    "A. border-style",
    "B. padding",
    "C. outline",
    "D. margin-style",
  ],
  [
    "Học máy (Machine Learning) là gì?",
    "A. Một phương pháp lập trình truyền thống để viết mã cho từng tác vụ cụ thể.",
    "B. Một lĩnh vực của trí tuệ nhân tạo, giúp máy tính tự học từ dữ liệu mà không cần lập trình rõ ràng.",
    "C. Một hệ thống điều khiển tự động không liên quan đến trí tuệ nhân tạo.",
    "D. Một thuật toán chỉ áp dụng trong lĩnh vực toán học và thống kê.",
  ],
  [
    "Trong các ứng dụng sau, ứng dụng nào KHÔNG phải là ví dụ của Học máy?",
    "A. Nhận dạng tiếng nói và chữ viết.",
    "B. Lọc thư rác trong hộp thư điện tử.",
    "C. Soạn thảo văn bản tự động không cần dữ liệu đầu vào.",
    "D. Hệ thống chẩn đoán bệnh dựa trên hình ảnh y khoa.",
  ],
  [
    "Dữ liệu lớn (Big Data) KHÔNG có đặc trưng nào sau đây?",
    "A. Volume",
    "B. Velocity",
    "C. Vulnerability",
    "D. Variety",
  ],
  [
    "Khoa học dữ liệu giúp ích gì cho doanh nghiệp?",
    "A. Thiết kế logo công ty.",
    "B. Tăng độ bảo mật tài khoản mạng xã hội.",
    "C. Phân tích hành vi khách hàng để cải thiện dịch vụ.",
    "D. Giảm giá sản phẩm định kỳ.",
  ],
  [
    "Công cụ nào sau đây thường được dùng trong phân tích dữ liệu?",
    "A. Notepad",
    "B. Python",
    "C. MS Paint",
    "D. Firefox",
  ],
  [
    "Dạng dữ liệu nào sau đây KHÔNG phải là dữ liệu lớn?",
    "A. 1 file văn bản 10 trang.",
    "B. Video camera giám sát 24/7.",
    "C. Lịch sử mua sắm của hàng triệu người dùng.",
    "D. Hình ảnh avatar cá nhân 300x300 px.",
  ],
  [
    "Câu nào sau đây mô tả đúng về đặc điểm của dữ liệu lớn?",
    "A. Lớn về khối lượng, đa dạng, tạo ra nhanh.",
    "B. Luôn đúng và đáng tin cậy.",
    "C. Dễ dàng xử lý bằng Excel.",
    "D. Chủ yếu là văn bản.",
  ],
  [
    "Công nghệ nào sau đây giúp xử lý dữ liệu lớn hiệu quả?",
    "A. Máy tính cá nhân.",
    "B. Ổ cứng di động.",
    "C. Điện toán đám mây (Cloud Computing).",
    "D. USB 64GB.",
  ],
  [
    "Phát biểu nào sau đây là ĐÚNG về CSS?",
    "A. CSS là ngôn ngữ lập trình.",
    "B. CSS giúp định dạng cách hiển thị của HTML.",
    "C. CSS chỉ được dùng trong JavaScript.",
    "D. CSS không thể dùng cho văn bản.",
  ],
  [
    "Cặp thẻ nào sau đây viết SAI cú pháp trong HTML?",
    "A. &lt;html&gt;…&lt;/html&gt;",
    "B. &lt;p&gt;…&lt;/p&gt;",
    "C. &lt;title&gt; Tiêu đề &lt;/title&gt;",
    "D. &lt;body&gt;…&lt;/body&gt;",
  ],
  [
    "Khi cần áp dụng cùng một định dạng cho nhiều phần tử HTML, ta nên dùng?",
    "A. ID",
    "B. Class",
    "C. Tag",
    "D. Style inline",
  ],
  [
    "Để thay đổi cỡ chữ của đoạn văn bản dùng thuộc tính nào?",
    "A. font-size",
    "B. text-align",
    "C. background-color",
    "D. width",
  ],
  [
    "Sự khác biệt chính giữa margin và padding trong mô hình hộp là gì?",
    "A. Margin tạo khoảng cách bên trong viền, padding tạo khoảng cách bên ngoài viền",
    "B. Margin tạo khoảng cách bên ngoài viền, padding tạo khoảng cách bên trong viền",
    "C. Margin và padding không có sự khác biệt",
    "D. Margin tạo viền, padding tạo nội dung",
  ],
  [
    "Hình ảnh trong trang web nên như thế nào?",
    "A. Phù hợp nội dung và dung lượng tối ưu.",
    "B. Càng to càng đẹp.",
    "C. Không cần quan tâm đến tốc độ tải.",
    "D. Lấy mọi hình trên mạng không cần kiểm tra.",
  ],
  [
    "Một trang web báo tường cần kết hợp những yếu tố gì?",
    "A. Văn bản và liên kết",
    "B. Âm thanh và video",
    "C. Văn bản, hình ảnh, biểu mẫu",
    "D. Chỉ ảnh động",
  ],
  [
    "Ứng dụng nào là ví dụ điển hình cho trí tuệ nhân tạo?",
    "A. Hệ thống đề xuất phim của Netflix",
    "B. Trang tính Google Sheets",
    "C. Trang web giới thiệu sản phẩm tĩnh",
    "D. Trò chơi xếp hình offline",
  ],
  [
    "Đặc trưng nổi bật nào giúp nhận biết dữ liệu lớn từ camera giám sát 24/7?",
    "A. Volume",
    "B. Veracity",
    "C. Velocity",
    "D. Variety",
  ],
  [
    "Để liên kết một tập tin CSS bên ngoài, bạn dùng thẻ nào?",
    "A. &lt;link&gt;",
    "B. &lt;style&gt;",
    "C. &lt;script&gt;",
    "D. &lt;css&gt;",
  ],
  [
    "Thành phần nào KHÔNG thuộc mô hình hộp CSS?",
    "A. Border",
    "B. Padding",
    "C. Margin",
    "D. Grid",
  ],
];
// 👉 bạn paste tiếp đủ 26 câu ở đây

const optionLetters = ["A", "B", "C", "D"];

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function renderQuiz(shuffle = false) {
  const questionList = questions.map((q, index) => ({
    id: `q${index + 1}`,
    text: q[0],
    options: q.slice(1).map((optText, idx) => ({
      original: optionLetters[idx],
      text: optText,
    })),
  }));

  if (shuffle) {
    shuffleArray(questionList);
  }

  let html = "";

  questionList.forEach((q, i) => {
    const options = [...q.options];
    if (shuffle) {
      shuffleArray(options);
    }

    html += `
  <div class="card" id="q${i + 1}">
    <b>Câu ${i + 1}: ${q.text}</b>

    ${options
      .map(
        (opt) => `
      <label class="option">
        <input type="radio" name="${q.id}" value="${opt.original}">
        ${opt.text}
      </label>
    `,
      )
      .join("")}

    <div class="result"></div>
  </div>`;
  });

  document.getElementById("quiz24").innerHTML = html;
}

renderQuiz(false);
