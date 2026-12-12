# Hướng dẫn viết bài (Zed + Claude Code)

Quy trình: bạn viết nội dung trong Zed, còn **Claude Code lo phần dịch, review văn phong, chèn ảnh và đồng bộ hai ngôn ngữ**. Claude đã biết giọng văn của blog và quy ước thư mục nhờ file `CLAUDE.md` ở gốc repo, nên bạn không cần giải thích lại mỗi lần.

## 1. Cấu trúc một bài

```
src/content/posts/<slug>/
├── index.md        # Tiếng Anh (mặc định) -> /posts/<slug>/
├── index.vi.md     # Tiếng Việt           -> /vi/posts/<slug>/
├── thumbnail.jpg   # ảnh bìa (tùy chọn)
└── hinh-1.png      # ảnh trong bài
```

- Hai file dùng chung thư mục, chung slug và chung ảnh.
- Tên ảnh viết thường, không dấu, không dấu cách (ví dụ `flow-diagram.png`).
- Link nội bộ trong bản tiếng Việt phải có `/vi/` ở đầu: `/vi/posts/<slug>/`. Bản tiếng Anh thì không.

## 2. Tạo bài mới

```bash
pnpm new-post my-first-post "Tiêu đề bài viết"
```

Lệnh này tạo thư mục kèm `index.md` và `index.vi.md` với frontmatter sẵn, `draft: true`. Thêm `--no-vi` nếu chỉ muốn bản tiếng Anh.

Slug chỉ gồm chữ thường, số và dấu gạch ngang (`my-first-post`).

## 3. Viết

1. Chạy `pnpm dev`, mở http://localhost:4321/ (bài nháp chỉ hiện ở môi trường dev).
2. Mở file bài trong Zed. Bạn có thể viết **bằng tiếng Việt hoặc tiếng Anh, tùy bạn**, vào đúng file của ngôn ngữ đó, rồi nhờ Claude dịch sang file còn lại.
3. Điền `description`, `tags`, `category` ở đầu file.
4. Ảnh: copy ảnh vào thư mục bài, rồi chèn `![mô tả](./ten-anh.png "chú thích")`. Ảnh bìa đặt ở `image: "./thumbnail.jpg"`.

## 4. Nhờ Claude làm giúp

Mở Claude Code trong thư mục repo rồi nói bằng lời bình thường. Một số câu mẫu:

| Bạn muốn | Nói với Claude |
|:--|:--|
| Dịch sang tiếng Anh | `Dịch bài my-first-post sang tiếng Anh` |
| Dịch ngược sang tiếng Việt | `Viết bản tiếng Việt cho bài my-first-post từ bản tiếng Anh` |
| Review văn phong | `Review văn phong bài my-first-post (bản tiếng Việt)` |
| Đồng bộ sau khi sửa | `Mình vừa sửa bản tiếng Việt của my-first-post, cập nhật bản tiếng Anh cho khớp` |
| Chèn ảnh | `Thêm ảnh ~/Downloads/so-do.png vào bài my-first-post, ngay sau phần "Workflow"` |
| Tạo bài mới | `Tạo bài mới slug my-second-post, tiêu đề "..."` |
| Kiểm tra trước khi đăng | `Kiểm tra bài my-first-post trước khi đăng` |

Cách Claude làm việc (theo `CLAUDE.md`):
- Sửa thẳng vào file, rồi **tóm tắt những chỗ đã đổi** để bạn duyệt. Bạn xem diff trong Zed hoặc `git diff`.
- Giữ nguyên nội dung kỹ thuật và ý kiến của bạn, chỉ chuyển ngữ và chỉnh cách diễn đạt.
- Bản tiếng Anh giữ giọng "người bạn kể chuyện chậm rãi": xưng "I", gọi người đọc là "you", ấm áp, emoji tiết chế. Thuật ngữ như Scrum, Sprint, ticket, WIP limit giữ nguyên, dùng nhất quán.
- Câu nào có thể hiểu hai nghĩa thì Claude hỏi lại bạn thay vì đoán.
- **Claude không commit hay push nếu bạn chưa bảo.**

Mẹo: nếu muốn bản dịch theo ý riêng (ví dụ cách dịch một thuật ngữ), cứ nói thẳng trong câu nhờ, ví dụ "dịch 'Daily' thành 'Daily Standup' xuyên suốt".

## 5. Đăng bài

1. Đọc lại cả hai bản trên localhost (`/posts/<slug>/` và `/vi/posts/<slug>/`). Dùng nút EN/VI trên thanh điều hướng để chuyển qua lại.
2. Đổi `draft: true` thành `draft: false` ở **cả hai file**.
3. Nhờ Claude: `Commit và push bài my-first-post`, hoặc tự chạy `git add`, `git commit`, `git push`. Vercel sẽ tự deploy.

Nếu bài chỉ có một ngôn ngữ thì vẫn đăng được. Nút chuyển ngôn ngữ trên bài đó sẽ đưa người đọc về trang chủ của ngôn ngữ kia.

## 6. Bảng tra cú pháp

**Frontmatter**

```yaml
---
title: "Tiêu đề"
published: 2026-12-12
description: "Mô tả ngắn hiện dưới tiêu đề ở danh sách bài"
image: "./thumbnail.jpg"   # ảnh bìa, cùng thư mục
tags: [Tag 1, Tag 2]
category: Project Management
draft: true                # đổi false khi đăng
---
```

**Hộp chú thích** (dùng được ở cả hai ngôn ngữ)

```md
:::note[Tiêu đề tùy chọn]
Nội dung
:::
```

Các loại: `note`, `tip`, `important`, `warning`, `caution`. Dạng GitHub (`> [!NOTE]`) cũng chạy.

**Thẻ GitHub repo**

```md
::github{repo="owner/repo"}
```

**Code block**

````md
```ts title="file.ts" {2,4-5}     # đặt tên file, tô đậm dòng
```ts showLineNumbers             # hiện số dòng
```ts collapse={1-5}              # thu gọn dòng 1-5
````

**Công thức toán:** `$E=mc^2$` hoặc khối `$$ ... $$`.

## 7. Xử lý sự cố

| Triệu chứng | Nguyên nhân thường gặp |
|:--|:--|
| Bài không hiện ở trang chủ | Còn `draft: true` (chỉ hiện ở dev), hoặc file không tên đúng `index.md` / `index.vi.md` |
| Ảnh bìa không hiện | Sai tên file trong `image:` hoặc tên ảnh có dấu cách |
| Link series trong bản tiếng Việt về trang tiếng Anh | Thiếu `/vi/` ở đầu link |
| Nút EN/VI dẫn về trang chủ | Bài chưa có bản ở ngôn ngữ kia |
