# Packing Donated Books — Logistics Change Request Decision System

Ứng dụng minh họa thuật toán **Tư duy tính toán (Computational Thinking)** giải quyết bài toán đóng gói sách quyên góp và xử lý yêu cầu thay đổi vào phút chót trước khi xe vận chuyển đến.

## Cấu trúc thư mục

```text
packing-donated-books/
├── index.html      # Giao diện người dùng (HTML layout)
├── style.css       # Định dạng giao diện (Dark mode, responsive grid)
├── algorithm.js    # Lõi thuật toán (CanHold Flat Stacking, HandleChange, ChooseBest, Escalate)
├── app.js          # Quản lý trạng thái UI, kịch bản kiểm thử mẫu (Presets) & sự kiện
└── README.md       # Tài liệu hướng dẫn cấu trúc và cách chạy
```

## Quy trình 5 bước trong `algorithm.js`

1. **Validate & Trace (`validateRequest`, `findAffectedBoxes`)**: Kiểm tra tính hợp lệ của yêu cầu (`ADD`, `REMOVE`, `REPLACE`) và truy vết hộp bị ảnh hưởng qua `manifest` và `set_id`.
2. **Enumerate Options (`enumerateOptions`, `canHold`)**:
   - Kiểm tra điều kiện xếp chồng phẳng (**Flat Stacking**): tải trọng tối đa, xoay mặt bìa $90^\circ$ trên mặt đáy hộp `(L × W)`, và tổng độ dày chồng sách `sum(H) <= box.inner.H`.
   - Sinh tối đa 3 nhóm phương án cho `ADD`: `O1 (ADD_TO_EXISTING)`, `O2 (NEW_BOX_FOR_ITEM)`, và `O3 (REPACK_TO_LARGER)`.
3. **Constraint Filtering & Escalation (`handleChange`, `escalate`)**: Lọc phương án thỏa `time_left` và `van_space_left`. Nếu không có phương án khả thi, kích hoạt `ESCALATE` để điều phối viên quyết định (không tự ý bỏ sách).
4. **Dynamic Scoring (`chooseBest`)**: Chuẩn hóa thời gian và không gian về thang $[0, 1]$ với trọng số động:
   - Chế độ gấp (`time_left <= CRITICAL_TIME`): `0.7 * Time + 0.3 * Space`
   - Chế độ cân bằng: `0.5 * Time + 0.5 * Space`
5. **Apply & Audit (`applyPlan`, `verifyCompleteness`)**: Cập nhật kho hộp, danh sách hộp của trường, nhãn `k/n`, trạng thái `SEALED` và kiểm toán đủ số lượng sách.

## Cách chạy

- **Cách 1 (Chạy trực tiếp):** Mở file `index.html` bằng bất kỳ trình duyệt hiện đại nào (Chrome, Edge, Firefox).
- **Cách 2 (GitHub Pages):** Push toàn bộ thư mục lên repository GitHub, vào **Settings → Pages → Deploy from a branch (`main` / root)** để chạy trực tuyến.
