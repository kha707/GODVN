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
    "0% { transform: translateY(-10vh) translateX(0); opacity: 0; }" +
    "15% { opacity: 0.75; }" +
    "100% { transform: translateY(105vh) translateX(24px); opacity: 0.15; }" +
    "}" +
    ".snow-layer {" +
    "position: fixed; inset: 0; pointer-events: none; overflow: hidden; z-index: 5;" +
    "}" +
    ".snow-dot {" +
    "position: absolute; top: -10px; border-radius: 50%; background: #ffffff;" +
    "animation: godvn-fall linear infinite;" +
    "}";
  document.head.appendChild(style);

  const layer = document.createElement("div");
  layer.className = "snow-layer";

  for (let i = 0; i < 28; i++) {
    const dot = document.createElement("span");
    dot.className = "snow-dot";
    const size = 2 + (i % 3);
    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.left = ((i * 37) % 100) + "vw";
    dot.style.animationDuration = (7 + (i % 6) * 1.4) + "s";
    dot.style.animationDelay = (-1 * (i % 9)) + "s";
    layer.appendChild(dot);
  }

  document.body.appendChild(layer);
})();
