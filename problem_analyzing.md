# CT Problem Analyzer

## Mô tả bài toán
5. Packing Donated Books 
The coordinator prepares a book list for each school. Volunteers select boxes, pack and weigh 
them, then label and seal them. Two books from the same set have already been sealed in a small 
box for School A. Just before the vehicle arrives, the school requests an additional atlas that is 34 
cm long. The small box is only 30 cm long inside. Using another box takes up more space in the 
vehicle, while repacking the books in a larger box takes time. The coordinator wants each school 
to receive all its books and to know which boxes need to be adjusted when a request changes.

## Các bên liên quan
- **[Dữ kiện]** Coordinator (Điều phối viên)
  - Giải thích: Người chuẩn bị danh sách sách và muốn biết hộp nào cần điều chỉnh khi yêu cầu thay đổi.
- **[Dữ kiện]** Volunteers (Tình nguyện viên)
  - Giải thích: Người thực hiện chọn hộp, đóng gói, cân, dán nhãn và niêm phong.
- **[Dữ kiện]** School A (Trường A)
  - Giải thích: Bên nhận sách, đã yêu cầu thêm một cuốn atlas.
- **[Giả định]** Vehicle/Transport (Phương tiện vận chuyển)
  - Giải thích: Được đề cập là sắp đến và có giới hạn không gian, ảnh hưởng đến quyết định đóng gói.

## Dữ liệu đầu vào
- **[Dữ kiện]** Danh sách sách cho mỗi trường
  - Giải thích: Coordinator chuẩn bị danh sách này để đóng gói.
- **[Dữ kiện]** Kích thước bên trong của hộp nhỏ (30 cm)
  - Giải thích: Thông số vật lý của hộp hiện tại chứa sách cho Trường A.
- **[Dữ kiện]** Kích thước của cuốn atlas mới (34 cm)
  - Giải thích: Thông số kích thước của vật phẩm cần thêm vào.
- **[Dữ kiện]** Trạng thái hiện tại: 2 cuốn sách cùng bộ đã được niêm phong trong hộp nhỏ
  - Giải thích: Tình trạng ban đầu của gói hàng cho Trường A.
- **[Dữ kiện]** Yêu cầu bổ sung từ Trường A
  - Giải thích: Sự kiện kích hoạt vấn đề cần giải quyết.
- **[Giả định]** Danh sách các hộp khác có sẵn và kích thước của chúng
  - Giải thích: Để quyết định dùng hộp khác hay đóng gói lại, cần biết thông tin về các hộp khả dụng khác.
- **[Giả định]** Không gian còn lại trong xe
  - Giải thích: Cần biết để đánh giá tác động của việc sử dụng thêm hộp.

## Kết quả đầu ra
- **[Dữ kiện]** Quyết định về cách xử lý gói hàng cho Trường A (dùng hộp mới hay đóng gói lại)
  - Giải thích: Kết quả trực tiếp của việc giải quyết xung đột kích thước.
- **[Dữ kiện]** Danh sách các hộp cần điều chỉnh khi có yêu cầu thay đổi
  - Giải thích: Coordinator muốn biết cụ thể hộp nào cần thay đổi.
- **[Dữ kiện]** Gói hàng hoàn chỉnh chứa tất cả sách cho Trường A
  - Giải thích: Mục tiêu cuối cùng là trường nhận đủ sách.

## Ràng buộc
- **[Dữ kiện]** Hộp nhỏ chỉ dài 30 cm bên trong, không chứa được atlas 34 cm
  - Giải thích: Ràng buộc vật lý ngăn cản việc thêm sách vào hộp hiện tại.
- **[Dữ kiện]** Sử dụng hộp khác làm tốn thêm không gian trong xe
  - Giải thích: Ràng buộc về tài nguyên vận chuyển.
- **[Dữ kiện]** Đóng gói lại sách vào hộp lớn tốn thời gian
  - Giải thích: Ràng buộc về thời gian trước khi xe đến.
- **[Dữ kiện]** Xe sắp đến (thời gian gấp rút)
  - Giải thích: Ràng buộc thời gian thực tế.
- **[Dữ kiện]** Mỗi trường phải nhận đủ tất cả sách của mình
  - Giải thích: Yêu cầu bắt buộc về tính toàn vẹn của gói hàng.

## Mục tiêu
- **[Dữ kiện]** Đảm bảo Trường A nhận được tất cả sách, bao gồm cả atlas mới
  - Giải thích: Mục tiêu chính của coordinator.
- **[Dữ kiện]** Xác định được hộp nào cần điều chỉnh khi yêu cầu thay đổi
  - Giải thích: Mục tiêu về khả năng theo dõi và phản ứng với thay đổi.
- **[Giả định]** Tối ưu hóa việc sử dụng không gian xe và thời gian đóng gói
  - Giải thích: Suy luận từ việc đề cập đến các nhược điểm của hai phương án (tốn không gian vs tốn thời gian).

## Câu hỏi cần làm rõ
- Có bao nhiêu hộp khác có sẵn và kích thước cụ thể của chúng là bao nhiêu?
- Thời gian cụ thể còn lại trước khi xe đến là bao lâu?
- Không gian còn lại trong xe là bao nhiêu và có giới hạn cụ thể nào không?
- Có quy tắc nào về việc không được tách các cuốn sách cùng một bộ ra khỏi nhau không?
- Chi phí hoặc mức độ ưu tiên giữa việc tiết kiệm không gian xe và tiết kiệm thời gian đóng gói là như thế nào?
