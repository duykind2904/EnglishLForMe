// ---------------- Đồng bộ tiến độ qua GitHub Gist ----------------
// Mỗi máy dán 1 GitHub token (chỉ cần quyền "gist") — token chỉ lưu trong trình duyệt, KHÔNG nằm trong code.
// Tiến độ lưu trong 1 Gist bí mật tên SYNC_FILE. Gộp theo từng từ: bản nào đổi cấp sau thì thắng.
// Dùng các biến/hàm của vocab.js: levels, levelTimes, saveLevels, refreshAfterSync, RESET_KEY.

const SYNC_FILE = "englishlforme-vocab-progress.json";
const TOKEN_KEY = "vocab:ghToken";
const GIST_KEY = "vocab:gistId";
const TOKEN_URL = "https://github.com/settings/tokens/new?scopes=gist&description=EnglishLForMe%20vocab%20sync";

const syncBtn = document.getElementById("syncBtn");
const syncOff = document.getElementById("syncOff");
let syncTimer = null;
let syncing = null;     // Promise của lượt đồng bộ đang chạy
let syncAgain = false;  // có thay đổi mới trong lúc đang đồng bộ -> chạy thêm 1 lượt

function syncToken(){
  return localStorage.getItem(TOKEN_KEY);
}

function setSyncStatus(text, title){
  syncBtn.textContent = text;
  if(title) syncBtn.title = title;
  syncOff.hidden = !syncToken();
}

async function gh(path, options = {}){
  const res = await fetch("https://api.github.com" + path, {
    ...options,
    cache: "no-store",
    headers: {
      "Accept": "application/vnd.github+json",
      "Authorization": "Bearer " + syncToken(),
      ...(options.body ? { "Content-Type": "application/json" } : {})
    }
  });
  if(!res.ok){
    const err = new Error("GitHub " + res.status);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// ---- Dữ liệu: { resetAt, words: { id: [cấp, thời điểm] } } ----
function localData(){
  const words = {};
  Object.keys(levels).forEach(id => words[id] = [levels[id], levelTimes[id] || 0]);
  return { resetAt: Number(localStorage.getItem(RESET_KEY)) || 0, words };
}

function mergeData(a, b){
  const resetAt = Math.max(a.resetAt || 0, b.resetAt || 0);
  const words = {};
  new Set([...Object.keys(a.words || {}), ...Object.keys(b.words || {})]).forEach(id => {
    const x = (a.words || {})[id], y = (b.words || {})[id];
    const pick = !y ? x : !x ? y : (y[1] > x[1] ? y : x);
    // Bỏ những lần đổi cấp xảy ra trước lần "Bắt đầu lại" gần nhất.
    if(pick[1] > resetAt || (!resetAt && pick[1] === 0)) words[id] = pick;
  });
  return { resetAt, words };
}

function applyData(data){
  Object.keys(levels).forEach(id => delete levels[id]);
  Object.keys(levelTimes).forEach(id => delete levelTimes[id]);
  Object.entries(data.words).forEach(([id, [lv, t]]) => {
    levels[id] = lv;
    if(t) levelTimes[id] = t;
  });
  saveLevels();
  localStorage.setItem(RESET_KEY, data.resetAt);
}

const sameData = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- Tìm / tạo Gist ----
async function findGist(){
  const saved = localStorage.getItem(GIST_KEY);
  if(saved) return saved;
  for(let page = 1; page <= 10; page++){
    const list = await gh(`/gists?per_page=100&page=${page}`);
    const found = list.find(g => g.files && g.files[SYNC_FILE]);
    if(found){
      localStorage.setItem(GIST_KEY, found.id);
      return found.id;
    }
    if(list.length < 100) break;
  }
  return null;
}

async function readRemote(gistId){
  const gist = await gh("/gists/" + gistId);
  const file = gist.files[SYNC_FILE];
  if(!file) return { resetAt: 0, words: {} };
  const content = file.truncated ? await (await fetch(file.raw_url, { cache: "no-store" })).text() : file.content;
  try { return JSON.parse(content); } catch(e){ return { resetAt: 0, words: {} }; }
}

async function writeRemote(gistId, data){
  const body = { files: { [SYNC_FILE]: { content: JSON.stringify(data) } } };
  if(gistId){
    await gh("/gists/" + gistId, { method: "PATCH", body: JSON.stringify(body) });
    return gistId;
  }
  const gist = await gh("/gists", { method: "POST", body: JSON.stringify({
    ...body, public: false, description: "EnglishLForMe — tiến độ 3000 từ vựng (tự động đồng bộ)"
  }) });
  localStorage.setItem(GIST_KEY, gist.id);
  return gist.id;
}

// ---- Một lượt đồng bộ: tải về -> gộp -> lưu máy -> đẩy lên nếu khác ----
async function syncOnce(){
  let gistId = await findGist();
  let remote = { resetAt: 0, words: {} };
  if(gistId){
    try {
      remote = await readRemote(gistId);
    } catch(e){
      if(e.status !== 404) throw e;
      localStorage.removeItem(GIST_KEY); // Gist đã bị xoá -> tạo cái mới
      gistId = null;
    }
  }
  const local = localData();
  const merged = mergeData(local, remote);
  if(!sameData(merged, local)){
    applyData(merged);
    refreshAfterSync();
  }
  if(!gistId || !sameData(merged, remote)) await writeRemote(gistId, merged);
}

function syncNow(){
  if(!syncToken()) return Promise.resolve();
  if(syncing){
    syncAgain = true;
    return syncing;
  }
  setSyncStatus("☁ Đang đồng bộ…");
  syncing = syncOnce()
    .then(() => {
      const time = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
      setSyncStatus(`☁ Đã đồng bộ ${time}`, "Bấm để đồng bộ ngay");
    })
    .catch(e => {
      console.error(e);
      if(e.status === 401) setSyncStatus("⚠ Token sai/hết hạn", "Token không dùng được. Bấm ✕ để ngắt rồi kết nối lại bằng token mới.");
      // Token thiếu quyền gist: GitHub trả 404 (token classic) hoặc 403 (token fine-grained) thay vì 401.
      else if(e.status === 403 || e.status === 404) setSyncStatus(`⚠ Token thiếu quyền gist (${e.status})`, "Bấm ✕ để ngắt, tạo token mới có tích quyền \"gist\" rồi kết nối lại.");
      else setSyncStatus(`⚠ Lỗi đồng bộ (${e.status || e.message})`, "Không kết nối được GitHub (mất mạng?). Bấm để thử lại.");
    })
    .finally(() => {
      syncing = null;
      if(syncAgain){
        syncAgain = false;
        syncNow();
      }
    });
  return syncing;
}

// Gọi từ vocab.js mỗi khi đổi cấp: gom lại, 3 giây sau mới đẩy lên.
function scheduleSync(){
  if(!syncToken()) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { syncTimer = null; syncNow(); }, 3000);
}

syncBtn.addEventListener("click", () => {
  if(syncToken()){
    syncNow();
    return;
  }
  const token = prompt(
    "Dán GitHub token (chỉ cần quyền \"gist\") để đồng bộ tiến độ giữa các máy.\n" +
    "Token chỉ lưu trong trình duyệt này.\n\n" +
    "Chưa có token? Bấm Huỷ để mở trang tạo token."
  );
  if(token === null){
    window.open(TOKEN_URL, "_blank");
    return;
  }
  if(!token.trim()) return;
  localStorage.setItem(TOKEN_KEY, token.trim());
  localStorage.removeItem(GIST_KEY);
  syncNow();
});

syncOff.addEventListener("click", () => {
  if(!confirm("Ngắt đồng bộ trên máy này? (Tiến độ trên máy và trên GitHub vẫn giữ nguyên.)")) return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(GIST_KEY);
  clearTimeout(syncTimer);
  setSyncStatus("☁ Đồng bộ GitHub", "Đồng bộ tiến độ giữa các máy qua GitHub Gist");
});

// Rời trang / chuyển app -> đẩy ngay thay đổi còn chờ; quay lại trang -> tải bản mới từ máy khác.
document.addEventListener("visibilitychange", () => {
  if(!syncToken()) return;
  if(document.visibilityState === "hidden"){
    if(syncTimer){
      clearTimeout(syncTimer);
      syncTimer = null;
      syncNow();
    }
  }else{
    syncNow();
  }
});

setSyncStatus("☁ Đồng bộ GitHub");
syncNow();
