const $ = (selector) => document.querySelector(selector);

// 年と時計を更新
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("ja-JP", { hour12: false });
  $("#liveClock").textContent = time;
  $("#clockLarge").textContent = time;
}
updateClock();
setInterval(updateClock, 1000);
$("#year").textContent = new Date().getFullYear();

// 通知表示
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

// ライト / ダークテーマ。選択はブラウザに保存
const savedTheme = localStorage.getItem("nexus-theme");
if (savedTheme === "light") document.body.classList.add("light");
$("#themeToggle").textContent = document.body.classList.contains("light") ? "☾" : "☼";
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  const light = document.body.classList.contains("light");
  localStorage.setItem("nexus-theme", light ? "light" : "dark");
  $("#themeToggle").textContent = light ? "☾" : "☼";
  showToast(light ? "ライトモードに変更しました" : "ダークモードに変更しました");
});

// モバイルメニュー
$("#menuToggle").addEventListener("click", () => {
  const nav = $(".desktop-nav");
  const open = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
  $("#menuToggle").textContent = open ? "×" : "☰";
});
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    $(".desktop-nav").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
    $("#menuToggle").textContent = "☰";
  });
});

// 簡易計算機：数字と基本演算子のみ許可
function calculate() {
  const input = $("#calcDisplay").value.trim();
  if (!input) return showToast("計算式を入力してください");
  if (!/^[0-9+\-*/().%\s]+$/.test(input)) return showToast("数字と + - * / ( ) % のみ使えます");
  try {
    const result = Function('"use strict"; return (' + input + ')')();
    if (typeof result !== "number" || !Number.isFinite(result)) throw new Error("invalid");
    $("#calcDisplay").value = String(Number(result.toFixed(10)));
    showToast("計算結果：" + $("#calcDisplay").value);
  } catch {
    showToast("計算式を確認してください");
  }
}
$("#calcButton").addEventListener("click", calculate);
$("#calcDisplay").addEventListener("keydown", event => {
  if (event.key === "Enter") calculate();
});

// ランダムカラー生成
$("#colorButton").addEventListener("click", () => {
  const color = "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0").toUpperCase();
  $("#colorPreview").style.background = color;
  $("#colorCode").textContent = color;
  showToast("新しいカラーを生成しました");
});
$("#colorPreview").addEventListener("click", async () => {
  const color = $("#colorCode").textContent;
  try {
    await navigator.clipboard.writeText(color);
    showToast(color + " をコピーしました");
  } catch {
    showToast("カラーコード：" + color);
  }
});

// メモをブラウザ内に保存
const memoInput = $("#memoInput");
memoInput.value = localStorage.getItem("nexus-memo") || "";
$("#saveMemo").addEventListener("click", () => {
  localStorage.setItem("nexus-memo", memoInput.value);
  $("#saveStatus").textContent = "保存しました · " + new Date().toLocaleTimeString("ja-JP");
  showToast("メモをこのブラウザに保存しました");
});

// スクロール時に要素を表示
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
