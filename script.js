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

fetch("https://api.mcsrvstat.us/3/" + SERVER_IP)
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
