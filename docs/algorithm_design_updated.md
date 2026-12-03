# Algorithm Design

```text
=== CẤU TRÚC DỮ LIỆU ===
// Quy ước kích thước (Flat Stacking):
// - Item : (length, width) là kích thước mặt bìa sách, height là độ dày cuốn sách
// - Box  : inner(L, W) là kích thước mặt đáy hộp, inner.H là chiều cao lòng hộp
Item    : id, set_id, length, width, height, weight, school_id
Box     : id, school_id, inner(L, W, H), max_weight, items[], weight,
          status ∈ {OPEN, SEALED}, label, footprint
              // footprint: mức chiếm chỗ trên xe (slot hoặc thể tích)
State   : boxes[], stock[], manifest{item_id → box_id},
          book_list{school_id → items[]}, van_space_left, time_left
Request : type ∈ {ADD, REMOVE, REPLACE}, school_id, item, old_item_id (cho REMOVE/REPLACE)
Params  : T_UNSEAL, T_PACK, T_WEIGH, T_LABEL, T_SEAL   // phút
          CRITICAL_TIME                                  // ngưỡng "gấp"
          KEEP_SET_TOGETHER ∈ {true, false}

=== THỦ TỤC CHÍNH ===
PROCEDURE HandleChange(request, state)
 1  IF NOT ValidateRequest(request, state) THEN
 2      RETURN ERROR("Yêu cầu không hợp lệ")
 3  END IF
 4  affected ← FindAffectedBoxes(request, state)
 5  options  ← EnumerateOptions(request, state, affected)
 6  feasible ← []
 7  FOR EACH opt IN options DO
 8      IF opt.time_cost  <= state.time_left
        AND opt.space_cost <= state.van_space_left THEN
 9          APPEND opt TO feasible
10      END IF
11  END FOR
12  IF feasible IS EMPTY THEN
13      RETURN Escalate(request, options, state)
14  END IF
15  best ← ChooseBest(feasible, state)
16  plan ← best.actions                      // danh sách (box_id, action)
17  ApplyPlan(plan, state)
18  report ← VerifyCompleteness(request.school_id, state)
19  RETURN { decision      : best.name,
           boxes_to_adjust: plan,
           final_packages : boxes of request.school_id,
           report         : report }
END PROCEDURE

=== XÁC ĐỊNH HỘP BỊ TÁC ĐỘNG ===
FUNCTION FindAffectedBoxes(request, state)
 1  affected ← {}
 2  IF request.type IN {REMOVE, REPLACE} THEN
 3      ADD state.manifest[request.old_item_id] TO affected
 4  END IF
 5  IF request.type IN {ADD, REPLACE} AND request.item.set_id EXISTS THEN
 6      FOR EACH box b OF request.school_id DO
 7          IF b contains item with same set_id THEN ADD b TO affected
 8      END FOR
 9  END IF
10  RETURN affected
END FUNCTION

=== KIỂM TRA CHỨA ĐƯỢC (XẾP CHỒNG PHẲNG) ===
// Sách đặt nằm ngang sát đáy hộp (L x W) và xếp chồng theo chiều cao (H)
FUNCTION CanHold(box, new_items[])
 1  all_items ← box.items + new_items
 2  IF SUM(weight of all_items) > box.max_weight THEN
 3      RETURN false                          // quá tải trọng hộp
 4  END IF
 5  FOR EACH it IN new_items DO
 6      IF sort(it.length, it.width) KHÔNG <= sort(box.inner.L, box.inner.W) từng phần tử THEN
 7          RETURN false                      // mặt bìa sách vượt quá đáy hộp (kể cả khi xoay 90°)
 8      END IF
 9  END FOR
10  IF SUM(height of all_items) > box.inner.H THEN
11      RETURN false                          // tổng độ dày chồng sách vượt quá chiều cao hộp
12  END IF
13  RETURN true
END FUNCTION

=== LIỆT KÊ PHƯƠNG ÁN ===
FUNCTION EnumerateOptions(request, state, affected)
 1  options ← []
 2  school_boxes ← boxes of request.school_id
 3  n ← |school_boxes|

    // --- REMOVE: chỉ cần mở hộp chứa sách đó, bỏ ra, cân lại, dán lại, niêm phong lại
 4  IF request.type = REMOVE THEN
 5      b ← state.manifest[request.old_item_id]
 6      time ← (b.status=SEALED ? T_UNSEAL : 0) + T_WEIGH + T_LABEL + T_SEAL
 7      APPEND Option("REMOVE_IN_PLACE", time, 0,
                 [(b.id, OPEN), (b.id, REWEIGH), (b.id, RELABEL), (b.id, RESEAL)]) TO options
 8      RETURN options
 9  END IF

    // --- REPLACE: tách thành REMOVE + ADD (trừ item cũ khỏi danh sách trước khi check CanHold;
    //              nếu cùng hộp thì gộp thành 1 lần mở hộp)
10  IF request.type = REPLACE THEN
11      tạm loại bỏ request.old_item_id khỏi hộp chứa nó (giải phóng height & weight),
        sau đó chạy logic ADD(request.item), cộng dồn chi phí và dùng chung 1 lần T_UNSEAL nếu cùng hộp
12  END IF

    // --- ADD: ba nhóm phương án
    //  O1: thêm vào hộp sẵn có của trường (cùng bộ sách thì ưu tiên hộp đó)
13  FOR EACH b IN school_boxes DO
14      IF CanHold(b, [request.item]) THEN
15          time ← (b.status=SEALED ? T_UNSEAL : 0) + T_PACK + T_WEIGH + T_LABEL + T_SEAL
16          APPEND Option("ADD_TO_EXISTING", time, 0,
                     [(b.id, OPEN), (b.id, REPACK), (b.id, REWEIGH),
                      (b.id, RELABEL), (b.id, RESEAL)]) TO options
17      END IF
18  END FOR

    //  O2: hộp mới chỉ chứa vật phẩm mới (không mở hộp đã niêm phong)
19  IF NOT (KEEP_SET_TOGETHER AND request.item.set_id có sách cùng bộ ở hộp khác) THEN
20      s ← hộp NHỎ NHẤT trong state.stock thỏa CanHold(s, [request.item])
21      IF s EXISTS THEN
22          time  ← T_PACK + T_WEIGH + T_LABEL + T_SEAL + n * T_LABEL   // dán lại "k/n" cho hộp cũ
23          space ← s.footprint
24          actions ← [(s.id, CREATE), (s.id, REWEIGH), (s.id, RESEAL)]
25          FOR EACH b IN school_boxes DO APPEND (b.id, RELABEL) TO actions
26          APPEND Option("NEW_BOX_FOR_ITEM", time, space, actions) TO options
27      END IF
28  END IF

    //  O3: đóng gói lại cả hộp bị tác động vào hộp lớn hơn (giữ nguyên sách cùng bộ)
29  FOR EACH b IN school_boxes DO
30      t ← hộp NHỎ NHẤT trong state.stock thỏa CanHold(t, b.items + [request.item])
31      IF t EXISTS THEN
32          time  ← (b.status=SEALED ? T_UNSEAL : 0)
                  + T_PACK * (|b.items| + 1) + T_WEIGH + T_LABEL + T_SEAL
33          space ← t.footprint - b.footprint            // hộp cũ được trả về kho/rời xe
34          APPEND Option("REPACK_TO_LARGER", time, space,
                     [(b.id, OPEN), (b.id, RETIRE), (t.id, CREATE),
                      (t.id, REPACK), (t.id, REWEIGH), (t.id, RELABEL), (t.id, RESEAL)]) TO options
35      END IF
36  END FOR
37  RETURN options
END FUNCTION

=== CHỌN PHƯƠNG ÁN TỐT NHẤT ===
FUNCTION ChooseBest(feasible, state)
 1  IF state.time_left <= CRITICAL_TIME THEN
 2      (W_TIME, W_SPACE) ← (0.7, 0.3)
 3  ELSE
 4      (W_TIME, W_SPACE) ← (0.5, 0.5)
 5  END IF
 6  FOR EACH opt IN feasible DO
        // chuẩn hóa theo tài nguyên còn lại để hai đại lượng cùng thang 0..1
 7      t_ratio ← opt.time_cost / MAX(state.time_left, ε)
 8      s_ratio ← MAX(opt.space_cost, 0) / MAX(state.van_space_left, ε)
 9      opt.score ← W_TIME * t_ratio + W_SPACE * s_ratio
10  END FOR
11  RETURN phương án có score nhỏ nhất;
        nếu hòa → chọn phương án mở ít hộp đã niêm phong hơn,
        nếu vẫn hòa → chọn phương án chạm ít hộp hơn
END FUNCTION

=== KHI KHÔNG CÓ PHƯƠNG ÁN KHẢ THI ===
FUNCTION Escalate(request, options, state)
 1  min_time ← thời gian nhỏ nhất trong options        // nếu có phương án
 2  suggestions ← []
 3  IF min_time EXISTS AND min_time > state.time_left THEN
 4      APPEND "Xin chờ thêm " + (min_time - state.time_left) + " phút" TO suggestions
 5  END IF
 6  APPEND "Gửi riêng atlas ở chuyến sau" TO suggestions
 7  APPEND "Nhờ trường/xe khác nhận phần bổ sung" TO suggestions
 8  RETURN { decision: "ESCALATE", boxes_to_adjust: [], reasons: options, suggestions }
END FUNCTION          // coordinator quyết định, KHÔNG tự động bỏ sách

=== ÁP DỤNG VÀ KIỂM TRA ===
PROCEDURE ApplyPlan(plan, state)
 1  FOR EACH (box_id, action) IN plan DO
 2      cập nhật state.boxes, state.stock, state.manifest, label, weight, status
 3  END FOR
 4  state.time_left     ← state.time_left - best.time_cost
 5  state.van_space_left ← state.van_space_left - best.space_cost
END PROCEDURE

FUNCTION VerifyCompleteness(school_id, state)
 1  required ← state.book_list[school_id]
 2  packed   ← hợp các items của mọi hộp của school_id
 3  missing  ← required - packed
 4  extra    ← packed - required
 5  all_ok   ← mọi hộp: status = SEALED AND weight <= max_weight AND label đủ dạng "k/n"
 6  RETURN { complete: (missing rỗng AND extra rỗng AND all_ok), missing, extra }
END FUNCTION
```