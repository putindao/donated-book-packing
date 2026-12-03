# Algorithm Design

## Inputs

[Dữ kiện] Danh sách sách cho mỗi trường
Giải thích: Coordinator chuẩn bị danh sách này để đóng gói.
[Dữ kiện] Kích thước bên trong của hộp nhỏ (30 cm)
Giải thích: Thông số vật lý của hộp hiện tại chứa sách cho Trường A.
[Dữ kiện] Kích thước của cuốn atlas mới (34 cm)
Giải thích: Thông số kích thước của vật phẩm cần thêm vào.
[Dữ kiện] Trạng thái hiện tại: 2 cuốn sách cùng bộ đã được niêm phong trong hộp nhỏ
Giải thích: Tình trạng ban đầu của gói hàng cho Trường A.
[Dữ kiện] Yêu cầu bổ sung từ Trường A
Giải thích: Sự kiện kích hoạt vấn đề cần giải quyết.
[Giả định] Danh sách các hộp khác có sẵn và kích thước của chúng
Giải thích: Để quyết định dùng hộp khác hay đóng gói lại, cần biết thông tin về các hộp khả dụng khác.
[Giả định] Không gian còn lại trong xe
Giải thích: Cần biết để đánh giá tác động của việc sử dụng thêm hộp.

## Outputs

[Dữ kiện] Quyết định về cách xử lý gói hàng cho Trường A (dùng hộp mới hay đóng gói lại)
Giải thích: Kết quả trực tiếp của việc giải quyết xung đột kích thước.
[Dữ kiện] Danh sách các hộp cần điều chỉnh khi có yêu cầu thay đổi
Giải thích: Coordinator muốn biết cụ thể hộp nào cần thay đổi.
[Dữ kiện] Gói hàng hoàn chỉnh chứa tất cả sách cho Trường A
Giải thích: Mục tiêu cuối cùng là trường nhận đủ sách.

## Constraints

[Dữ kiện] Hộp nhỏ chỉ dài 30 cm bên trong, không chứa được atlas 34 cm
Giải thích: Ràng buộc vật lý ngăn cản việc thêm sách vào hộp hiện tại.
[Dữ kiện] Sử dụng hộp khác làm tốn thêm không gian trong xe
Giải thích: Ràng buộc về tài nguyên vận chuyển.
[Dữ kiện] Đóng gói lại sách vào hộp lớn tốn thời gian
Giải thích: Ràng buộc về thời gian trước khi xe đến.
[Dữ kiện] Xe sắp đến (thời gian gấp rút)
Giải thích: Ràng buộc thời gian thực tế.
[Dữ kiện] Mỗi trường phải nhận đủ tất cả sách của mình
Giải thích: Yêu cầu bắt buộc về tính toàn vẹn của gói hàng.

## Goal

[Dữ kiện] Đảm bảo Trường A nhận được tất cả sách, bao gồm cả atlas mới
Giải thích: Mục tiêu chính của coordinator.
[Dữ kiện] Xác định được hộp nào cần điều chỉnh khi yêu cầu thay đổi
Giải thích: Mục tiêu về khả năng theo dõi và phản ứng với thay đổi.
[Giả định] Tối ưu hóa việc sử dụng không gian xe và thời gian đóng gói
Giải thích: Suy luận từ việc đề cập đến các nhược điểm của hai phương án (tốn không gian vs tốn thời gian).

## Pseudo Code

```text
INPUT
- `book_list_A`: Danh sách sách cần gửi cho Trường A, bao gồm atlas mới.
- `current_box`: Thông tin hộp hiện tại (kích thước bên trong 30cm, trạng thái đã niêm phong, chứa 2 cuốn sách).
- `atlas_size`: Kích thước của cuốn atlas mới (34cm).
- `available_boxes`: Danh sách các hộp trống khác có sẵn cùng thông số kích thước.
- `van_space`: Không gian còn lại trong xe.
- `time_limit`: Mức độ gấp rút của thời gian (xe sắp đến).
- `change_request`: Yêu cầu bổ sung hoặc thay đổi sách từ Trường A.

OUTPUT
- `decision`: Quyết định phương án xử lý (Sử dụng hộp mới hoặc Đóng gói lại vào hộp lớn).
- `boxes_to_adjust`: Danh sách các hộp cụ thể cần thực hiện điều chỉnh (mở, đóng, hoặc thay thế).
- `final_package_A`: Trạng thái gói hàng hoàn chỉnh đảm bảo chứa đủ tất cả sách cho Trường A.

PSEUDOCODE
1. SET current_max_dim = max_dimension(current_box)
2. SET atlas_dim = max_dimension(atlas_size)
3. IF atlas_dim > current_max_dim THEN
    4.   COMMENT: Hiện không thể thêm atlas vào hộp nhỏ hiện tại vì vượt kích thước.
    5.   SET option_repack_cost = estimated_time_to_unpack_and_repack(book_list_A, available_boxes)
    6.   SET option_new_box_cost = estimated_space_consumption(available_boxes)
    7.   IF van_space < option_new_box_cost THEN
        8.     COMMENT: Không đủ không gian xe để dùng thêm hộp, buộc phải đóng gói lại.
        9.     SET decision = "REPACK"
    10.    ELSE
        11.      IF time_limit IS CRITICAL AND option_repack_cost > option_new_box_cost THEN
        12.        COMMENT: Thời gian gấp rút, chọn phương án tốn ít thời gian hơn (dù tốn không gian) nếu chấp nhận được.
        13.        SET decision = "USE_NEW_BOX"
        14.      ELSE
        15.        SET decision = "REPACK"
        16.      END IF
    17.  END IF
ELSE
    18.   SET decision = "KEEP_CURRENT"
19. END IF
20. SET boxes_to_adjust = []
21. IF decision = "USE_NEW_BOX" THEN
    22.   FOR box IN available_boxes
    23.     IF box.fits(book_list_A) AND box.id NOT IN boxes_to_adjust THEN
    24.       APPEND box.id TO boxes_to_adjust
    25.     END IF
    26.   END FOR
    27.   SET final_package_A = merge(current_box, new_boxes_from_list)
28. ELSE IF decision = "REPACK" THEN
    29.   APPEND current_box.id TO boxes_to_adjust
    30.   SELECT target_box FROM available_boxes WHERE target_box.fits(ALL book_list_A)
    31.   APPEND target_box.id TO boxes_to_adjust
    32.   SET final_package_A = target_box
33. ELSE
    34.   SET final_package_A = current_box
35. END IF
36. RETURN decision, boxes_to_adjust, final_package_A
```

## Clarifications

- Làm thế nào để lượng hóa cụ thể "thời gian đóng gói" và "không gian xe" để so sánh trực tiếp giữa hai phương án (ví dụ: quy đổi thời gian thành đơn vị tương đương không gian, hoặc ngược lại)?
- Trong trường hợp `decision` là "USE_NEW_BOX", atlas mới và các sách khác được phân bổ thế nào vào các hộp mới? Có ưu tiên giữ nguyên các cuốn sách đã niêm phong trong hộp nhỏ hay tháo ra đóng gói lại toàn bộ?
