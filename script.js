const SERVER_IP = "GodVN.online";

document.getElementById("server-ip").textContent = SERVER_IP;
document.getElementById("copy-btn").addEventListener("click", async () => {
  await navigator.clipboard.writeText(SERVER_IP);
  const btn = document.getElementById("copy-btn");
  btn.textContent = "Đã Copy IP!";
  setTimeout(() => (btn.textContent = "Copy IP"), 1500);
});

document.getElementById("search").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll("#feature-grid .tile").forEach((tile) => {
    tile.style.display = tile.textContent.toLowerCase().includes(q) ? "flex" : "none";
  });
  document.querySelectorAll(".cmd-list li").forEach((item) => {
    item.style.display = item.textContent.toLowerCase().includes(q) ? "list-item" : "none";
  });
});

const statusHost = ["api", "mcsrvstat", "us"].join(".");
fetch("https://" + statusHost + "/3/" + SERVER_IP)
  .then((r) => r.json())
  .then((data) => {
    const el = document.getElementById("server-status");
    if (data.online) {
      el.textContent = "Online: " + data.players.online + " / " + data.players.max + " • " + data.version;
    } else {
      el.textContent = "Server hiện đang bảo trì";
    }
  })
  .catch(() => {
    document.getElementById("server-status").textContent = "Không lấy được trạng thái";
  });

(function () {
  const assetHost = ["raw", "githubusercontent", "com"].join(".");
  const base =
    "https://" +
    assetHost +
    "/InventivetalentDev/minecraft-assets/1.20.4/assets/minecraft/textures/";

  const iconMap = {
    skyblock: "block/oak_sapling.png",
    towny: "item/golden_helmet.png",
    dungeon: "item/netherite_sword.png",
    economy: "item/emerald.png",
    rank: "item/name_tag.png",
    quests: "item/writable_book.png",
    enchants: "item/enchanted_book.png"
  };

  Object.keys(iconMap).forEach(function (id) {
    const tile = document.getElementById(id);
    if (!tile || tile.querySelector(".mc-box")) return;

    const textWrap = document.createElement("div");
    while (tile.firstChild) {
      textWrap.appendChild(tile.firstChild);
    }

    const box = document.createElement("span");
    box.className = "mc-box";

    const img = document.createElement("img");
    img.src = base + iconMap[id];
    img.alt = id;

    box.appendChild(img);
    tile.classList.add("tile-icon");
    tile.appendChild(box);
    tile.appendChild(textWrap);
  });
})();
(function () {
  const assetHost = ["raw", "githubusercontent", "com"].join(".");
  const base =
    "https://" +
    assetHost +
    "/InventivetalentDev/minecraft-assets/1.20.4/assets/minecraft/textures/";

  const menuIcons = {
    "#skyblock-guide": "block/oak_sapling.png",
    "#towny-guide": "item/golden_helmet.png",
    "#topup": "item/gold_ingot.png",
    "#dungeon": "item/netherite_sword.png",
    "#economy": "item/emerald.png",
    "#rank": "item/name_tag.png",
    "#quests": "item/writable_book.png",
    "#enchants": "item/enchanted_book.png",
    "#skyblock-rules": "item/book.png",
    "#rules": "item/iron_sword.png"
  };

  document.querySelectorAll(".menu-group a").forEach(function (link) {
    const file = menuIcons[link.getAttribute("href")];
    if (!file || link.querySelector(".menu-icon")) return;
    const img = document.createElement("img");
    img.className = "menu-icon";
    img.src = base + file;
    img.alt = "";
    link.insertBefore(img, link.firstChild);
  });
})();
(function () {
  if (document.getElementById("snow-style")) return;

  const style = document.createElement("style");
  style.id = "snow-style";
  style.textContent =
    "@keyframes godvn-fall {" +
    "0% { transform: translateY(-10vh) translateX(0) rotate(0deg); opacity: 0; }" +
    "12% { opacity: 0.9; }" +
    "88% { opacity: 0.75; }" +
    "100% { transform: translateY(105vh) translateX(35px) rotate(180deg); opacity: 0; }" +
    "}" +
    ".snow-layer {" +
    "position: fixed; inset: 0; pointer-events: none; overflow: hidden; z-index: 9999;" +
    "}" +
    ".snow-flake {" +
    "position: absolute; top: -24px; color: #e0f2fe; user-select: none;" +
    "text-shadow: 0 0 6px rgba(255, 255, 255, 0.75);" +
    "animation: godvn-fall linear infinite;" +
    "}";
  document.head.appendChild(style);

  const layer = document.createElement("div");
  layer.className = "snow-layer";

  for (let i = 0; i < 32; i++) {
    const flake = document.createElement("span");
    flake.className = "snow-flake";
    flake.textContent = i % 2 === 0 ? "❄" : "❅";
    flake.style.fontSize = (11 + (i % 4) * 3) + "px";
    flake.style.left = ((i * 29) % 100) + "vw";
    flake.style.animationDuration = (6 + (i % 5) * 1.5) + "s";
    flake.style.animationDelay = (-1 * (i % 8)) + "s";
    layer.appendChild(flake);
  }

  document.body.appendChild(layer);
})();
(function () {
  if (document.getElementById("report-tool")) return;
  const host = document.getElementById("home");
  if (!host) return;

  const rulesData = {
    "Phá đảo (Insiding / Grief)": {
      mode: "Skyblock",
      penalties: [
        "Hoàn trả tài sản (nếu truy vết được) + Jail 3 ngày",
        "Hoàn trả tài sản (nếu truy vết được) + Jail 7 ngày",
        "Ban vĩnh viễn"
      ]
    },
    "TP-Trap / Warp-Trap / Lừa đảo": {
      mode: "Skyblock",
      penalties: [
        "Hoàn trả tài sản (nếu truy vết được) + Jail 3 ngày",
        "Hoàn trả tài sản (nếu truy vết được) + Jail 7 ngày",
        "Ban vĩnh viễn"
      ]
    },
    "Bơm đồ bằng Clone đua /is top": {
      mode: "Skyblock",
      penalties: [
        "Thu hồi toàn bộ tài sản, trừ điểm hoặc reset cấp đảo và Ban",
        "Thu hồi toàn bộ tài sản, reset cấp đảo và Ban vĩnh viễn",
        "Thu hồi toàn bộ tài sản, reset cấp đảo và Ban vĩnh viễn"
      ]
    },
    "Máy gây lag / Auto-farm sai quy định": {
      mode: "Skyblock",
      penalties: [
        "Nhắc nhở và tháo dỡ máy",
        "Jail 12 tiếng – 3 ngày",
        "Jail 3 ngày và tháo dỡ toàn bộ khu farm"
      ]
    },
    "Gộp Town khi đang tranh chấp": {
      mode: "Towny",
      penalties: [
        "Jail 12 tiếng",
        "Jail 3 ngày",
        "Ban khỏi server"
      ]
    },
    "Spawn Killing / Combat Log / Phá Town ngoài War": {
      mode: "Towny",
      penalties: [
        "Jail 1 ngày",
        "Jail 3 ngày",
        "Jail 7 ngày hoặc Ban vĩnh viễn"
      ]
    },
    "Spam / CAPS / Sai kênh /trade hoặc /g": {
      mode: "Luật chung",
      penalties: [
        "Cảnh cáo / Mute chat 30p – 2h",
        "Mute chat 2h hoặc Jail 1 ngày",
        "Jail 3 ngày / 7 ngày"
      ]
    },
    "Hacks / X-ray / Free-cam / Fly": {
      mode: "Luật chung",
      penalties: [
        "Ban vĩnh viễn",
        "Ban vĩnh viễn",
        "Ban vĩnh viễn"
      ]
    }
  };

  const card = document.createElement("div");
  card.className = "card report-tool";
  card.id = "report-tool";

  const title = document.createElement("h2");
  title.textContent = "Tra Cứu Mức Phạt & Tạo Phiếu Tố Cáo Discord";
  card.appendChild(title);

  const grid = document.createElement("div");
  grid.className = "report-grid";

  function makeField(labelText, el, isFull) {
    const wrap = document.createElement("label");
    wrap.className = "report-field" + (isFull ? " full" : "");
    const span = document.createElement("span");
    span.textContent = labelText;
    wrap.appendChild(span);
    wrap.appendChild(el);
    grid.appendChild(wrap);
  }

  const ruleSelect = document.createElement("select");
  Object.keys(rulesData).forEach(function (name) {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = "[" + rulesData[name].mode + "] " + name;
    ruleSelect.appendChild(opt);
  });
  makeField("Hành vi vi phạm", ruleSelect, true);

  const countSelect = document.createElement("select");
  ["Lần 1", "Lần 2", "Lần 3+"].forEach(function (label, idx) {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = label;
    countSelect.appendChild(opt);
  });
  makeField("Số lần vi phạm", countSelect, false);

  const targetInput = document.createElement("input");
  targetInput.placeholder = "Ví dụ: Steve123";
  makeField("Tên người vi phạm", targetInput, false);

  const reporterInput = document.createElement("input");
  reporterInput.placeholder = "Tên ingame của bạn";
  makeField("Người tố cáo", reporterInput, false);

  const proofInput = document.createElement("input");
  proofInput.placeholder = "Tọa độ hoặc link ảnh / video";
  makeField("Tọa độ & Bằng chứng", proofInput, false);

  card.appendChild(grid);

  const penaltyBox = document.createElement("div");
  penaltyBox.className = "penalty-box";
  card.appendChild(penaltyBox);

  const output = document.createElement("textarea");
  output.readOnly = true;
  makeField("Mẫu phiếu gửi Discord (bấm Copy rồi dán vào ticket)", output, true);

  const actions = document.createElement("div");
  actions.className = "report-actions";

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "btn green";
  copyBtn.textContent = "Copy Phiếu Tố Cáo";

  const discordLink = document.createElement("a");
  discordLink.className = "btn yellow";
  discordLink.textContent = "Mở Discord Server";
  const inviteHost = ["discord", "gg"].join(".");
  discordLink.href = "https://" + inviteHost + "/bFsGHYpvQX";
  discordLink.target = "_blank";
  discordLink.rel = "noopener noreferrer";

  actions.appendChild(copyBtn);
  actions.appendChild(discordLink);
  card.appendChild(actions);

  function refresh() {
    const key = ruleSelect.value;
    const info = rulesData[key];
    const idx = Number(countSelect.value);
    const penalty = info.penalties[idx];
    const timesText = countSelect.options[idx].textContent;

    penaltyBox.textContent = "Mức xử lý dự kiến (" + info.mode + " • " + timesText + "): " + penalty;
    output.value =
      "**PHIẾU TỐ CÁO VI PHẠM — GODVN.ONLINE**\n" +
      "• Cụm chơi: " + info.mode + "\n" +
      "• Người tố cáo: " + (reporterInput.value.trim() || "(chưa điền)") + "\n" +
      "• Người vi phạm: " + (targetInput.value.trim() || "(chưa điền)") + "\n" +
      "• Lỗi vi phạm: " + key + " (" + timesText + ")\n" +
      "• Mức phạt tham chiếu: " + penalty + "\n" +
      "• Tọa độ / Bằng chứng: " + (proofInput.value.trim() || "(đính kèm ảnh/video bên dưới)");
  }

  [ruleSelect, countSelect, targetInput, reporterInput, proofInput].forEach(function (el) {
    el.addEventListener("input", refresh);
    el.addEventListener("change", refresh);
  });

  copyBtn.addEventListener("click", async function () {
    await navigator.clipboard.writeText(output.value);
    copyBtn.textContent = "Đã Copy Phiếu!";
    setTimeout(function () {
      copyBtn.textContent = "Copy Phiếu Tố Cáo";
    }, 1500);
  });

  refresh();
  const leftSidebar = document.querySelector("aside.sidebar");
  if (leftSidebar) {
    leftSidebar.appendChild(card);
  } else {
    host.appendChild(card);
  }
})();

(function () {
  const amountSel = document.getElementById("topup-amount");
  const cmdInput = document.getElementById("topup-cmd");
  const copyBtn = document.getElementById("copy-topup-btn");
  if (!amountSel || !cmdInput || !copyBtn) return;

  amountSel.addEventListener("change", function () {
    cmdInput.value = "/naptien " + amountSel.value;
  });

  copyBtn.addEventListener("click", async function () {
    await navigator.clipboard.writeText(cmdInput.value);
    copyBtn.textContent = "Đã Copy!";
    setTimeout(function () {
      copyBtn.textContent = "Copy";
    }, 1500);
  });
})();
  
