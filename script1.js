const tfQuestions = [
  [
    "Câu 1: An nói với Huy về CSS – Bộ chọn như sau:",
    [
      "Bộ chọn lớp được khai báo bằng dấu chấm.",
      "Bộ chọn định danh được khai báo bằng dấu #.",
      "Bộ chọn lớp và bộ chọn định danh có thể áp dụng cho nhiều phần tử cùng lúc.",
      "Bộ chọn định danh không cần phải bắt đầu bằng dấu hash trong CSS.",
    ],
  ],
  [
    "Câu 2: Khi làm bài tập nhóm về trang web báo tường Huy nói với các bạn trong nhóm về hiển thị phần tử như sau:",
    [
      "h1 và p bắt đầu dòng mới.",
      "img và a hiển thị cùng dòng.",
      "CSS không thể thay đổi kiểu hiển thị.",
      "div thường dùng để bố cục.",
    ],
  ],
  [
    "Câu 3: Ứng dụng trí tuệ nhân tạo trong giáo dục",
    [
      "Hệ thống học trực tuyến có thể sử dụng AI để cá nhân hóa lộ trình học cho từng học sinh.",
      "AI không thể hỗ trợ chấm bài trắc nghiệm vì không hiểu nội dung.",
      "Ứng dụng AI giúp giáo viên phát hiện học sinh học kém để có kế hoạch hỗ trợ phù hợp.",
      "Hệ thống học trực tuyến dùng AI chỉ có thể hoạt động khi có kết nối Internet.",
    ],
  ],
  [
    "Câu 4: Thiết kế website cho cửa hàng trực tuyến",
    [
      "Website cần hiển thị đẹp trên cả máy tính và điện thoại (responsive).",
      "Có thể bỏ qua tối ưu tốc độ tải vì mạng bây giờ rất nhanh.",
      "Nên tích hợp chức năng giỏ hàng và thanh toán trực tuyến.",
      "Nên sử dụng hình ảnh sản phẩm chất lượng cao nhưng được nén tối ưu dung lượng.",
    ],
  ],
  [
    "Câu 5: Phân tích dữ liệu khách hàng trong doanh nghiệp",
    [
      "Doanh nghiệp có thể dùng dữ liệu mua sắm để cá nhân hóa quảng cáo.",
      "Chỉ cần thu thập dữ liệu là có thể đưa ra quyết định kinh doanh đúng.",
      "Cần đảm bảo quyền riêng tư và bảo mật khi xử lý dữ liệu khách hàng.",
      "Các biểu đồ và báo cáo giúp ban lãnh đạo hiểu xu hướng hành vi khách hàng.",
    ],
  ],
];
// 👉 bạn paste tiếp đủ 5 câu ở đây

let html2 = "";

tfQuestions.forEach((q, i) => {
  const promptText = q[0].startsWith(`Câu ${i + 1}:`)
    ? q[0]
    : `Câu ${i + 1}: ${q[0]}`;
  html2 += `<div class="card" id="p2q${i + 1}">
  <b>${promptText}</b>`;

  q[1].forEach((y, idx) => {
    let k = ["A", "B", "C", "D"][idx];
    html2 += `
    <div class="truefalse-box">
      <div class="truefalse-statement">${k}. ${y}</div>
      <div class="truefalse-options">
        <label><input type="radio" name="q${i + 1}_${k}" value="true"> Đúng</label>
        <label><input type="radio" name="q${i + 1}_${k}" value="false"> Sai</label>
      </div>
    </div>`;
  });

  html2 += `<div class="result"></div></div>`;
});

document.getElementById("truefalse").innerHTML = html2;
