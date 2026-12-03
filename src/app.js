/**
 * UI Controller & Presets for Packing Donated Books App
 */

const PRESETS = {
  atlas: {
    name: "Kịch bản 1: Đề bài gốc (Atlas 34cm)",
    state: {
      van_space_left: 2,
      time_left: 12,
      book_list: { "SCHOOL-A": ["BK-01", "BK-02"] },
      manifest: { "BK-01": "BOX-S1", "BK-02": "BOX-S1" },
      boxes: [
        {
          id: "BOX-S1",
          school_id: "SCHOOL-A",
          inner: { L: 30, W: 22, H: 12 },
          max_weight: 8,
          footprint: 1,
          status: "SEALED",
          label: "SCHOOL-A | Hộp 1/1",
          weight: 2.2,
          items: [
            { id: "BK-01", name: "Toán nâng cao 6 (Tập 1)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 },
            { id: "BK-02", name: "Toán nâng cao 6 (Tập 2)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 }
          ]
        }
      ],
      stock: [
        { id: "STK-M1", inner: { L: 36, W: 26, H: 10 }, max_weight: 10, footprint: 1, items: [], status: "OPEN" },
        { id: "STK-L1", inner: { L: 40, W: 30, H: 18 }, max_weight: 15, footprint: 2, items: [], status: "OPEN" }
      ]
    },
    request: {
      type: "ADD",
      school_id: "SCHOOL-A",
      item: { id: "BK-ATLAS", name: "Tập bản đồ Địa lý (Atlas 34cm)", set_id: "", length: 34, width: 25, height: 3, weight: 1.4 }
    },
    keepSetTogether: true
  },

  tight_van: {
    name: "Kịch bản 2: Xe sắp đầy (0 slot trống)",
    state: {
      van_space_left: 0,
      time_left: 15,
      book_list: { "SCHOOL-A": ["BK-01", "BK-02"] },
      manifest: { "BK-01": "BOX-S1", "BK-02": "BOX-S1" },
      boxes: [
        {
          id: "BOX-S1",
          school_id: "SCHOOL-A",
          inner: { L: 30, W: 22, H: 12 },
          max_weight: 8,
          footprint: 1,
          status: "SEALED",
          label: "SCHOOL-A | Hộp 1/1",
          weight: 2.2,
          items: [
            { id: "BK-01", name: "Toán 6 (Tập 1)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 },
            { id: "BK-02", name: "Toán 6 (Tập 2)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 }
          ]
        }
      ],
      stock: [
        { id: "STK-M1", inner: { L: 36, W: 26, H: 10 }, max_weight: 10, footprint: 1, items: [], status: "OPEN" },
        { id: "STK-L1", inner: { L: 40, W: 30, H: 18 }, max_weight: 15, footprint: 1, items: [], status: "OPEN" }
      ]
    },
    request: {
      type: "ADD",
      school_id: "SCHOOL-A",
      item: { id: "BK-ATLAS", name: "Atlas 34cm", set_id: "", length: 34, width: 25, height: 3, weight: 1.4 }
    },
    keepSetTogether: true
  },

  keep_set: {
    name: "Kịch bản 3: Thêm sách cùng bộ SET-MATH",
    state: {
      van_space_left: 3,
      time_left: 14,
      book_list: { "SCHOOL-A": ["BK-01", "BK-02"] },
      manifest: { "BK-01": "BOX-S1", "BK-02": "BOX-S1" },
      boxes: [
        {
          id: "BOX-S1",
          school_id: "SCHOOL-A",
          inner: { L: 30, W: 22, H: 6 },
          max_weight: 8,
          footprint: 1,
          status: "SEALED",
          label: "SCHOOL-A | Hộp 1/1",
          weight: 2.2,
          items: [
            { id: "BK-01", name: "Toán 6 (Tập 1)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 },
            { id: "BK-02", name: "Toán 6 (Tập 2)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 }
          ]
        }
      ],
      stock: [
        { id: "STK-S2", inner: { L: 30, W: 22, H: 8 }, max_weight: 8, footprint: 1, items: [], status: "OPEN" },
        { id: "STK-L1", inner: { L: 35, W: 25, H: 15 }, max_weight: 12, footprint: 2, items: [], status: "OPEN" }
      ]
    },
    request: {
      type: "ADD",
      school_id: "SCHOOL-A",
      item: { id: "BK-03", name: "Bài tập Toán 6 (Cùng bộ)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.0 }
    },
    keepSetTogether: true
  },

  escalate: {
    name: "Kịch bản 4: Xe bấm còi (Chỉ còn 3 phút)",
    state: {
      van_space_left: 1,
      time_left: 3,
      book_list: { "SCHOOL-A": ["BK-01", "BK-02"] },
      manifest: { "BK-01": "BOX-S1", "BK-02": "BOX-S1" },
      boxes: [
        {
          id: "BOX-S1",
          school_id: "SCHOOL-A",
          inner: { L: 30, W: 22, H: 12 },
          max_weight: 8,
          footprint: 1,
          status: "SEALED",
          label: "SCHOOL-A | Hộp 1/1",
          weight: 2.2,
          items: [
            { id: "BK-01", name: "Toán 6 (Tập 1)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 },
            { id: "BK-02", name: "Toán 6 (Tập 2)", set_id: "SET-MATH", length: 24, width: 17, height: 2.5, weight: 1.1 }
          ]
        }
      ],
      stock: [
        { id: "STK-M1", inner: { L: 36, W: 26, H: 10 }, max_weight: 10, footprint: 1, items: [], status: "OPEN" }
      ]
    },
    request: {
      type: "ADD",
      school_id: "SCHOOL-A",
      item: { id: "BK-ATLAS", name: "Atlas 34cm", set_id: "", length: 34, width: 25, height: 3, weight: 1.4 }
    },
    keepSetTogether: true
  },

  replace: {
    name: "Kịch bản 5: Đổi sách cũ lấy Atlas 34cm",
    state: {
      van_space_left: 2,
      time_left: 15,
      book_list: { "SCHOOL-A": ["BK-01", "BK-02"] },
      manifest: { "BK-01": "BOX-S1", "BK-02": "BOX-S1" },
      boxes: [
        {
          id: "BOX-S1",
          school_id: "SCHOOL-A",
          inner: { L: 30, W: 22, H: 12 },
          max_weight: 8,
          footprint: 1,
          status: "SEALED",
          label: "SCHOOL-A | Hộp 1/1",
          weight: 2.2,
          items: [
            { id: "BK-01", name: "Sách Lịch sử cũ", set_id: "SET-HIS", length: 24, width: 17, height: 3.0, weight: 1.1 },
            { id: "BK-02", name: "Sách Địa lý cũ", set_id: "SET-GEO", length: 24, width: 17, height: 3.0, weight: 1.1 }
          ]
        }
      ],
      stock: [
        { id: "STK-M1", inner: { L: 36, W: 26, H: 12 }, max_weight: 10, footprint: 1, items: [], status: "OPEN" },
        { id: "STK-L1", inner: { L: 40, W: 30, H: 18 }, max_weight: 15, footprint: 2, items: [], status: "OPEN" }
      ]
    },
    request: {
      type: "REPLACE",
      school_id: "SCHOOL-A",
      old_item_id: "BK-02",
      item: { id: "BK-ATLAS", name: "Atlas Địa lý 34cm", set_id: "SET-GEO", length: 34, width: 25, height: 3, weight: 1.4 }
    },
    keepSetTogether: true
  }
};

let currentPresetKey = "atlas";
let currentState = deepClone(PRESETS.atlas.state);
let lastAffectedIds = [];

function getParams() {
  return {
    T_UNSEAL: parseFloat(document.getElementById("p-unseal").value) || 0,
    T_PACK: parseFloat(document.getElementById("p-pack").value) || 0,
    T_WEIGH: parseFloat(document.getElementById("p-weigh").value) || 0,
    T_LABEL: parseFloat(document.getElementById("p-label").value) || 0,
    T_SEAL: parseFloat(document.getElementById("p-seal").value) || 0,
    CRITICAL_TIME: parseFloat(document.getElementById("p-crit").value) || 10,
    KEEP_SET_TOGETHER: document.getElementById("chk-keep-set").checked
  };
}

function readRequestFromForm() {
  const type = document.getElementById("req-type").value;
  const req = {
    type,
    school_id: "SCHOOL-A"
  };
  if (type === "REMOVE" || type === "REPLACE") {
    req.old_item_id = document.getElementById("req-old-item").value;
  }
  if (type === "ADD" || type === "REPLACE") {
    req.item = {
      id: document.getElementById("item-id").value.trim(),
      name: document.getElementById("item-name").value.trim() || document.getElementById("item-id").value.trim(),
      set_id: document.getElementById("item-set").value.trim(),
      length: parseFloat(document.getElementById("item-l").value) || 0,
      width: parseFloat(document.getElementById("item-w").value) || 0,
      height: parseFloat(document.getElementById("item-h").value) || 0,
      weight: parseFloat(document.getElementById("item-wt").value) || 0
    };
  }
  return req;
}

function syncStateInputs() {
  currentState.time_left = parseFloat(document.getElementById("inp-time-left").value) || 0;
  currentState.van_space_left = parseFloat(document.getElementById("inp-van-space").value) || 0;
  document.getElementById("lbl-crit-time").textContent = document.getElementById("p-crit").value;
}

function renderState() {
  document.getElementById("inp-time-left").value = currentState.time_left;
  document.getElementById("inp-van-space").value = currentState.van_space_left;

  const schoolContainer = document.getElementById("school-boxes-list");
  schoolContainer.innerHTML = "";
  currentState.boxes.forEach((b) => {
    const usedH = getBoxItemsHeight(b);
    const usedW = getBoxItemsWeight(b);
    const pctH = Math.min(100, Math.round((usedH / b.inner.H) * 100));
    const isAffected = lastAffectedIds.includes(b.id);

    const card = document.createElement("div");
    card.className = `box-card ${isAffected ? "affected" : ""}`;
    card.innerHTML = `
      <div class="box-card-top">
        <span class="box-title">${b.id} — ${b.label}</span>
        <span class="badge ${b.status === "SEALED" ? "badge-sealed" : "badge-open"}">${b.status}</span>
      </div>
      <div class="box-specs">
        Lòng hộp: <b>${b.inner.L}×${b.inner.W}×${b.inner.H}cm</b> |
        Chồng sách: <b>${usedH.toFixed(1)}/${b.inner.H}cm</b> |
        Nặng: <b>${usedW.toFixed(1)}/${b.max_weight}kg</b> |
        Xe: <b>${b.footprint} slot</b>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pctH}%"></div></div>
      <div class="item-pills">
        ${b.items
          .map(
            (it) =>
              `<span class="item-pill"><b>${it.id}</b>: ${it.name} (${it.length}×${it.width}×${it.height}cm${
                it.set_id ? `, <code>${it.set_id}</code>` : ""
              })</span>`
          )
          .join("")}
      </div>
    `;
    schoolContainer.appendChild(card);
  });

  const stockContainer = document.getElementById("stock-boxes-list");
  stockContainer.innerHTML = "";
  currentState.stock.forEach((s) => {
    const card = document.createElement("div");
    card.className = "box-card";
    card.innerHTML = `
      <div class="box-card-top">
        <span class="box-title">${s.id}</span>
        <span class="badge badge-stock">KHO DỰ PHÒNG</span>
      </div>
      <div class="box-specs">
        Lòng hộp: <b>${s.inner.L}×${s.inner.W}×${s.inner.H}cm</b> |
        Tải tối đa: <b>${s.max_weight}kg</b> |
        Chiếm xe: <b>${s.footprint} slot</b>
      </div>
    `;
    stockContainer.appendChild(card);
  });

  // Cập nhật dropdown old_item_id
  const oldSelect = document.getElementById("req-old-item");
  const prevVal = oldSelect.value;
  oldSelect.innerHTML = "";
  currentState.boxes.forEach((b) => {
    b.items.forEach((it) => {
      const opt = document.createElement("option");
      opt.value = it.id;
      opt.textContent = `${it.id} — ${it.name} (trong ${b.id})`;
      oldSelect.appendChild(opt);
    });
  });
  if ([...oldSelect.options].some((o) => o.value === prevVal)) {
    oldSelect.value = prevVal;
  }

  renderCanHoldPreview();
}

function renderCanHoldPreview() {
  const preview = document.getElementById("canhold-preview");
  const req = readRequestFromForm();
  if (req.type === "REMOVE") {
    preview.innerHTML = `<div class="hint">Yêu cầu <code>REMOVE</code> chỉ rút sách ra khỏi hộp, không cần kiểm tra <code>CanHold</code>.</div>`;
    return;
  }

  const lines = [];
  currentState.boxes.forEach((b) => {
    const targetBox =
      req.type === "REPLACE" && b.items.some((x) => x.id === req.old_item_id)
        ? { ...b, items: b.items.filter((x) => x.id !== req.old_item_id) }
        : b;
    const res = canHold(targetBox, [req.item]);
    lines.push(`
      <div class="check-item">
        <span><b>${b.id}</b> (${b.inner.L}×${b.inner.W}×${b.inner.H}cm)</span>
        <span class="${res.ok ? "ok-tag" : "fail-tag"}">${res.ok ? "✓" : "✕"} ${res.reason}</span>
      </div>
    `);
  });

  currentState.stock.forEach((s) => {
    const res = canHold(s, [req.item]);
    lines.push(`
      <div class="check-item">
        <span><b>${s.id}</b> [Kho] (${s.inner.L}×${s.inner.W}×${s.inner.H}cm)</span>
        <span class="${res.ok ? "ok-tag" : "fail-tag"}">${res.ok ? "✓" : "✕"} ${res.reason}</span>
      </div>
    `);
  });

  preview.innerHTML = lines.join("");
}

function renderResult(res) {
  const area = document.getElementById("result-area");

  if (res.decision === "ERROR") {
    area.innerHTML = `
      <div class="decision-banner error">
        <div class="decision-title">Lỗi Đầu Vào (ValidateRequest)</div>
        <div>${res.message}</div>
      </div>
    `;
    return;
  }

  if (res.decision === "ESCALATE") {
    area.innerHTML = `
      <div class="decision-banner escalate">
        <div class="decision-title">⚠️ QUYẾT ĐỊNH: ESCALATE (Báo cáo vượt cấp)</div>
        <div>Không có phương án nào thỏa đồng thời thời gian (<code>${currentState.time_left}p</code>) và không gian xe (<code>${currentState.van_space_left} slot</code>). Hệ thống giữ nguyên gói hàng, không tự ý bỏ sách.</div>
      </div>
      <div class="sub-section">
        <h3>Gợi ý xử lý cho Coordinator</h3>
        <ul class="action-list" style="color: var(--text); font-size: 0.86rem;">
          ${res.suggestions.map((s) => `<li>${s}</li>`).join("")}
        </ul>
      </div>
      <div class="sub-section">
        <h3>Các phương án đã đánh giá (${res.all_options.length})</h3>
        ${res.all_options
          .map(
            (o) => `
          <div class="option-card infeasible" style="margin-bottom:8px;">
            <div class="option-header">
              <span>${o.title}</span>
              <span class="fail-tag">LOẠI</span>
            </div>
            <div>Thời gian: <b>${o.time_cost}p</b> | Không gian: <b>${o.space_cost >= 0 ? "+" + o.space_cost : o.space_cost} slot</b></div>
            <div class="fail-tag" style="font-size:0.78rem; margin-top:4px;">Lý do: ${o.reject_reason}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    return;
  }

  const { best, ranked, all_options, weights, report } = res;
  const infeasibleOpts = all_options.filter((o) => !o.feasible);

  area.innerHTML = `
    <div class="decision-banner success">
      <div class="decision-title">✅ CHỌN PHƯƠNG ÁN: ${best.title}</div>
      <div style="font-size:0.84rem;">
        Chi phí: <b>${best.time_cost} phút</b> | Không gian xe: <b>${best.space_cost >= 0 ? "+" + best.space_cost : best.space_cost} slot</b> |
        Điểm phạt Score: <b>${best.score.toFixed(3)}</b>
        (${weights.isUrgent ? "Chế độ GẤP: 0.7 Time + 0.3 Space" : "Chế độ CÂN BẰNG: 0.5 Time + 0.5 Space"})
      </div>
    </div>

    <div class="sub-section">
      <h3>Danh sách hộp cần điều chỉnh (Boxes to Adjust)</h3>
      <div class="option-card chosen">
        <ul class="action-list" style="color: var(--text); margin-top:0;">
          ${best.actions.map((a) => `<li><b>[${a.box_id}] ${a.action}:</b> ${a.detail}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="sub-section">
      <h3>So sánh & Chấm điểm các phương án (${all_options.length})</h3>
      <div class="card-list">
        ${ranked
          .map(
            (o, idx) => `
          <div class="option-card ${idx === 0 ? "chosen" : ""}">
            <div class="option-header">
              <span>${idx === 0 ? "★ " : ""}${o.title}</span>
              <span>Score: <b>${o.score.toFixed(3)}</b></span>
            </div>
            <div>
              Thời gian: <b>${o.time_cost}p</b> (t_ratio=${o.t_ratio.toFixed(2)}) |
              Không gian: <b>${o.space_cost >= 0 ? "+" + o.space_cost : o.space_cost} slot</b> (s_ratio=${o.s_ratio.toFixed(2)})
            </div>
          </div>
        `
          )
          .join("")}
        ${infeasibleOpts
          .map(
            (o) => `
          <div class="option-card infeasible">
            <div class="option-header">
              <span>${o.title}</span>
              <span class="fail-tag">KHÔNG KHẢ THI</span>
            </div>
            <div>Thời gian: <b>${o.time_cost}p</b> | Không gian: <b>${o.space_cost >= 0 ? "+" + o.space_cost : o.space_cost} slot</b></div>
            <div class="fail-tag" style="font-size:0.78rem;">${o.reject_reason}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="sub-section">
      <h3>Kiểm toán đầu ra (VerifyCompleteness)</h3>
      <div class="option-card">
        Trạng thái: <b class="${report.complete ? "ok-tag" : "fail-tag"}">${
    report.complete ? "ĐẠT CHUẨN (Đủ sách, đúng nhãn k/n, đã SEALED)" : "CHƯA ĐẠT"
  }</b> |
        Tổng số hộp Trường A: <b>${report.total_boxes} hộp</b>
      </div>
    </div>
  `;
}

function loadPreset(key) {
  currentPresetKey = key;
  const preset = PRESETS[key];
  currentState = deepClone(preset.state);
  lastAffectedIds = [];

  document.querySelectorAll(".btn-preset").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === key);
  });

  document.getElementById("chk-keep-set").checked = preset.keepSetTogether;
  document.getElementById("req-type").value = preset.request.type;
  toggleRequestFields();

  if (preset.request.item) {
    document.getElementById("item-id").value = preset.request.item.id;
    document.getElementById("item-name").value = preset.request.item.name;
    document.getElementById("item-set").value = preset.request.item.set_id || "";
    document.getElementById("item-l").value = preset.request.item.length;
    document.getElementById("item-w").value = preset.request.item.width;
    document.getElementById("item-h").value = preset.request.item.height;
    document.getElementById("item-wt").value = preset.request.item.weight;
  }

  renderState();
  if (preset.request.old_item_id) {
    document.getElementById("req-old-item").value = preset.request.old_item_id;
  }
  renderCanHoldPreview();

  document.getElementById("result-area").innerHTML = `
    <div class="empty-state">
      Đã nạp <b>${preset.name}</b>. Nhấn <b>"Chạy Thuật Toán (HandleChange)"</b> để xem kết quả.
    </div>
  `;
}

function toggleRequestFields() {
  const type = document.getElementById("req-type").value;
  document.getElementById("grp-old-item").style.display = type === "REMOVE" || type === "REPLACE" ? "flex" : "none";
  document.getElementById("grp-new-item").style.display = type === "ADD" || type === "REPLACE" ? "block" : "none";
  renderCanHoldPreview();
}

// Event Listeners
document.querySelectorAll(".btn-preset").forEach((btn) => {
  btn.addEventListener("click", () => loadPreset(btn.dataset.preset));
});

document.getElementById("btn-reset").addEventListener("click", () => loadPreset(currentPresetKey));
document.getElementById("req-type").addEventListener("change", toggleRequestFields);

["inp-time-left", "inp-van-space", "p-crit"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    syncStateInputs();
    renderCanHoldPreview();
  });
});

["item-id", "item-set", "item-l", "item-w", "item-h", "item-wt", "req-old-item"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderCanHoldPreview);
});

document.getElementById("request-form").addEventListener("submit", (e) => {
  e.preventDefault();
  syncStateInputs();
  const req = readRequestFromForm();
  const params = getParams();
  const res = handleChange(req, currentState, params);

  lastAffectedIds = res.affectedIds || [];
  if (res.nextState) {
    currentState = res.nextState;
  }
  renderState();
  renderResult(res);
});

// Khởi chạy ban đầu
loadPreset("atlas");
