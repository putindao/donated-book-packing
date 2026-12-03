/**
 * Packing Donated Books — Core Algorithm (Flat Stacking Model)
 * Bám sát đặc tả thuật toán trong algorithm_pseudocode.md
 */

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getBoxItemsWeight(box) {
  return box.items.reduce((sum, it) => sum + it.weight, 0);
}

function getBoxItemsHeight(box) {
  return box.items.reduce((sum, it) => sum + it.height, 0);
}

/**
 * Kiểm tra hộp có chứa được danh sách newItems hay không theo quy tắc XẾP CHỒNG PHẲNG:
 * 1. Tổng trọng lượng <= max_weight
 * 2. Mặt bìa từng sách (xoay ngang 90 độ) <= mặt đáy hộp (L x W)
 * 3. Tổng độ dày các cuốn chồng lên (sum of height) <= chiều cao lòng hộp (H)
 */
function canHold(box, newItems) {
  const allItems = [...box.items, ...newItems];

  const totalWeight = allItems.reduce((s, it) => s + it.weight, 0);
  if (totalWeight > box.max_weight + 1e-9) {
    return {
      ok: false,
      reason: `Quá tải trọng (${totalWeight.toFixed(1)}kg > ${box.max_weight}kg)`
    };
  }

  const [bMin, bMax] = [box.inner.L, box.inner.W].sort((a, b) => a - b);
  for (const it of newItems) {
    const [iMin, iMax] = [it.length, it.width].sort((a, b) => a - b);
    if (iMin > bMin + 1e-9 || iMax > bMax + 1e-9) {
      return {
        ok: false,
        reason: `Mặt bìa ${it.length}×${it.width}cm vượt đáy hộp ${box.inner.L}×${box.inner.W}cm`
      };
    }
  }

  const totalHeight = allItems.reduce((s, it) => s + it.height, 0);
  if (totalHeight > box.inner.H + 1e-9) {
    return {
      ok: false,
      reason: `Tổng độ dày ${totalHeight.toFixed(1)}cm > chiều cao hộp ${box.inner.H}cm`
    };
  }

  return {
    ok: true,
    reason: `Hợp lệ (Dày ${totalHeight.toFixed(1)}/${box.inner.H}cm, Nặng ${totalWeight.toFixed(1)}/${box.max_weight}kg)`
  };
}

/**
 * Bước 1a: Kiểm tra tính hợp lệ của Request
 */
function validateRequest(request, state) {
  if (!request || !request.school_id) {
    return { valid: false, message: "Thiếu thông tin school_id." };
  }
  if (request.type === "REMOVE" || request.type === "REPLACE") {
    if (!request.old_item_id || !state.manifest[request.old_item_id]) {
      return { valid: false, message: `Không tìm thấy sách cũ '${request.old_item_id}' trong manifest.` };
    }
  }
  if (request.type === "ADD" || request.type === "REPLACE") {
    const it = request.item;
    if (!it || !it.id || it.length <= 0 || it.width <= 0 || it.height <= 0 || it.weight <= 0) {
      return { valid: false, message: "Thông số kích thước hoặc trọng lượng sách mới không hợp lệ." };
    }
  }
  return { valid: true };
}

/**
 * Bước 1b: Xác định các hộp bị tác động
 */
function findAffectedBoxes(request, state) {
  const affectedIds = new Set();

  if (request.type === "REMOVE" || request.type === "REPLACE") {
    const boxId = state.manifest[request.old_item_id];
    if (boxId) affectedIds.add(boxId);
  }

  if ((request.type === "ADD" || request.type === "REPLACE") && request.item && request.item.set_id) {
    for (const b of state.boxes) {
      if (b.school_id === request.school_id) {
        const hasSameSet = b.items.some(
          (it) => it.set_id === request.item.set_id && it.id !== request.old_item_id
        );
        if (hasSameSet) affectedIds.add(b.id);
      }
    }
  }

  return Array.from(affectedIds);
}

/**
 * Bước 2: Liệt kê các phương án xử lý khả dĩ về mặt vật lý
 */
function enumerateOptions(request, state, affectedIds, params) {
  const options = [];
  const schoolBoxes = state.boxes.filter((b) => b.school_id === request.school_id);
  const n = schoolBoxes.length;

  // --- Trường hợp REMOVE ---
  if (request.type === "REMOVE") {
    const boxId = state.manifest[request.old_item_id];
    const b = schoolBoxes.find((x) => x.id === boxId);
    const unsealTime = b.status === "SEALED" ? params.T_UNSEAL : 0;
    const willEmpty = b.items.length === 1;

    if (willEmpty) {
      const time = unsealTime + Math.max(0, n - 1) * params.T_LABEL;
      options.push({
        name: "REMOVE_AND_RETIRE_BOX",
        title: `Mở hộp ${b.id}, lấy sách ra và thu hồi hộp rỗng`,
        time_cost: time,
        space_cost: -b.footprint,
        opened_sealed: b.status === "SEALED" ? 1 : 0,
        touched_boxes: n,
        actions: [
          { box_id: b.id, action: "OPEN", detail: "Tháo niêm phong & rút sách cuối cùng" },
          { box_id: b.id, action: "RETIRE", detail: "Trả hộp rỗng về kho, giải phóng chỗ trên xe" },
          ...schoolBoxes
            .filter((x) => x.id !== b.id)
            .map((x) => ({ box_id: x.id, action: "RELABEL", detail: "Cập nhật lại tổng số hộp k/n" }))
        ]
      });
    } else {
      const time = unsealTime + params.T_WEIGH + params.T_LABEL + params.T_SEAL;
      options.push({
        name: "REMOVE_IN_PLACE",
        title: `Mở hộp ${b.id}, bỏ sách ra và đóng niêm phong lại`,
        time_cost: time,
        space_cost: 0,
        opened_sealed: b.status === "SEALED" ? 1 : 0,
        touched_boxes: 1,
        actions: [
          { box_id: b.id, action: "OPEN", detail: `Mở hộp ${b.id} và lấy ${request.old_item_id} ra` },
          { box_id: b.id, action: "REWEIGH", detail: "Cân lại trọng lượng hộp" },
          { box_id: b.id, action: "RELABEL", detail: "Cập nhật danh sách sách trên nhãn" },
          { box_id: b.id, action: "RESEAL", detail: "Dán niêm phong lại hộp" }
        ]
      });
    }
    return options;
  }

  // --- Trường hợp REPLACE ---
  if (request.type === "REPLACE") {
    const oldBoxId = state.manifest[request.old_item_id];
    const oldBox = schoolBoxes.find((x) => x.id === oldBoxId);
    const oldItem = oldBox.items.find((x) => x.id === request.old_item_id);
    const unsealTime = oldBox.status === "SEALED" ? params.T_UNSEAL : 0;

    // R1: Thay thế trực tiếp trong chính hộp cũ (nếu chứa vừa)
    const boxWithoutOld = {
      ...oldBox,
      items: oldBox.items.filter((x) => x.id !== request.old_item_id)
    };
    const checkSameBox = canHold(boxWithoutOld, [request.item]);
    if (checkSameBox.ok) {
      const time = unsealTime + params.T_PACK + params.T_WEIGH + params.T_LABEL + params.T_SEAL;
      options.push({
        name: "REPLACE_IN_PLACE",
        title: `Đổi sách trực tiếp trong hộp ${oldBox.id}`,
        time_cost: time,
        space_cost: 0,
        opened_sealed: oldBox.status === "SEALED" ? 1 : 0,
        touched_boxes: 1,
        actions: [
          { box_id: oldBox.id, action: "OPEN", detail: `Mở hộp ${oldBox.id}, rút ${oldItem.id}` },
          { box_id: oldBox.id, action: "REPACK", detail: `Đặt ${request.item.id} vào thay thế` },
          { box_id: oldBox.id, action: "REWEIGH", detail: "Cân lại hộp" },
          { box_id: oldBox.id, action: "RELABEL", detail: "Cập nhật nhãn danh mục" },
          { box_id: oldBox.id, action: "RESEAL", detail: "Niêm phong lại hộp" }
        ]
      });
    }

    // R2: Lấy hộp mới riêng cho sách mới, hộp cũ bỏ sách cũ ra
    const sameSetElsewhere =
      params.KEEP_SET_TOGETHER &&
      request.item.set_id &&
      boxWithoutOld.items.some((it) => it.set_id === request.item.set_id);

    if (!sameSetElsewhere) {
      const suitableStock = state.stock
        .filter((s) => canHold(s, [request.item]).ok)
        .sort((a, b) => a.footprint - b.footprint || a.inner.L * a.inner.W * a.inner.H - b.inner.L * b.inner.W * b.inner.H);

      if (suitableStock.length > 0) {
        const s = suitableStock[0];
        const oldBoxEmpty = boxWithoutOld.items.length === 0;
        const time = oldBoxEmpty
          ? unsealTime + params.T_PACK + params.T_WEIGH + params.T_LABEL + params.T_SEAL + Math.max(0, n - 1) * params.T_LABEL
          : unsealTime + (params.T_WEIGH + params.T_LABEL + params.T_SEAL) + (params.T_PACK + params.T_WEIGH + params.T_LABEL + params.T_SEAL) + n * params.T_LABEL;
        const space = oldBoxEmpty ? s.footprint - oldBox.footprint : s.footprint;

        const actions = [
          { box_id: oldBox.id, action: "OPEN", detail: `Mở ${oldBox.id} rút ${oldItem.id}` }
        ];
        if (oldBoxEmpty) {
          actions.push({ box_id: oldBox.id, action: "RETIRE", detail: "Thu hồi hộp cũ rỗng về kho" });
        } else {
          actions.push({ box_id: oldBox.id, action: "REWEIGH", detail: "Cân lại hộp cũ" });
          actions.push({ box_id: oldBox.id, action: "RESEAL", detail: "Niêm phong lại hộp cũ" });
        }
        actions.push(
          { box_id: s.id, action: "CREATE", detail: `Lấy hộp mới ${s.id} đựng ${request.item.id}` },
          { box_id: s.id, action: "REWEIGH", detail: `Cân hộp ${s.id}` },
          { box_id: s.id, action: "RESEAL", detail: `Niêm phong hộp ${s.id}` }
        );
        schoolBoxes
          .filter((x) => !(oldBoxEmpty && x.id === oldBox.id))
          .forEach((x) => actions.push({ box_id: x.id, action: "RELABEL", detail: "Dán lại nhãn k/n" }));

        options.push({
          name: "REPLACE_WITH_NEW_BOX",
          title: `Rút sách ở ${oldBox.id} & đóng ${request.item.id} vào hộp mới ${s.id}`,
          time_cost: time,
          space_cost: space,
          opened_sealed: oldBox.status === "SEALED" ? 1 : 0,
          touched_boxes: n + 1,
          actions
        });
      }
    }

    // R3: Chuyển toàn bộ sách còn lại của oldBox + sách mới sang hộp lớn hơn
    const combinedItems = [...boxWithoutOld.items, request.item];
    const largerStock = state.stock
      .filter((t) => canHold(t, combinedItems).ok)
      .sort((a, b) => a.footprint - b.footprint || a.inner.L * a.inner.W * a.inner.H - b.inner.L * b.inner.W * b.inner.H);

    if (largerStock.length > 0) {
      const t = largerStock[0];
      const time =
        unsealTime +
        params.T_PACK * combinedItems.length +
        params.T_WEIGH +
        params.T_LABEL +
        params.T_SEAL;
      const space = t.footprint - oldBox.footprint;
      options.push({
        name: "REPLACE_AND_REPACK_LARGER",
        title: `Gom sách còn lại + ${request.item.id} sang hộp lớn ${t.id}`,
        time_cost: time,
        space_cost: space,
        opened_sealed: oldBox.status === "SEALED" ? 1 : 0,
        touched_boxes: 2,
        actions: [
          { box_id: oldBox.id, action: "OPEN", detail: `Mở hộp ${oldBox.id}, loại bỏ ${oldItem.id}` },
          { box_id: oldBox.id, action: "RETIRE", detail: `Trả hộp ${oldBox.id} về kho` },
          { box_id: t.id, action: "CREATE", detail: `Lấy hộp lớn ${t.id} từ kho` },
          { box_id: t.id, action: "REPACK", detail: `Xếp chồng phẳng ${combinedItems.length} cuốn vào ${t.id}` },
          { box_id: t.id, action: "REWEIGH", detail: `Cân hộp ${t.id}` },
          { box_id: t.id, action: "RELABEL", detail: `Dán nhãn mới cho ${t.id}` },
          { box_id: t.id, action: "RESEAL", detail: `Niêm phong hộp ${t.id}` }
        ]
      });
    }

    return options;
  }

  // --- Trường hợp ADD ---
  // O1: Thêm vào hộp sẵn có của trường (ưu tiên hộp cùng bộ nếu có)
  const prioritizedBoxes = [...schoolBoxes].sort((a, b) => {
    const aHasSet = request.item.set_id && a.items.some((it) => it.set_id === request.item.set_id) ? 0 : 1;
    const bHasSet = request.item.set_id && b.items.some((it) => it.set_id === request.item.set_id) ? 0 : 1;
    return aHasSet - bHasSet;
  });

  for (const b of prioritizedBoxes) {
    // Nếu KEEP_SET_TOGETHER bật và sách mới thuộc bộ đang nằm ở hộp khác -> không nhét vào hộp lệch bộ
    if (params.KEEP_SET_TOGETHER && request.item.set_id && affectedIds.length > 0 && !affectedIds.includes(b.id)) {
      continue;
    }
    if (canHold(b, [request.item]).ok) {
      const time =
        (b.status === "SEALED" ? params.T_UNSEAL : 0) +
        params.T_PACK +
        params.T_WEIGH +
        params.T_LABEL +
        params.T_SEAL;
      options.push({
        name: "ADD_TO_EXISTING",
        title: `O1: Thêm trực tiếp vào hộp sẵn có (${b.id})`,
        time_cost: time,
        space_cost: 0,
        opened_sealed: b.status === "SEALED" ? 1 : 0,
        touched_boxes: 1,
        target_box_id: b.id,
        actions: [
          { box_id: b.id, action: "OPEN", detail: `Mở niêm phong hộp ${b.id}` },
          { box_id: b.id, action: "REPACK", detail: `Xếp chồng phẳng thêm ${request.item.id}` },
          { box_id: b.id, action: "REWEIGH", detail: `Cân lại hộp ${b.id}` },
          { box_id: b.id, action: "RELABEL", detail: `Cập nhật nhãn danh sách sách` },
          { box_id: b.id, action: "RESEAL", detail: `Niêm phong lại hộp ${b.id}` }
        ]
      });
    }
  }

  // O2: Hộp mới chỉ chứa vật phẩm mới (không mở hộp đã niêm phong)
  const violatesKeepSet =
    params.KEEP_SET_TOGETHER &&
    request.item.set_id &&
    schoolBoxes.some((b) => b.items.some((it) => it.set_id === request.item.set_id));

  if (!violatesKeepSet) {
    const suitableStock = state.stock
      .filter((s) => canHold(s, [request.item]).ok)
      .sort((a, b) => a.footprint - b.footprint || a.inner.L * a.inner.W * a.inner.H - b.inner.L * b.inner.W * b.inner.H);

    if (suitableStock.length > 0) {
      const s = suitableStock[0];
      const time = params.T_PACK + params.T_WEIGH + params.T_LABEL + params.T_SEAL + n * params.T_LABEL;
      const space = s.footprint;
      const actions = [
        { box_id: s.id, action: "CREATE", detail: `Lấy hộp mới ${s.id} (${s.inner.L}×${s.inner.W}×${s.inner.H}cm) từ kho` },
        { box_id: s.id, action: "REPACK", detail: `Đặt ${request.item.id} vào hộp ${s.id}` },
        { box_id: s.id, action: "REWEIGH", detail: `Cân hộp ${s.id}` },
        { box_id: s.id, action: "RESEAL", detail: `Dán nhãn ${n + 1}/${n + 1} & niêm phong ${s.id}` }
      ];
      schoolBoxes.forEach((b, idx) => {
        actions.push({
          box_id: b.id,
          action: "RELABEL",
          detail: `Dán đè nhãn tổng số hộp thành ${idx + 1}/${n + 1} (không mở niêm phong)`
        });
      });

      options.push({
        name: "NEW_BOX_FOR_ITEM",
        title: `O2: Dùng thêm hộp mới (${s.id}) đựng riêng sách bổ sung`,
        time_cost: time,
        space_cost: space,
        opened_sealed: 0,
        touched_boxes: n + 1,
        new_box_id: s.id,
        actions
      });
    }
  }

  // O3: Đóng gói lại cả hộp bị tác động vào hộp lớn hơn (giữ nguyên sách cùng bộ)
  const candidateBoxesForRepack =
    affectedIds.length > 0
      ? schoolBoxes.filter((b) => affectedIds.includes(b.id))
      : schoolBoxes;

  for (const b of candidateBoxesForRepack) {
    const combinedItems = [...b.items, request.item];
    const largerStock = state.stock
      .filter((t) => canHold(t, combinedItems).ok)
      .sort((a, b) => a.footprint - b.footprint || a.inner.L * a.inner.W * a.inner.H - b.inner.L * b.inner.W * b.inner.H);

    if (largerStock.length > 0) {
      const t = largerStock[0];
      const time =
        (b.status === "SEALED" ? params.T_UNSEAL : 0) +
        params.T_PACK * combinedItems.length +
        params.T_WEIGH +
        params.T_LABEL +
        params.T_SEAL;
      const space = t.footprint - b.footprint;

      options.push({
        name: "REPACK_TO_LARGER",
        title: `O3: Đóng gói lại toàn bộ ${b.id} + sách mới sang hộp lớn (${t.id})`,
        time_cost: time,
        space_cost: space,
        opened_sealed: b.status === "SEALED" ? 1 : 0,
        touched_boxes: 2,
        old_box_id: b.id,
        new_box_id: t.id,
        actions: [
          { box_id: b.id, action: "OPEN", detail: `Mở niêm phong hộp cũ ${b.id}` },
          { box_id: b.id, action: "RETIRE", detail: `Trả hộp ${b.id} về kho (giải phóng ${b.footprint} slot)` },
          { box_id: t.id, action: "CREATE", detail: `Lấy hộp lớn ${t.id} (${t.inner.L}×${t.inner.W}×${t.inner.H}cm)` },
          { box_id: t.id, action: "REPACK", detail: `Xếp chồng phẳng ${combinedItems.length} cuốn vào ${t.id}` },
          { box_id: t.id, action: "REWEIGH", detail: `Cân hộp ${t.id}` },
          { box_id: t.id, action: "RELABEL", detail: `In và dán nhãn mới cho ${t.id}` },
          { box_id: t.id, action: "RESEAL", detail: `Niêm phong hộp ${t.id}` }
        ]
      });
    }
  }

  return options;
}

/**
 * Bước 4: Chuẩn hóa & Chấm điểm chọn phương án tối ưu
 */
function chooseBest(feasible, state, params) {
  const isUrgent = state.time_left <= params.CRITICAL_TIME;
  const wTime = isUrgent ? 0.7 : 0.5;
  const wSpace = isUrgent ? 0.3 : 0.5;
  const eps = 1e-6;

  for (const opt of feasible) {
    const tRatio = opt.time_cost / Math.max(state.time_left, eps);
    const sRatio = Math.max(opt.space_cost, 0) / Math.max(state.van_space_left, eps);
    opt.t_ratio = tRatio;
    opt.s_ratio = sRatio;
    opt.score = wTime * tRatio + wSpace * sRatio;
  }

  const sorted = [...feasible].sort((a, b) => {
    if (Math.abs(a.score - b.score) > 1e-6) return a.score - b.score;
    if (a.opened_sealed !== b.opened_sealed) return a.opened_sealed - b.opened_sealed;
    return a.touched_boxes - b.touched_boxes;
  });

  return { best: sorted[0], ranked: sorted, weights: { wTime, wSpace, isUrgent } };
}

/**
 * Bước 3b: Báo cáo vượt cấp khi không có phương án khả thi
 */
function escalate(request, options, state) {
  const suggestions = [];
  if (options.length > 0) {
    const minTimeOpt = [...options].sort((a, b) => a.time_cost - b.time_cost)[0];
    if (minTimeOpt.time_cost > state.time_left) {
      const diff = (minTimeOpt.time_cost - state.time_left).toFixed(1);
      suggestions.push(`Xin xe chờ thêm tối thiểu ${diff} phút để thực hiện "${minTimeOpt.title}".`);
    }
    const minSpaceOpt = [...options].sort((a, b) => a.space_cost - b.space_cost)[0];
    if (minSpaceOpt.space_cost > state.van_space_left) {
      suggestions.push(`Xe đang thiếu ${minSpaceOpt.space_cost - state.van_space_left} slot không gian để chứa hộp bổ sung.`);
    }
  } else {
    suggestions.push("Kho không còn hộp nào đủ kích thước mặt bìa hoặc chiều cao để chứa vật phẩm này.");
  }

  suggestions.push("Gửi riêng cuốn sách bổ sung ở chuyến vận chuyển kế tiếp.");
  suggestions.push("Điều phối sang xe/tuyến trường khác đi cùng cung đường nếu còn chỗ.");

  return {
    decision: "ESCALATE",
    boxes_to_adjust: [],
    all_options: options,
    suggestions
  };
}

/**
 * Bước 5a: Áp dụng kế hoạch vào State
 */
function applyPlan(best, request, state) {
  const nextState = deepClone(state);
  const schoolId = request.school_id;

  if (best.name === "REMOVE_IN_PLACE") {
    const boxId = nextState.manifest[request.old_item_id];
    const box = nextState.boxes.find((b) => b.id === boxId);
    box.items = box.items.filter((it) => it.id !== request.old_item_id);
    box.weight = getBoxItemsWeight(box);
    box.status = "SEALED";
    delete nextState.manifest[request.old_item_id];
    nextState.book_list[schoolId] = nextState.book_list[schoolId].filter((id) => id !== request.old_item_id);
  } else if (best.name === "REMOVE_AND_RETIRE_BOX") {
    const boxId = nextState.manifest[request.old_item_id];
    const idx = nextState.boxes.findIndex((b) => b.id === boxId);
    const [retired] = nextState.boxes.splice(idx, 1);
    retired.items = [];
    retired.weight = 0;
    retired.status = "OPEN";
    delete retired.school_id;
    nextState.stock.push(retired);
    delete nextState.manifest[request.old_item_id];
    nextState.book_list[schoolId] = nextState.book_list[schoolId].filter((id) => id !== request.old_item_id);
  } else if (best.name === "ADD_TO_EXISTING") {
    const box = nextState.boxes.find((b) => b.id === best.target_box_id);
    box.items.push(deepClone(request.item));
    box.weight = getBoxItemsWeight(box);
    box.status = "SEALED";
    nextState.manifest[request.item.id] = box.id;
    nextState.book_list[schoolId].push(request.item.id);
  } else if (best.name === "NEW_BOX_FOR_ITEM") {
    const stockIdx = nextState.stock.findIndex((s) => s.id === best.new_box_id);
    const [newBox] = nextState.stock.splice(stockIdx, 1);
    newBox.school_id = schoolId;
    newBox.items = [deepClone(request.item)];
    newBox.weight = request.item.weight;
    newBox.status = "SEALED";
    nextState.boxes.push(newBox);
    nextState.manifest[request.item.id] = newBox.id;
    nextState.book_list[schoolId].push(request.item.id);
  } else if (best.name === "REPACK_TO_LARGER") {
    const oldIdx = nextState.boxes.findIndex((b) => b.id === best.old_box_id);
    const [oldBox] = nextState.boxes.splice(oldIdx, 1);
    const movedItems = [...oldBox.items, deepClone(request.item)];

    oldBox.items = [];
    oldBox.weight = 0;
    oldBox.status = "OPEN";
    delete oldBox.school_id;
    nextState.stock.push(oldBox);

    const stockIdx = nextState.stock.findIndex((s) => s.id === best.new_box_id);
    const [newBox] = nextState.stock.splice(stockIdx, 1);
    newBox.school_id = schoolId;
    newBox.items = movedItems;
    newBox.weight = getBoxItemsWeight(newBox);
    newBox.status = "SEALED";
    nextState.boxes.push(newBox);

    movedItems.forEach((it) => {
      nextState.manifest[it.id] = newBox.id;
    });
    nextState.book_list[schoolId].push(request.item.id);
  } else if (best.name === "REPLACE_IN_PLACE") {
    const boxId = nextState.manifest[request.old_item_id];
    const box = nextState.boxes.find((b) => b.id === boxId);
    box.items = box.items.filter((it) => it.id !== request.old_item_id);
    box.items.push(deepClone(request.item));
    box.weight = getBoxItemsWeight(box);
    box.status = "SEALED";
    delete nextState.manifest[request.old_item_id];
    nextState.manifest[request.item.id] = box.id;
    nextState.book_list[schoolId] = nextState.book_list[schoolId]
      .filter((id) => id !== request.old_item_id)
      .concat(request.item.id);
  } else if (best.name === "REPLACE_WITH_NEW_BOX") {
    const oldBoxId = nextState.manifest[request.old_item_id];
    const oldBoxIdx = nextState.boxes.findIndex((b) => b.id === oldBoxId);
    const oldBox = nextState.boxes[oldBoxIdx];
    oldBox.items = oldBox.items.filter((it) => it.id !== request.old_item_id);
    if (oldBox.items.length === 0) {
      nextState.boxes.splice(oldBoxIdx, 1);
      oldBox.weight = 0;
      oldBox.status = "OPEN";
      delete oldBox.school_id;
      nextState.stock.push(oldBox);
    } else {
      oldBox.weight = getBoxItemsWeight(oldBox);
      oldBox.status = "SEALED";
    }
    delete nextState.manifest[request.old_item_id];

    const newBoxAct = best.actions.find((a) => a.action === "CREATE");
    const stockIdx = nextState.stock.findIndex((s) => s.id === newBoxAct.box_id);
    const [newBox] = nextState.stock.splice(stockIdx, 1);
    newBox.school_id = schoolId;
    newBox.items = [deepClone(request.item)];
    newBox.weight = request.item.weight;
    newBox.status = "SEALED";
    nextState.boxes.push(newBox);
    nextState.manifest[request.item.id] = newBox.id;
    nextState.book_list[schoolId] = nextState.book_list[schoolId]
      .filter((id) => id !== request.old_item_id)
      .concat(request.item.id);
  } else if (best.name === "REPLACE_AND_REPACK_LARGER") {
    const oldBoxId = nextState.manifest[request.old_item_id];
    const oldBoxIdx = nextState.boxes.findIndex((b) => b.id === oldBoxId);
    const [oldBox] = nextState.boxes.splice(oldBoxIdx, 1);
    const movedItems = oldBox.items
      .filter((it) => it.id !== request.old_item_id)
      .concat(deepClone(request.item));
    delete nextState.manifest[request.old_item_id];

    oldBox.items = [];
    oldBox.weight = 0;
    oldBox.status = "OPEN";
    delete oldBox.school_id;
    nextState.stock.push(oldBox);

    const newBoxAct = best.actions.find((a) => a.action === "CREATE");
    const stockIdx = nextState.stock.findIndex((s) => s.id === newBoxAct.box_id);
    const [newBox] = nextState.stock.splice(stockIdx, 1);
    newBox.school_id = schoolId;
    newBox.items = movedItems;
    newBox.weight = getBoxItemsWeight(newBox);
    newBox.status = "SEALED";
    nextState.boxes.push(newBox);

    movedItems.forEach((it) => {
      nextState.manifest[it.id] = newBox.id;
    });
    nextState.book_list[schoolId] = nextState.book_list[schoolId]
      .filter((id) => id !== request.old_item_id)
      .concat(request.item.id);
  }

  // Cập nhật nhãn k/n cho toàn bộ hộp của trường
  const schoolBoxes = nextState.boxes.filter((b) => b.school_id === schoolId);
  schoolBoxes.forEach((b, i) => {
    b.label = `${schoolId} | Hộp ${i + 1}/${schoolBoxes.length}`;
  });

  nextState.time_left = Math.max(0, +(nextState.time_left - best.time_cost).toFixed(2));
  nextState.van_space_left = Math.max(0, +(nextState.van_space_left - best.space_cost).toFixed(2));
  return nextState;
}

/**
 * Bước 5b: Kiểm toán tính toàn vẹn gói hàng đầu ra
 */
function verifyCompleteness(schoolId, state) {
  const required = new Set(state.book_list[schoolId] || []);
  const schoolBoxes = state.boxes.filter((b) => b.school_id === schoolId);
  const packed = new Set();

  let allOk = true;
  schoolBoxes.forEach((b, i) => {
    b.items.forEach((it) => packed.add(it.id));
    const expectedLabel = `${schoolId} | Hộp ${i + 1}/${schoolBoxes.length}`;
    if (b.status !== "SEALED" || getBoxItemsWeight(b) > b.max_weight + 1e-9 || b.label !== expectedLabel) {
      allOk = false;
    }
  });

  const missing = [...required].filter((id) => !packed.has(id));
  const extra = [...packed].filter((id) => !required.has(id));

  return {
    complete: missing.length === 0 && extra.length === 0 && allOk,
    missing,
    extra,
    total_boxes: schoolBoxes.length
  };
}

/**
 * Thủ tục chính: HandleChange(request, state)
 */
function handleChange(request, state, params) {
  const val = validateRequest(request, state);
  if (!val.valid) {
    return { decision: "ERROR", message: val.message };
  }

  const affectedIds = findAffectedBoxes(request, state);
  const allOptions = enumerateOptions(request, state, affectedIds, params);

  const feasible = [];
  for (const opt of allOptions) {
    const timeOk = opt.time_cost <= state.time_left + 1e-9;
    const spaceOk = opt.space_cost <= state.van_space_left + 1e-9;
    opt.feasible = timeOk && spaceOk;
    opt.reject_reason = !timeOk
      ? `Vượt thời gian (${opt.time_cost}p > ${state.time_left}p)`
      : !spaceOk
      ? `Vượt chỗ trống xe (${opt.space_cost} slot > ${state.van_space_left} slot)`
      : null;

    if (opt.feasible) feasible.push(opt);
  }

  if (feasible.length === 0) {
    const esc = escalate(request, allOptions, state);
    return { ...esc, affectedIds };
  }

  const { best, ranked, weights } = chooseBest(feasible, state, params);
  const nextState = applyPlan(best, request, state);
  const report = verifyCompleteness(request.school_id, nextState);

  return {
    decision: best.name,
    best,
    ranked,
    all_options: allOptions,
    weights,
    affectedIds,
    nextState,
    report
  };
}
