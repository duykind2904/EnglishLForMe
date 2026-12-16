function escapeAttr(text){
  return text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function speakBtn(text){
  return `<button class="speak-btn" data-speak="${escapeAttr(text)}" title="Nghe phát âm" aria-label="Nghe phát âm">🔊</button>`;
}

let currentSpeakBtn = null;

// Trên điện thoại (nhất là Android), chỉ đặt utter.lang là chưa đủ: trình duyệt
// vẫn dùng giọng mặc định của máy (tiếng Việt). Phải chọn hẳn 1 giọng tiếng Anh.
const SPEAK_LANG = "en-US";
const SPEAK_LANG_PREFIXES = ["en-us", "en-gb", "en-au", "en"];
// Giọng đọc tự nhiên hay gặp trên iPhone/Mac, Windows, Android -> ưu tiên.
const GOOD_VOICE_NAMES = ["samantha", "ava", "allison", "susan", "zoe", "evan", "nathan", "tom", "daniel", "karen", "serena", "jenny", "aria", "guy"];
// Giọng "vui" của iPhone/Mac (cùng lang en-US nhưng đọc rất khó nghe) -> loại bỏ.
const NOVELTY_VOICE_NAMES = ["albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos", "deranged", "good news", "hysterical", "jester", "junior", "kathy", "organ", "pipe organ", "princess", "ralph", "superstar", "trinoids", "whisper", "wobble", "zarvox", "fred"];
// Giọng Eloquence (iOS 17+): đọc được nhưng giọng máy móc -> chỉ dùng khi không còn giọng nào khác.
const ELOQUENCE_VOICE_NAMES = ["eddy", "flo", "grandma", "grandpa", "reed", "rocko", "sandy", "shelley"];
const VOICE_STORAGE_KEY = "speakVoice:" + SPEAK_LANG;
let speakVoice = null;

function normLang(v){
  return (v.lang || "").toLowerCase().replace(/_/g, "-");
}

function langRank(v){
  const l = normLang(v);
  const i = SPEAK_LANG_PREFIXES.findIndex(p => l === p || l.startsWith(p + "-"));
  return i;
}

function voiceScore(v){
  const name = v.name.toLowerCase();
  let score = 0;
  if(/premium|cao cấp/.test(name)) score += 50;
  if(/enhanced|nâng cao/.test(name)) score += 40;
  if(/natural|online|neural/.test(name)) score += 40;
  if(/siri/.test(name)) score += 30;
  if(/google/.test(name)) score += 30;
  if(GOOD_VOICE_NAMES.some(g => name.includes(g))) score += 20;
  if(ELOQUENCE_VOICE_NAMES.includes(name.replace(/\s*\(.*$/, "").trim())) score -= 30;
  score -= langRank(v) * 5;
  return score;
}

function candidateVoices(){
  return window.speechSynthesis.getVoices()
    .filter(v => langRank(v) >= 0)
    .filter(v => !NOVELTY_VOICE_NAMES.includes(v.name.toLowerCase().replace(/\s*\(.*$/, "").trim()))
    .sort((a, b) => voiceScore(b) - voiceScore(a));
}

function pickVoice(){
  const voices = candidateVoices();
  const saved = localStorage.getItem(VOICE_STORAGE_KEY);
  return voices.find(v => v.voiceURI === saved) || voices[0] || null;
}

// Ô chọn giọng đọc trong header: máy nào giọng tự chọn chưa hay thì chọn tay.
function renderVoiceSelect(){
  const header = document.querySelector(".header");
  if(!header) return;
  const voices = candidateVoices();
  let row = document.getElementById("voiceRow");
  if(voices.length < 2){
    if(row) row.remove();
    return;
  }
  if(!row){
    row = document.createElement("div");
    row.id = "voiceRow";
    row.className = "day-select-row";
    row.innerHTML = `<label for="voicePicker">Giọng đọc:</label><select id="voicePicker"></select>`;
    const dayRow = header.querySelector(".day-select-row");
    dayRow ? dayRow.after(row) : header.prepend(row);
    row.querySelector("select").addEventListener("change", (e) => {
      localStorage.setItem(VOICE_STORAGE_KEY, e.target.value);
      speakVoice = pickVoice();
    });
  }
  const select = row.querySelector("select");
  select.innerHTML = voices.map(v =>
    `<option value="${escapeAttr(v.voiceURI)}">${escapeAttr(v.name)} (${v.lang})</option>`
  ).join("");
  if(speakVoice) select.value = speakVoice.voiceURI;
}

function refreshVoices(){
  speakVoice = pickVoice();
  renderVoiceSelect();
}

if("speechSynthesis" in window){
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

function speak(text, btn){
  if(!("speechSynthesis" in window)){
    alert("Trình duyệt này không hỗ trợ phát âm (Text-to-Speech).");
    return;
  }
  if(!speakVoice) speakVoice = pickVoice();
  // Máy có danh sách giọng nhưng không có giọng tiếng Anh -> báo cách cài thay vì đọc giọng Việt.
  if(!speakVoice && window.speechSynthesis.getVoices().length > 0){
    alert("Máy chưa có giọng đọc tiếng Anh.\n\n" +
      "• Android: Cài đặt > Quản lý chung / Trợ năng > Chuyển văn bản thành giọng nói > Công cụ của Google > Cài đặt dữ liệu giọng nói > tải Tiếng Anh.\n" +
      "• iPhone: Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > tải giọng Tiếng Anh.\n\n" +
      "Nếu đang mở trong Zalo/Facebook, hãy mở bằng Chrome hoặc Safari.");
    return;
  }
  window.speechSynthesis.cancel();
  if(currentSpeakBtn) currentSpeakBtn.classList.remove("playing");

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = speakVoice ? speakVoice.lang : SPEAK_LANG;
  if(speakVoice) utter.voice = speakVoice;
  utter.rate = 0.9;
  utter.onend = () => btn && btn.classList.remove("playing");
  utter.onerror = () => btn && btn.classList.remove("playing");

  if(btn){
    btn.classList.add("playing");
    currentSpeakBtn = btn;
  }
  window.speechSynthesis.speak(utter);
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".speak-btn");
  if(!btn) return;
  speak(btn.dataset.speak, btn);
});

// ---------------- Học 3000 từ vựng ----------------
// Dữ liệu VOCAB nằm ở vocab-data.js (sinh từ file Excel bằng tools/build_vocab.py).

const SIZE_OPTIONS = [10, 50, 100, 500, 1000, 3000];
const LEVEL_KEY = "vocab:level";
const OLD_LEARNED_KEY = "vocab:learned"; // dữ liệu cũ (đã thuộc / chưa thuộc), chỉ dùng để chuyển sang cấp
const LESSON_KEY = "vocab:lesson";

// Mỗi từ có 1 cấp từ 0 đến 5 (0 = chưa thuộc chút nào). Tăng cấp bằng nút +/− ở Flashcard;
// Kiểm tra không bao giờ tăng cấp, chỉ hạ 1 cấp khi trả lời sai. Cấp 5 = đã thuộc.
const MAX_LEVEL = 5;
const ALL_LEVELS = [0, 1, 2, 3, 4, 5];
const levelName = lv => `Cấp ${lv}`;
const levels = loadLevels();
// Thời điểm đổi cấp của từng từ + thời điểm "Bắt đầu lại": dùng để gộp tiến độ giữa các máy (xem sync.js).
const TIME_KEY = "vocab:levelTime";
const RESET_KEY = "vocab:resetAt";
const levelTimes = JSON.parse(localStorage.getItem(TIME_KEY) || "{}");

function loadLevels(){
  const raw = localStorage.getItem(LEVEL_KEY);
  if(raw) return JSON.parse(raw);
  // Lần đầu: từ đã đánh dấu "đã thuộc" trước đây -> cấp 5.
  const obj = {};
  JSON.parse(localStorage.getItem(OLD_LEARNED_KEY) || "[]").forEach(id => obj[id] = MAX_LEVEL);
  localStorage.setItem(LEVEL_KEY, JSON.stringify(obj));
  return obj;
}

function levelOf(id){
  return levels[id] || 0;
}

function setLevel(id, lv){
  lv = Math.max(0, Math.min(MAX_LEVEL, lv));
  // Giữ cả cấp 0 (kèm thời điểm) để khi đồng bộ, việc tụt về 0 vẫn thắng cấp cũ ở máy khác.
  levels[id] = lv;
  levelTimes[id] = Date.now();
  saveLevels();
  renderProgress();
  renderLessonPicker();
  renderFilter();
  if(typeof scheduleSync === "function") scheduleSync();
}

function saveLevels(){
  localStorage.setItem(LEVEL_KEY, JSON.stringify(levels));
  localStorage.setItem(TIME_KEY, JSON.stringify(levelTimes));
}

// Vẽ lại mọi thứ sau khi tiến độ được cập nhật từ máy khác (không làm lại bài kiểm tra đang dở).
function refreshAfterSync(){
  renderProgress();
  renderLessonPicker();
  renderFilter();
  renderList();
  const pos = flashPos;
  startFlash();
  flashPos = Math.min(pos, Math.max(flashWords.length - 1, 0));
  renderFlash();
}

// Số từ mỗi bài (chọn được), mặc định 100.
let LESSON_SIZE = loadOpt("lessonSize", 100);
if(!SIZE_OPTIONS.includes(LESSON_SIZE)) LESSON_SIZE = 100;
let LESSON_COUNT = Math.ceil(VOCAB.length / LESSON_SIZE);
let lessonIndex = Math.min(Number(localStorage.getItem(LESSON_KEY)) || 0, LESSON_COUNT - 1);

// Lưu các tùy chọn (lọc cấp, chế độ flashcard/quiz...) để mở lại trang vẫn giữ nguyên.
function loadOpt(key, fallback){
  const v = localStorage.getItem("vocab:opt:" + key);
  return v === null ? fallback : JSON.parse(v);
}
function saveOpt(key, value){
  localStorage.setItem("vocab:opt:" + key, JSON.stringify(value));
}

function escapeHtml(text){
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function shuffle(arr){
  const a = arr.slice();
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function lessonWords(){
  return VOCAB.slice(lessonIndex * LESSON_SIZE, (lessonIndex + 1) * LESSON_SIZE);
}

// ---------- Bộ lọc cấp (dùng chung cho Danh sách, Flashcard, Kiểm tra) ----------
let levelFilter = loadOpt("levelFilter", ALL_LEVELS);
let allWords = loadOpt("allWords", false); // true: lấy trong cả 3000 từ thay vì bài đang chọn

function scopeWords(){
  return allWords ? VOCAB : lessonWords();
}

function filteredWords(){
  return scopeWords().filter(v => levelFilter.includes(levelOf(v.id)));
}

const filterBar = document.getElementById("levelFilter");

function renderFilter(){
  const counts = ALL_LEVELS.map(() => 0);
  scopeWords().forEach(v => counts[levelOf(v.id)]++);
  filterBar.innerHTML =
    `<span class="vc-filter-label">Cấp:</span>` +
    ALL_LEVELS.map(lv => `<label class="vc-lv lv-${lv}"><input type="checkbox" data-filter-level="${lv}" ${levelFilter.includes(lv) ? "checked" : ""}> ${levelName(lv)} <small>(${counts[lv]})</small></label>`).join("") +
    `<label class="vc-scope"><input type="checkbox" id="allWords" ${allWords ? "checked" : ""}> Cả ${VOCAB.length} từ</label>`;
}

filterBar.addEventListener("change", (e) => {
  if(e.target.id === "allWords"){
    allWords = e.target.checked;
    saveOpt("allWords", allWords);
  }else{
    levelFilter = ALL_LEVELS.filter(lv =>
      filterBar.querySelector(`[data-filter-level="${lv}"]`).checked);
    saveOpt("levelFilter", levelFilter);
  }
  renderFilter();
  reloadLesson();
});

function levelSelect(id){
  const lv = levelOf(id);
  return `<select class="vc-level-select lv-${lv}" data-level-id="${id}" title="Cấp của từ">` +
    ALL_LEVELS.map(l => `<option value="${l}" ${l === lv ? "selected" : ""}>${levelName(l)}</option>`).join("") +
    `</select>`;
}

function meaningHtml(v){
  return v.vi
    ? `<div class="vi">${v.type ? `<span class="vc-type">${escapeHtml(v.type)}</span>` : ""}${escapeHtml(v.vi)}</div>`
    : `<div class="vc-missing">Chưa có nghĩa trong file Excel</div>`;
}

function examplesHtml(v){
  if(!v.ex.length) return "";
  return `<ul class="vc-examples">` +
    v.ex.map(e => `<li><span>${escapeHtml(e)}</span>${speakBtn(e)}</li>`).join("") +
    `</ul>`;
}

// ---------- Header ----------
function renderProgress(){
  let mastered = 0, learning = 0;
  VOCAB.forEach(v => {
    const lv = levelOf(v.id);
    if(lv === MAX_LEVEL) mastered++;
    else if(lv) learning++;
  });
  document.getElementById("progressLabel").textContent =
    `Đã thuộc (cấp ${MAX_LEVEL}): ${mastered} / ${VOCAB.length} từ · Đang học (cấp 1–${MAX_LEVEL - 1}): ${learning} từ`;
  document.getElementById("progressBar").style.width = (mastered / VOCAB.length * 100) + "%";
}

const lessonPicker = document.getElementById("lessonPicker");

function renderLessonPicker(){
  let html = "";
  for(let i = 0; i < LESSON_COUNT; i++){
    const words = VOCAB.slice(i * LESSON_SIZE, (i + 1) * LESSON_SIZE);
    const done = words.filter(w => levelOf(w.id) === MAX_LEVEL).length;
    const mark = done === words.length ? " ✓" : done ? ` (${done}/${words.length})` : "";
    html += `<option value="${i}">Bài ${i + 1}: ${escapeHtml(words[0].w)} – ${escapeHtml(words[words.length - 1].w)}${mark}</option>`;
  }
  lessonPicker.innerHTML = html;
  lessonPicker.value = lessonIndex;
}

function reloadLesson(){
  listShown = LIST_LIMIT;
  renderList();
  startFlash();
  startQuiz();
}

lessonPicker.addEventListener("change", () => {
  lessonIndex = Number(lessonPicker.value);
  localStorage.setItem(LESSON_KEY, lessonIndex);
  listSearch = "";
  renderFilter();
  reloadLesson();
});

const sizePicker = document.getElementById("sizePicker");
sizePicker.innerHTML = SIZE_OPTIONS.map(n =>
  `<option value="${n}">${n >= VOCAB.length ? `Tất cả (${VOCAB.length} từ)` : `${n} từ`}</option>`
).join("");
sizePicker.value = LESSON_SIZE;

sizePicker.addEventListener("change", () => {
  // Giữ vị trí đang học: bài mới là bài chứa từ đầu tiên của bài cũ.
  const firstWord = lessonIndex * LESSON_SIZE;
  LESSON_SIZE = Number(sizePicker.value);
  LESSON_COUNT = Math.ceil(VOCAB.length / LESSON_SIZE);
  lessonIndex = Math.floor(firstWord / LESSON_SIZE);
  saveOpt("lessonSize", LESSON_SIZE);
  localStorage.setItem(LESSON_KEY, lessonIndex);
  listSearch = "";
  renderLessonPicker();
  renderFilter();
  reloadLesson();
});

// ---------- Tab Danh sách ----------
const LIST_LIMIT = 200;
let listShown = LIST_LIMIT; // bài lớn (500+ từ): hiện dần từng đợt để trang không bị nặng
let listSearch = "";

function renderList(){
  const panel = document.getElementById("panel-list");
  const q = listSearch.trim().toLowerCase();
  // Có từ khóa -> tìm trong cả 3000 từ; không có -> theo phạm vi đang chọn. Luôn lọc theo cấp.
  const words = q
    ? VOCAB.filter(v => (v.w.toLowerCase().includes(q) || v.vi.toLowerCase().includes(q)) && levelFilter.includes(levelOf(v.id)))
    : filteredWords();

  panel.innerHTML = `<div class="card vc-toolbar">
      <input type="search" id="vocabSearch" placeholder="Tìm trong cả 3000 từ (Anh hoặc Việt)..." value="${escapeHtml(listSearch)}">
    </div>
    <div class="card">
      <p class="vc-note">${q ? "Tìm thấy" : "Có"} ${words.length} từ.</p>
      ${words.length ? words.slice(0, q ? LIST_LIMIT : listShown).map(v => `
        <div class="sentence-block lv-${levelOf(v.id)}">
          <div class="vc-word-head">
            <div class="en-row">
              <span class="vc-no">${v.id}</span>
              <div class="en">${escapeHtml(v.w)}</div>
              ${speakBtn(v.w)}
            </div>
            ${levelSelect(v.id)}
          </div>
          ${v.ipa ? `<div class="phonetic">${escapeHtml(v.ipa)}</div>` : ""}
          ${meaningHtml(v)}
          ${examplesHtml(v)}
        </div>`).join("") : `<div class="empty">Không có từ nào ở cấp đã chọn.</div>`}
      ${q && words.length > LIST_LIMIT ? `<p class="vc-note">Chỉ hiện ${LIST_LIMIT} kết quả đầu tiên, hãy gõ cụ thể hơn.</p>` : ""}
      ${!q && words.length > listShown ? `<div class="vc-nav"><button class="vc-btn" id="listMore">Hiện thêm (còn ${words.length - listShown} từ)</button></div>` : ""}
    </div>`;

  const search = document.getElementById("vocabSearch");
  search.addEventListener("input", () => {
    listSearch = search.value;
    renderList();
    const s = document.getElementById("vocabSearch");
    s.focus();
    s.setSelectionRange(s.value.length, s.value.length);
  });
  const more = document.getElementById("listMore");
  if(more) more.addEventListener("click", () => {
    const y = window.scrollY;
    listShown += LIST_LIMIT;
    renderList();
    window.scrollTo(0, y);
  });
}

// ---------- Tab Flashcard ----------
let flashWords = [];
let flashPos = 0;
let flashFlipped = false;
let flashMode = loadOpt("flashMode", "en-vi"); // en-vi: mặt trước là từ tiếng Anh; vi-en: mặt trước là nghĩa tiếng Việt

function startFlash(shuffled){
  flashWords = filteredWords();
  // Việt → Anh cần có nghĩa để hiện ở mặt trước.
  if(flashMode === "vi-en") flashWords = flashWords.filter(v => v.vi);
  if(shuffled) flashWords = shuffle(flashWords);
  flashPos = 0;
  flashFlipped = false;
  renderFlash();
}

function renderFlash(){
  const panel = document.getElementById("panel-flash");
  const v = flashWords[flashPos];
  const options = `<div class="card vc-toolbar">
      <label><input type="radio" name="flashMode" value="en-vi" ${flashMode === "en-vi" ? "checked" : ""}> Anh → Việt</label>
      <label><input type="radio" name="flashMode" value="vi-en" ${flashMode === "vi-en" ? "checked" : ""}> Việt → Anh</label>
      <button class="vc-btn" id="flashShuffle">🔀 Trộn thẻ</button>
    </div>`;

  if(!v){
    panel.innerHTML = options + `<div class="card empty">Không có từ nào ở cấp đã chọn.</div>`;
  }else{
    const wordHtml = `<div class="vc-big-word">${escapeHtml(v.w)} ${speakBtn(v.w)}</div>
        ${v.ipa ? `<div class="phonetic">${escapeHtml(v.ipa)}</div>` : ""}`;
    const front = flashMode === "en-vi"
      ? wordHtml
      : `<div class="vc-big-word vc-quiz-vi">${escapeHtml(v.vi)}</div>
         ${v.type ? `<div class="phonetic">${escapeHtml(v.type)}</div>` : ""}`;
    const back = flashMode === "en-vi"
      ? `${meaningHtml(v)}${examplesHtml(v)}`
      : `${wordHtml}${examplesHtml(v)}`;
    panel.innerHTML = options + `
      <div class="card vc-flashcard" id="flashCard">
        <div class="vc-count">${flashPos + 1} / ${flashWords.length}</div>
        ${front}
        ${flashFlipped
          ? `<div class="vc-flash-back">${back}</div>`
          : `<div class="vc-flash-hint">Bấm vào thẻ (hoặc phím cách) để xem ${flashMode === "en-vi" ? "nghĩa" : "từ tiếng Anh"}</div>`}
      </div>
      <div class="vc-nav">
        <button class="vc-btn" id="flashPrev" ${flashPos === 0 ? "disabled" : ""}>← Trước</button>
        <span class="vc-level-step">
          <button class="vc-btn vc-step-btn" data-step="-1" ${levelOf(v.id) === 0 ? "disabled" : ""} title="Hạ 1 cấp (phím -)" aria-label="Hạ 1 cấp">−</button>
          ${levelSelect(v.id)}
          <button class="vc-btn vc-step-btn" data-step="1" ${levelOf(v.id) === MAX_LEVEL ? "disabled" : ""} title="Tăng 1 cấp (phím +)" aria-label="Tăng 1 cấp">+</button>
        </span>
        <button class="vc-btn" id="flashNext" ${flashPos === flashWords.length - 1 ? "disabled" : ""}>Sau →</button>
      </div>`;

    document.getElementById("flashCard").addEventListener("click", (e) => {
      if(e.target.closest(".speak-btn")) return;
      flipFlash();
    });
    panel.querySelectorAll("[data-step]").forEach(b =>
      b.addEventListener("click", () => stepFlashLevel(Number(b.dataset.step))));
    document.getElementById("flashPrev").addEventListener("click", () => moveFlash(-1));
    document.getElementById("flashNext").addEventListener("click", () => moveFlash(1));
  }

  document.getElementById("flashShuffle").addEventListener("click", () => startFlash(true));
  panel.querySelectorAll("input[name=flashMode]").forEach(r => r.addEventListener("change", () => {
    flashMode = r.value;
    saveOpt("flashMode", flashMode);
    startFlash();
  }));
}

function flipFlash(){
  flashFlipped = !flashFlipped;
  renderFlash();
}

function moveFlash(step){
  const next = flashPos + step;
  if(next < 0 || next >= flashWords.length) return;
  flashPos = next;
  flashFlipped = false;
  renderFlash();
}

// Nút +/− ở Flashcard: đổi cấp thẻ đang xem. Thẻ vẫn ở lại màn hình (dù ra khỏi bộ lọc cấp)
// để bấm liền nhiều lần được; bộ thẻ được lọc lại khi đổi bộ lọc / trộn thẻ.
function stepFlashLevel(step){
  const v = flashWords[flashPos];
  if(!v) return;
  const lv = levelOf(v.id);
  const next = Math.max(0, Math.min(MAX_LEVEL, lv + step));
  if(next === lv) return;
  setLevel(v.id, next);
  renderList();
  renderFlash();
}

document.addEventListener("keydown", (e) => {
  if(!document.getElementById("panel-flash").classList.contains("active")) return;
  if(e.target.matches("input, select, textarea, button")) return;
  if(e.key === "ArrowLeft") moveFlash(-1);
  else if(e.key === "ArrowRight") moveFlash(1);
  else if(e.key === "+" || e.key === "=") stepFlashLevel(1);
  else if(e.key === "-") stepFlashLevel(-1);
  else if(e.key === " "){
    e.preventDefault();
    flipFlash();
  }
});

// ---------- Tab Kiểm tra ----------
// Chỉ kiểm tra được những từ đã có nghĩa tiếng Việt.
const WITH_MEANING = VOCAB.filter(v => v.vi);
let quizMode = loadOpt("quizMode", "en-vi"); // en-vi: nhìn từ chọn nghĩa; vi-en: nhìn nghĩa chọn từ
let quiz = null;

// Lấy ngẫu nhiên 3 đáp án sai (bốc thăm thay vì trộn cả 3000 từ cho mỗi câu -> bài 3000 từ vẫn nhanh).
function pickDistractors(v){
  const picked = [];
  while(picked.length < 3){
    const o = WITH_MEANING[Math.floor(Math.random() * WITH_MEANING.length)];
    if(o.id === v.id || o.vi === v.vi || o.w === v.w || picked.includes(o)) continue;
    picked.push(o);
  }
  return picked;
}

function startQuiz(){
  const words = shuffle(filteredWords().filter(v => v.vi));
  quiz = {
    questions: words.map(v => ({
      word: v,
      options: shuffle([v, ...pickDistractors(v)])
    })),
    pos: 0,
    score: 0,
    answered: null,
    change: null, // [cấp cũ, cấp mới] của câu vừa trả lời
    down: 0
  };
  renderQuiz();
}

function lvBadge(lv){
  return `<span class="vc-lv-badge lv-${lv}">${levelName(lv)}</span>`;
}

function renderQuiz(){
  const panel = document.getElementById("panel-quiz");
  const modeBar = `<div class="card vc-toolbar">
      <label><input type="radio" name="quizMode" value="en-vi" ${quizMode === "en-vi" ? "checked" : ""}> Anh → Việt</label>
      <label><input type="radio" name="quizMode" value="vi-en" ${quizMode === "vi-en" ? "checked" : ""}> Việt → Anh</label>
      <button class="vc-btn" id="quizRestart">↻ Làm lại</button>
    </div>`;

  if(!quiz.questions.length){
    panel.innerHTML = modeBar + `<div class="card empty">Không có từ nào (có nghĩa tiếng Việt) ở cấp đã chọn để kiểm tra.</div>`;
  }else if(quiz.pos >= quiz.questions.length){
    const perfect = quiz.score === quiz.questions.length;
    panel.innerHTML = modeBar + `<div class="card empty vc-quiz-result">
        Kết quả: <b>${quiz.score} / ${quiz.questions.length}</b> câu đúng${perfect ? "<br>Xuất sắc! 🎉" : ""}
        <br><small>Xuống cấp ${quiz.down} từ · Trả lời đúng không tự tăng cấp, tăng bằng nút + ở Flashcard</small>
      </div>`;
  }else{
    const q = quiz.questions[quiz.pos];
    const lvNow = levelOf(q.word.id);
    const asked = quizMode === "en-vi"
      ? `<div class="vc-big-word">${escapeHtml(q.word.w)} ${speakBtn(q.word.w)}</div>
         ${q.word.ipa ? `<div class="phonetic">${escapeHtml(q.word.ipa)}</div>` : ""}`
      : `<div class="vc-big-word vc-quiz-vi">${escapeHtml(q.word.vi)}</div>
         ${q.word.type ? `<div class="phonetic">${escapeHtml(q.word.type)}</div>` : ""}`;
    const levelHtml = !quiz.change ? lvBadge(lvNow)
      : quiz.change[0] === quiz.change[1] ? `${lvBadge(lvNow)} (giữ nguyên)`
      : `${lvBadge(quiz.change[0])} → ${lvBadge(quiz.change[1])}`;

    panel.innerHTML = modeBar + `<div class="card">
        <div class="vc-count">Câu ${quiz.pos + 1} / ${quiz.questions.length} · Đúng ${quiz.score} · ${levelHtml}</div>
        ${asked}
        <div class="vc-options">
          ${q.options.map(o => {
            let cls = "vc-option";
            if(quiz.answered !== null){
              if(o.id === q.word.id) cls += " correct";
              else if(o.id === quiz.answered) cls += " wrong";
            }
            return `<button class="${cls}" data-answer="${o.id}" ${quiz.answered !== null ? "disabled" : ""}>${escapeHtml(quizMode === "en-vi" ? o.vi : o.w)}</button>`;
          }).join("")}
        </div>
        <div class="vc-nav">
          ${quiz.answered === null
            ? `<button class="vc-btn" id="quizDontKnow" title="Không chắc thì bấm đây thay vì đoán bừa (tính như trả lời sai)">🤷 Không biết</button>`
            : `<button class="vc-btn primary" id="quizNext">Câu tiếp →</button>`}
        </div>
      </div>`;

    // answerId = -1: bấm "Không biết" -> tính như sai, chỉ hiện đáp án đúng.
    const answer = (answerId) => {
      quiz.answered = answerId;
      const correct = answerId === q.word.id;
      // Đúng: giữ nguyên cấp (muốn tăng thì bấm + ở Flashcard). Sai / Không biết: xuống 1 cấp (thấp nhất là cấp 0).
      const newLv = correct ? lvNow : Math.max(0, lvNow - 1);
      if(correct) quiz.score++;
      if(newLv < lvNow) quiz.down++;
      quiz.change = [lvNow, newLv];
      if(newLv !== lvNow){
        setLevel(q.word.id, newLv);
        renderList();
        renderFlash();
      }
      if(quizMode === "vi-en") speak(q.word.w);
      renderQuiz();
    };
    panel.querySelectorAll("[data-answer]").forEach(b =>
      b.addEventListener("click", () => answer(Number(b.dataset.answer))));
    const dontKnow = document.getElementById("quizDontKnow");
    if(dontKnow) dontKnow.addEventListener("click", () => answer(-1));
    const next = document.getElementById("quizNext");
    if(next) next.addEventListener("click", () => {
      quiz.pos++;
      quiz.answered = null;
      quiz.change = null;
      renderQuiz();
    });
  }

  panel.querySelectorAll("input[name=quizMode]").forEach(r => r.addEventListener("change", () => {
    quizMode = r.value;
    saveOpt("quizMode", quizMode);
    startQuiz();
  }));
  document.getElementById("quizRestart").addEventListener("click", startQuiz);
}

// ---------- Chung ----------
// Bắt đầu lại: đưa tất cả các từ về cấp 0 (xoá cả dữ liệu "đã thuộc" cũ để không bị chuyển lại thành cấp 5).
document.getElementById("resetLevels").addEventListener("click", () => {
  const studied = Object.values(levels).filter(Boolean).length;
  if(!studied){
    alert("Chưa có từ nào được học, không cần bắt đầu lại.");
    return;
  }
  if(!confirm(`Xoá cấp của ${studied} từ đã học và bắt đầu lại từ đầu?
Không hoàn tác được.`)) return;
  Object.keys(levels).forEach(id => delete levels[id]);
  Object.keys(levelTimes).forEach(id => delete levelTimes[id]);
  saveLevels();
  localStorage.setItem(RESET_KEY, Date.now());
  localStorage.removeItem(OLD_LEARNED_KEY);
  renderProgress();
  renderLessonPicker();
  renderFilter();
  reloadLesson();
  if(typeof scheduleSync === "function") scheduleSync();
});

// Đổi cấp bằng tay (ô chọn cấp trong Danh sách / Flashcard).
document.addEventListener("change", (e) => {
  const sel = e.target.closest("[data-level-id]");
  if(!sel) return;
  setLevel(Number(sel.dataset.levelId), Number(sel.value));
  renderList();
  // Từ có thể rơi ra khỏi bộ lọc: giữ nguyên vị trí, thẻ kế tiếp trượt vào chỗ cũ.
  const pos = flashPos;
  startFlash();
  flashPos = Math.min(pos, Math.max(flashWords.length - 1, 0));
  renderFlash();
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("panel-" + btn.dataset.tab).classList.add("active");
  });
});

renderProgress();
renderLessonPicker();
renderFilter();
renderList();
startFlash();
startQuiz();
