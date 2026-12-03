1. User story
    - Tôi là Coordinator, tôi muốn chuẩn bị danh sách sách cho từng trường để theo dõi các yêu cầu đóng gói.
    - Tôi là Volunteer, tôi muốn chọn thùng, đóng gói, cân, dán nhãn và niêm phong sách để hoàn thành chuẩn bị hàng hóa.
    - Tôi là Coordinator, tôi cần biết thùng nào cần được điều chỉnh khi một yêu cầu thay đổi để tối ưu hóa không gian xe và thời gian.

2. Use cases  
    -  Main actor
        + Coordinator
            + Role: Manages school book lists and monitors packing adjustments.
            + Actions / methods:
                + Prepare book list for each school
                + Identify which boxes need adjustment when requests change
        + Volunteer
            + Role: Selects, packs, weighs, labels, and seals boxes for schools.
            + Actions / methods:
                + Select boxes
                + Pack and weigh books
                + Label and seal boxes
    - Side actor:
        + School:
            + Role: Receives books and requests changes to book lists.
            + Actions / methods: 
                + Request additional books
        + Vehicle:
            + Role: Transports packed boxes to schools.
            + Actions / methods:
                + Arrive for transport

3. Use cases diagram

![diagram](use_case.png)