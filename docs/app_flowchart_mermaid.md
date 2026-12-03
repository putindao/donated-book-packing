# App Flowchart - Packing Donated Books

Tài liệu này mô tả luồng xử lý của ứng dụng dựa trên thiết kế thuật toán trong `algorithm_pseudocode.md`. Khi xem trên GitHub hoặc VS Code, các khối sơ đồ bên dưới sẽ tự động được render thành biểu đồ trực quan.

## 1. Luồng xử lý chính (`HandleChange`)

```mermaid
flowchart TD
    Start([Bắt đầu: Nhận Request & State]) --> Validate{ValidateRequest<br/>Yêu cầu hợp lệ?}
    
    Validate -- Sai --> Err([Trả về ERROR:<br/>Yêu cầu không hợp lệ])
    Validate -- Đúng --> FindBox[FindAffectedBoxes:<br/>Tìm hộp chứa sách cũ / sách cùng bộ set_id]
    
    FindBox --> EnumOpt[EnumerateOptions:<br/>Liệt kê các phương án xử lý khả dĩ]
    
    EnumOpt --> Filter[Lọc phương án khả thi Feasible:<br/>time_cost <= time_left VÀ<br/>space_cost <= van_space_left]
    
    Filter --> CheckFeasible{Danh sách Feasible<br/>có rỗng không?}
    
    CheckFeasible -- Có / Rỗng --> Escalate[Escalate:<br/>Tính thời gian thiếu & tạo gợi ý<br/>chờ thêm / gửi chuyến sau / chuyển xe]
    Escalate --> EndEsc([Trả về quyết định ESCALATE<br/>để Coordinator tự xử lý])
    
    CheckFeasible -- Không --> CheckCrit{time_left <=<br/>CRITICAL_TIME?}
    
    CheckCrit -- Đúng / Gấp --> WeightUrgent[Gán trọng số ưu tiên thời gian:<br/>W_TIME = 0.7, W_SPACE = 0.3]
    CheckCrit -- Sai / Bình thường --> WeightNorm[Gán trọng số cân bằng:<br/>W_TIME = 0.5, W_SPACE = 0.5]
    
    WeightUrgent --> Score[ChooseBest:<br/>Chuẩn hóa & tính Score cho từng phương án<br/>Chọn Score nhỏ nhất]
    WeightNorm --> Score
    
    Score --> Apply[ApplyPlan:<br/>Cập nhật boxes, stock, manifest<br/>Trừ time_left & van_space_left]
    
    Apply --> Verify[VerifyCompleteness:<br/>Kiểm tra thiếu/thừa sách, trọng lượng,<br/>trạng thái SEALED & nhãn 'k/n']
    
    Verify --> EndSuccess([Trả về kết quả:<br/>Decision, Boxes cần chỉnh,<br/>Final Packages & Report])
```

## 2. Luồng chi tiết sinh phương án (`EnumerateOptions`)

```mermaid
flowchart TD
    SubStart([Vào EnumerateOptions]) --> ReqType{Loại Request<br/>là gì?}
    
    %% Nhánh REMOVE
    ReqType -- REMOVE --> RemAct[Tạo phương án REMOVE_IN_PLACE:<br/>Mở hộp -> Bỏ sách -> Cân, dán nhãn, niêm phong lại]
    RemAct --> SubEnd([Trả về danh sách Options])
    
    %% Nhánh REPLACE
    ReqType -- REPLACE --> RepAct[Gộp logic REMOVE sách cũ + ADD sách mới:<br/>Dùng chung 1 lần mở hộp nếu cùng hộp]
    RepAct --> SubEnd
    
    %% Nhánh ADD
    ReqType -- ADD --> Opt1{O1: Hộp sẵn có của trường<br/>thỏa CanHold?}
    Opt1 -- Có --> AddO1[Thêm option ADD_TO_EXISTING<br/>space_cost = 0]
    Opt1 -- Không --> CheckSet
    AddO1 --> CheckSet
    
    CheckSet{O2: Có vi phạm<br/>KEEP_SET_TOGETHER<br/>không?}
    CheckSet -- Không vi phạm --> StockSmall{Kho có hộp nhỏ nhất s<br/>thỏa CanHold item?}
    CheckSet -- Vi phạm --> Opt3
    StockSmall -- Có --> AddO2[Thêm option NEW_BOX_FOR_ITEM<br/>Dán lại nhãn 'k/n' cho toàn bộ hộp cũ]
    StockSmall -- Không --> Opt3
    AddO2 --> Opt3
    
    Opt3{O3: Kho có hộp lớn hơn t<br/>thỏa CanHold hộp cũ + item?}
    Opt3 -- Có --> AddO3[Thêm option REPACK_TO_LARGER<br/>Chuyển toàn bộ sang hộp t, trả hộp cũ về kho]
    Opt3 -- Không --> SubEnd
    AddO3 --> SubEnd
```