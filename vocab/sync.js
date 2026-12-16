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
const SYNC_DELAY = 30000; // đổi cấp xong, gom thay đổi trong 30 giây rồi mới đẩy lên Gist 1 lần
let syncTimer = null;
let retryTimer = null;  // thử lại sau khi GitHub tạm chặn vì gọi quá nhiều
let syncing = null;     // Promise của lượt đồng bộ đang chạy
let syncAgain = false;  // có thay đổi mới trong lúc đang đồng bộ -> chạy thêm 1 lượt
let lastSyncAt = 0;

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
    let message = "";
    try { message = (await res.json()).message || ""; } catch(e){}
    const err = new Error(`GitHub ${res.status}${message ? ": " + message : ""}`);
    err.status = res.status;
    err.ghMessage = message;
    // GitHub trả 403/429 khi gọi quá dày (giới hạn tần suất) — không phải lỗi quyền.
    const retryAfter = Number(res.headers.get("retry-after")) || 0;
    const resetAt = Number(res.headers.get("x-ratelimit-reset")) || 0;
    if((res.status === 403 || res.status === 429) &&
       (retryAfter || res.headers.get("x-ratelimit-remaining") === "0" || /rate limit|abuse/i.test(message))){
      err.rateLimited = true;
      err.retryAfter = retryAfter || (resetAt ? Math.max(resetAt - Date.now() / 1000, 0) : 0) || 60;
    }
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
  clearTimeout(syncTimer);
  syncTimer = null;
  clearTimeout(retryTimer);
  retryTimer = null;
  setSyncStatus("☁ Đang đồng bộ…");
  syncing = syncOnce()
    .then(() => {
      lastSyncAt = Date.now();
      const time = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
      setSyncStatus(`☁ Đã đồng bộ ${time}`, "Bấm để đồng bộ ngay");
    })
    .catch(e => {
      console.error(e);
      const detail = e.ghMessage ? `\nGitHub báo: ${e.ghMessage}` : "";
      if(e.rateLimited){
        // Tiến độ vẫn lưu trên máy; tự đẩy lên khi GitHub cho gọi lại.
        const wait = Math.min(Math.ceil(e.retryAfter), 3600);
        setSyncStatus(`⏳ GitHub tạm giới hạn, thử lại sau ${wait < 120 ? wait + " giây" : Math.ceil(wait / 60) + " phút"}`,
          "Gọi GitHub quá dày nên bị tạm chặn. Tiến độ vẫn lưu trên máy, sẽ tự đồng bộ lại." + detail);
        retryTimer = setTimeout(() => { retryTimer = null; syncNow(); }, wait * 1000);
      }
      else if(e.status === 401) setSyncStatus("⚠ Token sai/hết hạn", "Token không dùng được. Bấm ✕ để ngắt rồi kết nối lại bằng token mới." + detail);
      // Token thiếu quyền gist: GitHub trả 404 (token classic) hoặc 403 (token fine-grained) thay vì 401.
      else if(e.status === 403 || e.status === 404) setSyncStatus(`⚠ Token thiếu quyền gist (${e.status})`, "Bấm ✕ để ngắt, tạo token mới có tích quyền \"gist\" rồi kết nối lại." + detail);
      else setSyncStatus(`⚠ Lỗi đồng bộ (${e.status || e.message})`, "Không kết nối được GitHub (mất mạng?). Bấm để thử lại." + detail);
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

// Gọi từ vocab.js mỗi khi đổi cấp: lần đổi đầu tiên hẹn giờ, mọi thay đổi trong 30 giây đó
// được gom vào 1 lần lưu (không dời giờ, nên học liên tục vẫn lưu đều mỗi 30 giây).
function scheduleSync(){
  if(!syncToken() || syncTimer || retryTimer) return;
  syncTimer = setTimeout(() => { syncTimer = null; syncNow(); }, SYNC_DELAY);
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
  clearTimeout(retryTimer);
  syncTimer = retryTimer = null;
  setSyncStatus("☁ Đồng bộ GitHub", "Đồng bộ tiến độ giữa các máy qua GitHub Gist");
});

// Rời trang / chuyển app -> đẩy ngay thay đổi còn chờ; quay lại trang -> tải bản mới từ máy khác.
document.addEventListener("visibilitychange", () => {
  if(!syncToken()) return;
  if(document.visibilityState === "hidden"){
    if(syncTimer) syncNow();
  }else if(!retryTimer && Date.now() - lastSyncAt > SYNC_DELAY){
    // Chuyển tab qua lại liên tục thì không tải lại mỗi lần — chỉ khi đã quá 30 giây.
    syncNow();
  }
});

setSyncStatus("☁ Đồng bộ GitHub");
syncNow();
