---
title: "Scrumban Process - Phần 1: Giới thiệu"
published: 2026-11-01
description: Scrumban là gì? Vì sao Scrumban đang trở thành xu hướng...
image: ./scrum-ban.jpg
tags:
  - Scrumban
  - Development Process
category: Project Management
draft: false
---

:::note[Series]
Mình chia loạt bài này thành nhiều phần để mọi người đọc nhẹ nhàng hơn. Series gồm có:

- [Phần 1: Giới thiệu các yếu tố của Scrumban.](/vi/posts/scrum-ban-part-1/)
- [Phần 2: Scrumban workflow và các yếu tố có thể ảnh hưởng trong quá trình vận hành.](/vi/posts/scrum-ban-part-2/)
  :::

> Mình từng làm Scrum Master cho một nhóm nhỏ (~5 người). Trong quá trình vận hành, mình nhận ra các mô hình phát triển phần mềm quen thuộc như Kanban, Waterfall, Scrum... chưa thực sự vừa vặn với nhóm.\
> Ví dụ với **Scrum**:
>
> - Nhóm nhỏ nhưng Scrum lại cần đủ các vai trò: Scrum Master, Product Owner, Development Team. Kết quả là các vai trò bị chồng lên nhau (mỗi người phải gánh nhiều vai trò).
> - Khó chọn Sprint Time cho vừa: chu kỳ quá ngắn thì nguồn lực không đủ để hoàn thành trọn vẹn một tính năng, còn quá dài thì lại không hợp với định hướng Continuous Delivery.
> - Các buổi họp của Scrum (Daily, Start Sprint, End Sprint, Retrospective) tốn khá nhiều thời gian. Mục đích của chúng là đảm bảo tính minh bạch, nhưng với nhóm nhỏ thì việc này hoàn toàn có thể làm nhẹ nhàng mà không cần họp nhiều đến vậy.

## Vậy Scrumban là gì?

Scrumban là sự kết hợp những điểm hay của Scrum và Kanban thành một framework quản lý dự án lai (mọi người có thể xem trước tổng quan qua banner của bài viết nhé).

### <u>A. Kế thừa các yếu tố từ Scrum</u>

- **Sprint:**
  - <u>Với Scrum:</u> một Sprint sẽ kéo dài từ _2-4 tuần_, phụ thuộc vào quy mô của mục tiêu trong Sprint.
  - <u>Với Scrumban:</u> thời gian của Sprint (hay Iteration) ngắn hơn _(2 tuần)_. Thời gian Sprint được cố định, không đẩy thêm ticket khi chưa hoàn thành, để vẫn giữ được mục tiêu Continuous Delivery.
- **Daily Standup:** thời lượng < 10 phút. Cả nhóm sẽ xoay quanh 3 câu hỏi: Đã hoàn thành chi? Đang làm chi? Có vướng mắc chi không?
- **Sprint Planning:** cùng nhau xác định mục tiêu của Sprint và lượng ticket vừa sức với thời lượng Sprint.
  - <u>Với Scrum:</u> bước lập kế hoạch dùng để ước lượng thời gian cần cho mục tiêu, từ đó chọn thời lượng Sprint cho phù hợp.
  - <u>Với Scrumban:</u> ở bước lập kế hoạch cần chốt số lượng ticket có thể hoàn thành trong một Iteration với thời gian cố định. \
    _=> Ước lượng sẽ chính xác hơn vì mình chỉ lên kế hoạch trong một khoảng thời gian đủ nhỏ._
- **Vai trò (tùy chọn):** Scrumban không chia nhiều vai trò, thông thường chỉ có Development Team và Project Manager (tùy chọn). Project Manager giúp mục tiêu đề ra bám sát nhu cầu thực tế của dự án.
- **Retrospective (tùy chọn):** thông thường buổi này được làm vào cuối mỗi Sprint. Theo kinh nghiệm của mình, với tần suất đó thường chỉ kịp cải thiện những vấn đề nhỏ lẻ. Trong phát triển phần mềm, vấn đề cốt lõi hầu như nằm ở yếu tố con người, mà điều này thì không thể thay đổi trong một sớm một chiều. Cá nhân mình gợi ý khoảng 2-3 Sprint/lần sẽ vừa phải hơn.

### <u>B. Kế thừa các yếu tố từ Kanban </u>

- **Kanban board:** Scrumban kế thừa Visualize Work của Kanban, giúp tổng quát hóa quy trình làm việc bằng những trạng thái dễ hình dung hơn (không thuần kỹ thuật).
- **Pull system:** Lượng ticket đưa vào board sẽ vừa với sức chứa của nhóm, thay vì kéo thật nhiều cho đầy.

:::important
_Với mình, việc nhóm có kiểm soát được khối lượng công việc và quy trình phát triển có suôn sẻ hay không phụ thuộc rất nhiều vào tư duy của người điều phối (với Scrum là Scrum Master, với Scrumban là Project Manager). \
Không chỉ quyết định xem Sprint này làm những gì, người điều phối còn cần hiểu những khó khăn nhóm đang gặp, bối cảnh của Sprint và những thay đổi liên tục trong quá trình vận hành, để có thể hành động đúng lúc._\
**_Sứ mệnh của người điều phối là giúp quá trình vận hành suôn sẻ nhất có thể và giảm bớt áp lực cho các bên._**
:::

- **Work-in-progress (WIP) limit**: đặt giới hạn số ticket ở từng giai đoạn. Kanban trực quan hóa quy trình sản xuất, nên mỗi trạng thái của ticket sẽ do một vai trò đảm nhiệm. Khi ticket dồn lại quá nhiều ở một vai trò sẽ gây nghẽn cổ chai, và về lâu dài còn ảnh hưởng đến sức khỏe tinh thần của thành viên.

- **Continuous workflow**: với Scrum, ticket phải hoàn thành hết trong Sprint, còn Scrumban cho phép quy trình chạy liên tục. Nghĩa là khi kết thúc Sprint, không bắt buộc mọi ticket phải đi hết đến bước cuối cùng. Có thể vẫn còn vài ticket đang chờ bàn giao sang Sprint sau...

- **Focus on cycle time**: mục tiêu của Kanban không phải là làm thật nhiều ticket, cũng không phải chạy theo mục tiêu, mà là tối ưu cycle time (thời gian từ lúc ticket được lên kế hoạch đến lúc bàn giao). Nói nôm na là làm mượt từng bước trong quy trình sản xuất. Khi đó mục tiêu sẽ đến dễ dàng hơn, và áp lực thực thi cũng nhẹ đi.

### <u>C. Tổng quan</u>

| Loại                  | Scrum                                                                  | Kanban                                                         | Scrumban                                                                                                   |
| --------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Cách tiếp cận**     | Nghiêm ngặt                                                            | Linh hoạt và thoải mái                                         | Cân bằng                                                                                                   |
| **Vai trò**           | Vai trò được định nghĩa: Product Owner, Scrum Master, Development Team | Không có vai trò định sẵn, nhưng nhiều nhóm có Project Manager | Không có vai trò định sẵn, nhưng thường có Project Manager                                                 |
| **Chu kỳ/thời gian**  | Sprint cố định, thường kéo dài 2-4 tuần                                | Quy trình làm việc liên tục không có vòng lặp cố định          | Chu kỳ làm việc ngắn, gọi là Iteration, kéo dài tối đa 2 tuần                                             |
| **Quản lý công việc** | Push system: công việc được giao cho thành viên                   | Pull system: thành viên tự chọn công việc                      | Pull & push system: Project Manager đẩy công việc vào cột To-Do, nhưng thành viên kéo công việc từ đó |
| **Chỉ số hiệu suất**  | Velocity                                                               | Cycle time                                                     | Average cycle time                                                                                         |

> Ở [Phần 2](/vi/posts/scrum-ban-part-2/)
> , mình sẽ chia sẻ cách vận hành Scrumban, những lưu ý trong quá trình áp dụng và ưu/nhược điểm của quy trình này. Hẹn gặp lại bạn nhé, pha sẵn ly trà chờ nha ^^~ ☕
