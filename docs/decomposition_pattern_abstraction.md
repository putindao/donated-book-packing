# Phân tích thuật toán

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

## Composition

Quá trình xử lý được phân rã thành ba bước tuần tự có phụ thuộc lẫn nhau.

Bước 1 là Xác định xung đột: So sánh kích thước atlas (34 cm) với kích thước hộp hiện tại (30 cm) và trạng thái niêm phong để xác nhận rằng không thể đơn giản thêm vật phẩm vào hộp gốc.

Bước 2 là Lựa chọn chiến lược: Đánh giá hai phương án khả thi dựa trên các ràng buộc (thời gian, không gian xe, danh sách hộp dự phòng). 
- Phương án A là sử dụng hộp lớn hơn/dự phòng (liên quan đến việc kiểm tra danh sách hộp khác và không gian xe); 
- Phương án B là mở niêm phong và đóng gói lại toàn bộ bộ sách vào một hộp lớn (liên quan đến chi phí thời gian).

Bước 3 là Thực thi và Cập nhật trạng thái: Lựa chọn hộp phù hợp, thực hiện thao tác vật lý (đổi hộp hoặc xếp lại), và cập nhật danh sách các hộp cần điều chỉnh trong hệ thống theo dõi. 

Ba bước này phải được thực hiện theo đúng thứ tự để đảm bảo đầu ra là gói hàng hoàn chỉnh và dữ liệu quản lý chính xác.

## Pattern Recognition

Bài toán thuộc dạng tối ưu hóa đa tiêu chí trong điều kiện tài nguyên giới hạn (Constraint Satisfaction Problem). Dấu hiệu nhận biết rõ ràng là sự tồn tại của một ràng buộc cứng (hard constraint) về mặt vật lý (hộp 30cm không chứa được sách 34cm) buộc phải thay đổi trạng thái hiện tại, kết hợp với các ràng buộc mềm (soft constraints) về chi phí (thời gian, không gian xe). Mẫu xử lý gợi ý là so sánh chi phí (cost) của các phương án thay thế: chi phí thời gian của việc 'đóng gói lại' so với chi phí không gian của việc 'dùng hộp mới'. Đây không phải là bài toán tìm kiếm đường đi ngắn nhất hay phân hoạch đồ thị đơn thuần, mà là bài toán ra quyết định nhị phân (binary decision) dựa trên ngưỡng chấp nhận được của các tài nguyên khan hiếm. Cấu trúc lặp lại nằm ở quy trình: Phát hiện mâu thuẫn thông số -> Liệt kê phương án -> Gán trọng số chi phí -> Chọn phương án tối ưu nhất dựa trên ưu tiên hiện tại (ưu tiên thời gian do xe sắp đến).

## Abstraction

Dữ liệu cốt lõi cần giữ: 
(1) Kích thước vật lý của vật phẩm cần thêm (34 cm) và hộp hiện tại (30 cm) để xác nhận xung đột; 
(2) Trạng thái hiện tại của gói hàng (đã niêm phong, chứa 2 cuốn sách bộ) để đánh giá chi phí mở lại; 
(3) Danh sách hộp khả dụng khác với kích thước tương ứng; 
(4) Mối quan hệ giữa số lượng hộp thêm vào và không gian xe còn lại; 
(5) Thời gian thực hiện thao tác đóng gói lại so với thời gian xe đến. Chi tiết có thể bỏ qua hoặc trừu tượng hóa: Màu sắc, hình dáng cụ thể của sách, tên riêng của từng cuốn sách (trừ khi ảnh hưởng đến việc xếp chồng), vị trí chính xác của các cuốn sách trong hộp cũ (chỉ cần biết chúng có thể xếp lại được). 

Giả định quan trọng cần làm rõ: 
- Thời gian đóng gói lại là một giá trị cố định hay phụ thuộc vào số lượng sách? 
- Không gian xe được đo lường bằng đơn vị nào (số hộp hay thể tích) và mối quan hệ tuyến tính giữa kích thước hộp với không gian xe có được duy trì? 
- Nếu không có thông tin cụ thể về danh sách hộp dự phòng và mức độ khẩn cấp chính xác của thời gian, quyết định cuối cùng giữa hai phương án vẫn ở dạng bất định.
