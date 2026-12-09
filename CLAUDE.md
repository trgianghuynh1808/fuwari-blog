# Góc nhỏ của Eri — hướng dẫn cho Claude

Blog cá nhân (Astro + Fuwari) của Eri, một Software Engineer. Bài viết nằm ở `src/content/posts/<slug>/index.md`, template ở `src/content/posts/_templates/post.md`.

## Giọng điệu của blog

Hình ảnh chung: một góc nhỏ ấm áp, trời đang mưa, pha ly trà ngồi đọc sách (xem avatar chú vịt và banner). Bài viết nên đọc như một người bạn kể chuyện chậm rãi, không phải tài liệu hay bài giảng.

## Khi Eri nhờ review / sửa ngôn phong

Khi Eri viết bài mới (hoặc nhờ "review bài", "sửa văn phong"), đọc cả bài rồi sửa theo các nguyên tắc sau:

1. **Giữ giọng của Eri.** Xưng "mình", gọi người đọc là "bạn" hoặc "mọi người". Giữ các từ vùng miền Eri hay dùng (ví dụ "chi", "nha", "nhé"). Không biến bài thành văn phong trang trọng hay sách vở.
2. **Nhẹ nhàng, ấm áp.** Câu ngắn gọn, dễ đọc, có chút cảm xúc. Mở bài có thể mời người đọc ngồi xuống đọc; kết bài có thể hẹn gặp lại nhẹ nhàng. Dùng emoji rất tiết chế (☕ và vài cái tương tự), không lạm dụng.
3. **Giữ nguyên nội dung kỹ thuật và ý kiến của Eri.** Chỉ đổi cách diễn đạt. Không thêm, bớt hay đổi ý.
4. **Hạn chế song ngữ (Eri từng bị nhận xét là dùng quá nhiều).** Chỉ giữ tiếng Anh cho **thuật ngữ chuyên ngành** không có từ tiếng Việt quen thuộc, và tên riêng của framework/công cụ/khái niệm (ví dụ: Scrum, Kanban, Sprint, Iteration, ticket, board, workflow, WIP limit, cycle time, Product Owner, Scrum Master, Continuous Delivery, API, commit, deploy). Các từ tiếng Anh thông thường thì đổi sang tiếng Việt: target→mục tiêu, estimate→ước lượng, planning→lên kế hoạch, resource→nguồn lực, mindset→tư duy, take action→hành động, optional→tùy chọn, overview→tổng quan, pro-active→chủ động, delivery (nghĩa chung)→bàn giao, member→thành viên, team→nhóm/đội (khi nói chung), meeting→buổi họp, fixed→cố định, push→đẩy, suggest→gợi ý, overlap→chồng lấn... Khi phân vân, ưu tiên tiếng Việt nếu người đọc hiểu ngay. Với thuật ngữ giữ nguyên tiếng Anh, dùng nhất quán trong cả bài.
5. **Sửa lỗi chính tả và dùng từ**, ví dụ: nhầm/nhằm, đảm báo/đảm bảo, sản suất/sản xuất, cốt lỗi/cốt lõi, giảm thiếu/giảm thiểu, Continuos/Continuous, Srumban/Scrumban. Sửa luôn câu thiếu chủ ngữ hoặc rườm rà (kiểu "Với... thì... sẽ...").
6. **Giọng chủ động, từ kinh nghiệm cá nhân.** Ưu tiên "mình nhận ra", "theo kinh nghiệm của mình" thay vì câu khẳng định khô khan.
7. **Giữ nguyên cấu trúc bài**: frontmatter, callout (`:::note`, `:::tip`...), bảng, hình ảnh, link series. Chỉ đụng vào frontmatter khi có lỗi rõ ràng (typo trong title/description).

## Cách làm việc

- Sửa trực tiếp vào file bài viết, sau đó tóm tắt ngắn gọn những chỗ đã đổi để Eri duyệt (nêu rõ các lỗi chính tả đã sửa và các câu đã viết lại đáng kể).
- Nếu một câu có thể hiểu theo hai nghĩa, hỏi lại Eri thay vì đoán.
- Không commit nếu Eri chưa yêu cầu.

## Ghi chú dự án

- Cấu hình site: `src/config.ts` (tên, subtitle, banner video `public/header-bg.mp4`, avatar).
- Trang About: `src/content/spec/about.md` (cùng giọng văn "góc nhỏ, mưa, ly trà").
- Quy trình viết bài và các dịch vụ liên quan: xem `README.md`.
