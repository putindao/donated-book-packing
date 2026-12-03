# CT Problem Analyzer

## Mô tả bài toán
4. Managing Print Jobs 
Print shop staff receive files through messages or at the counter and send each job to an available 
printer. Today, printer M1 jams after printing 40 of the 60 pages in a black-and-white job. A 
two-page job is waiting, and a five-page colour job is due before 09:13. Printer M2 is available 
and can handle both types of printing. Staff want to arrange the remaining jobs in a way 
customers consider fair and give updated completion estimates when the schedule changes.

## Các bên liên quan
- **[Dữ kiện]** Nhân viên tiệm in (Print shop staff)
  - Giải thích: Đề bài nêu rõ nhân viên là người nhận file và điều phối máy in.
- **[Dữ kiện]** Khách hàng (Customers)
  - Giải thích: Đề bài nêu rõ nhân viên muốn sắp xếp công việc sao cho khách hàng thấy công bằng và cần cập nhật ước tính hoàn thành cho họ.
- **[Dữ kiện]** Máy in M1
  - Giải thích: Là tài nguyên bị lỗi (jams) trong quá trình in.
- **[Dữ kiện]** Máy in M2
  - Giải thích: Là tài nguyên đang sẵn sàng và có khả năng xử lý cả in đen trắng lẫn màu.

## Dữ liệu đầu vào
- **[Dữ kiện]** Trạng thái máy in M1: bị kẹt sau khi in 40/60 trang của một công việc đen trắng.
  - Giải thích: Thông tin trạng thái hiện tại của tài nguyên M1.
- **[Dữ kiện]** Công việc chờ: một công việc 2 trang (loại chưa xác định rõ đen trắng hay màu trong ngữ cảnh chờ, nhưng M2 xử lý được cả hai).
  - Giải thích: Dữ liệu đầu vào về công việc đang chờ xử lý.
- **[Dữ kiện]** Công việc có hạn chót: một công việc màu 5 trang, hạn chót trước 09:13.
  - Giải thích: Dữ liệu đầu vào về công việc có ràng buộc thời gian cụ thể.
- **[Dữ kiện]** Trạng thái máy in M2: sẵn sàng, hỗ trợ cả in đen trắng và màu.
  - Giải thích: Thông tin năng lực của tài nguyên M2.
- **[Giả định]** Thời gian hiện tại.
  - Giải thích: Để tính toán khả năng hoàn thành trước 09:13, cần biết thời điểm hiện tại, nhưng đề bài không cung cấp.
- **[Giả định]** Tốc độ in của M1 và M2 (trang/phút hoặc giây/trang).
  - Giải thích: Cần để ước tính thời gian hoàn thành cho các công việc còn lại và công việc mới.
- **[Giả định]** Thời gian cần thiết để sửa lỗi kẹt giấy trên M1.
  - Giải thích: Cần để quyết định xem có nên tiếp tục dùng M1 cho phần còn lại của công việc 60 trang hay chuyển sang M2.

## Kết quả đầu ra
- **[Dữ kiện]** Lịch trình sắp xếp các công việc in còn lại và mới trên các máy in.
  - Giải thích: Nhân viên muốn sắp xếp lại các công việc (arrange the remaining jobs).
- **[Dữ kiện]** Ước tính thời gian hoàn thành cập nhật cho các công việc.
  - Giải thích: Nhân viên cần cung cấp updated completion estimates khi lịch trình thay đổi.

## Ràng buộc
- **[Dữ kiện]** Công việc màu 5 trang phải hoàn thành trước 09:13.
  - Giải thích: Ràng buộc thời gian cứng (hard deadline) được nêu rõ.
- **[Dữ kiện]** Máy in M1 đang bị kẹt, không thể in tiếp ngay lập tức.
  - Giải thích: Giới hạn về trạng thái tài nguyên.
- **[Dữ kiện]** Máy in M2 có thể xử lý cả in đen trắng và màu.
  - Giải thích: Giới hạn về năng lực của tài nguyên M2.
- **[Dữ kiện]** Lịch trình phải được khách hàng coi là công bằng.
  - Giải thích: Ràng buộc về tiêu chí đánh giá sự hài lòng của khách hàng.

## Mục tiêu
- **[Dữ kiện]** Sắp xếp các công việc in còn lại một cách công bằng theo quan điểm của khách hàng.
  - Giải thích: Mục tiêu chính được nêu: 'arrange the remaining jobs in a way customers consider fair'.
- **[Dữ kiện]** Cung cấp ước tính thời gian hoàn thành chính xác và cập nhật.
  - Giải thích: Mục tiêu phụ: 'give updated completion estimates'.
- **[Dữ kiện]** Đảm bảo công việc màu 5 trang được hoàn thành trước hạn chót 09:13.
  - Giải thích: Mục tiêu ràng buộc bởi deadline cụ thể.

## Câu hỏi cần làm rõ
- Thời gian hiện tại là bao nhiêu để xác định xem có đủ thời gian hoàn thành công việc màu 5 trang trước 09:13 không?
- Tốc độ in của máy M1 và M2 là bao nhiêu (ví dụ: bao nhiêu trang mỗi phút)?
- Thời gian trung bình để khắc phục lỗi kẹt giấy trên máy M1 là bao lâu?
- Công việc 2 trang đang chờ là in đen trắng hay in màu?
- Tiêu chí cụ thể nào được dùng để đánh giá sự 'công bằng' (ví dụ: FIFO, ưu tiên deadline, ưu tiên độ phức tạp)?
- Phần còn lại của công việc 60 trang (20 trang) có thể tiếp tục in trên M1 sau khi sửa lỗi, hay bắt buộc phải chuyển sang M2?
