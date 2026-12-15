// Trang chủ: bài hôm nay + lộ trình học theo tuần.
// Dữ liệu lấy trực tiếp từ english/lessons.js (LESSONS) và chinese/lessons-chinese.js (CHINESE_LESSONS),
// nên thêm bài mới vào các file đó là trang chủ tự hiện ra.
//
// Giai đoạn (phases): mỗi giai đoạn bắt đầu từ `from` và kéo dài tới ngay trước giai đoạn kế tiếp.
// Khi bắt đầu một giai đoạn mới, chỉ cần thêm 1 phần tử vào `phases`.
const COURSES = [
  {
    id: "en",
    flag: "🇬🇧",
    name: "Tiếng Anh",
    href: "english/english.html",
    lessons: typeof LESSONS !== "undefined" ? LESSONS : [],
    phases: [
      { from: "2026-11-30", title: "Nền tảng: Đời sống & Công sở", level: "A2" },
      { from: "2026-12-21", title: "Giai đoạn 1: Giao tiếp cho Dev", level: "B1" }
    ]
  },
  {
    id: "zh",
    flag: "🇨🇳",
    name: "Tiếng Trung",
    href: "chinese/chinese.html",
    lessons: typeof CHINESE_LESSONS !== "undefined" ? CHINESE_LESSONS : [],
    phases: [
      { from: "2026-11-30", title: "Nền tảng: Giao tiếp hằng ngày", level: "HSK 1–2" }
    ]
  }
];

const VOCAB_TOTAL = 3000;
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const WEEKDAYS_LONG = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

function parseISODate(iso){ return new Date(iso + "T00:00:00"); }
function toISODate(d){
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function shortDate(iso){
  const d = parseISODate(iso);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function daysBetween(a, b){ return Math.round((parseISODate(b) - parseISODate(a)) / DAY_MS); }
function escapeHtml(s){
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
// "Họp hành (Meetings)" -> { vi: "Họp hành", en: "Meetings" }
function splitTopic(topic){
  const m = topic.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
  return m ? { vi: m[1], en: m[2] } : { vi: topic, en: "" };
}
function isReview(topic){ return /^(Ôn|Tổng ôn)/i.test(topic); }
function lessonUrl(course, date){ return `${course.href}?date=${date}`; }

const todayISO = toISODate(new Date());
const today = parseISODate(todayISO);
document.getElementById("todayLabel").textContent =
  `${WEEKDAYS_LONG[today.getDay()]}, ${shortDate(todayISO)}/${today.getFullYear()}`;

// Gom bài theo giai đoạn, mỗi giai đoạn chia theo tuần (7 ngày tính từ ngày bắt đầu giai đoạn).
function buildPhases(course){
  const sorted = [...course.lessons].sort((a, b) => a.date.localeCompare(b.date));
  const phases = course.phases.map((p, i) => {
    const next = course.phases[i + 1];
    const lessons = sorted.filter(l => l.date >= p.from && (!next || l.date < next.from));
    return { ...p, lessons };
  }).filter(p => p.lessons.length);

  phases.forEach(p => {
    p.to = p.lessons[p.lessons.length - 1].date;
    p.weeks = [];
    p.lessons.forEach(l => {
      const w = Math.floor(daysBetween(p.from, l.date) / 7);
      (p.weeks[w] = p.weeks[w] || []).push(l);
    });
    p.weeks = p.weeks.filter(Boolean);
    if(todayISO < p.from) p.status = "upcoming";
    else if(todayISO > p.to) p.status = "done";
    else p.status = "active";
  });
  return { sorted, phases };
}

const DATA = COURSES.map(c => ({ course: c, ...buildPhases(c) }));

// ---------------- Bài hôm nay ----------------
function courseCard({ course, sorted, phases }){
  if(!sorted.length) return "";
  const idx = sorted.findIndex(l => l.date === todayISO);
  const lesson = idx >= 0 ? sorted[idx] : null;
  const phase = phases.find(p => todayISO >= p.from && todayISO <= p.to);
  const upcomingPhase = phases.find(p => p.status === "upcoming");

  let body, link, cta;
  if(lesson){
    const t = splitTopic(lesson.topic);
    const doneInPhase = phase.lessons.findIndex(l => l.date === todayISO);
    const pct = Math.round(doneInPhase / phase.lessons.length * 100);
    body = `
      <div class="hc-phase">${escapeHtml(phase.title)} · ${escapeHtml(phase.level)}</div>
      <div class="hc-topic">${escapeHtml(t.vi)}</div>
      ${t.en ? `<div class="hc-topic-en">${escapeHtml(t.en)}</div>` : ""}
      <div class="hc-progress"><div class="hc-progress-bar" style="width:${pct}%"></div></div>
      <div class="hc-meta">Bài ${doneInPhase + 1}/${phase.lessons.length} của giai đoạn</div>`;
    link = lessonUrl(course, todayISO);
    cta = "Học bài hôm nay →";
  } else {
    const nextLesson = sorted.find(l => l.date > todayISO);
    if(nextLesson){
      const t = splitTopic(nextLesson.topic);
      const n = daysBetween(todayISO, nextLesson.date);
      body = `
        <div class="hc-phase">Hôm nay chưa có bài · bài tiếp theo sau ${n} ngày (${shortDate(nextLesson.date)})</div>
        <div class="hc-topic">${escapeHtml(t.vi)}</div>
        ${t.en ? `<div class="hc-topic-en">${escapeHtml(t.en)}</div>` : ""}`;
      link = lessonUrl(course, nextLesson.date);
      cta = "Xem trước →";
    } else {
      const last = sorted[sorted.length - 1];
      body = `
        <div class="hc-phase">Đã học hết ${sorted.length} bài 🎉</div>
        <div class="hc-topic">Ôn lại bài cuối: ${escapeHtml(splitTopic(last.topic).vi)}</div>`;
      link = lessonUrl(course, last.date);
      cta = "Ôn lại →";
    }
  }

  // Báo trước giai đoạn mới sắp bắt đầu.
  const notice = upcomingPhase && upcomingPhase !== phase ? `
    <a class="hc-notice" href="${lessonUrl(course, upcomingPhase.from)}">
      <span class="badge badge-new">Mới</span>
      <span><b>${escapeHtml(upcomingPhase.title)}</b> (${escapeHtml(upcomingPhase.level)}) — ${upcomingPhase.lessons.length} bài,
      bắt đầu ${shortDate(upcomingPhase.from)} (còn ${daysBetween(todayISO, upcomingPhase.from)} ngày)</span>
    </a>` : "";

  return `
    <div class="home-card">
      <div class="hc-head"><span class="hc-flag">${course.flag}</span><span class="hc-name">${course.name}</span></div>
      ${body}
      <a class="hc-btn" href="${link}">${cta}</a>
      ${notice}
    </div>`;
}

function vocabCard(){
  // Cấp 5 = đã thuộc (xem vocab/vocab.js). Chưa có dữ liệu cấp thì dùng danh sách "đã thuộc" cũ.
  let learned = 0;
  try {
    const levels = localStorage.getItem("vocab:level");
    learned = levels
      ? Object.values(JSON.parse(levels)).filter(lv => lv === 5).length
      : JSON.parse(localStorage.getItem("vocab:learned") || "[]").length;
  } catch(e){}
  const pct = Math.round(learned / VOCAB_TOTAL * 100);
  return `
    <div class="home-card">
      <div class="hc-head"><span class="hc-flag">📚</span><span class="hc-name">3000 Từ Vựng Tiếng Anh</span></div>
      <div class="hc-phase">Danh sách · Flashcard · Trắc nghiệm</div>
      <div class="hc-topic">Đã thuộc ${learned.toLocaleString("vi-VN")} / ${VOCAB_TOTAL.toLocaleString("vi-VN")} từ</div>
      <div class="hc-progress"><div class="hc-progress-bar green" style="width:${pct}%"></div></div>
      <div class="hc-meta">${pct}% hoàn thành</div>
      <a class="hc-btn" href="vocab/vocab.html">${learned ? "Học tiếp →" : "Bắt đầu →"}</a>
    </div>`;
}

document.getElementById("todayGrid").innerHTML = DATA.map(courseCard).join("") + vocabCard();

// ---------------- Lộ trình ----------------
const COURSE_KEY = "home:course";
let currentCourse = localStorage.getItem(COURSE_KEY);
if(!DATA.some(d => d.course.id === currentCourse)) currentCourse = DATA[0].course.id;

function phaseStatusBadge(p){
  if(p.status === "active") return `<span class="badge badge-active">Đang học</span>`;
  if(p.status === "done") return `<span class="badge badge-done">Đã xong</span>`;
  return `<span class="badge badge-new">Mới · còn ${daysBetween(todayISO, p.from)} ngày</span>`;
}

function renderRoadmap(){
  const { course, phases } = DATA.find(d => d.course.id === currentCourse);

  document.getElementById("courseSwitch").innerHTML = DATA.map(d => `
    <button class="${d.course.id === currentCourse ? "active" : ""}" data-course="${d.course.id}">
      ${d.course.flag} ${d.course.name}
    </button>`).join("");

  // Mở sẵn tuần đang học và tuần đầu của giai đoạn sắp tới.
  const firstUpcoming = phases.find(p => p.status === "upcoming");

  document.getElementById("roadmap").innerHTML = [...phases].reverse().map(p => `
    <div class="phase phase-${p.status}">
      <div class="phase-head">
        <div>
          <div class="phase-title">${escapeHtml(p.title)} <span class="phase-level">${escapeHtml(p.level)}</span></div>
          <div class="phase-meta">${shortDate(p.from)} → ${shortDate(p.to)} · ${p.lessons.length} bài · ${p.weeks.length} tuần</div>
        </div>
        ${phaseStatusBadge(p)}
      </div>
      ${p.weeks.map((week, wi) => {
        const wFrom = week[0].date, wTo = week[week.length - 1].date;
        const isCurrent = todayISO >= wFrom && todayISO <= wTo;
        const open = isCurrent || (p === firstUpcoming && wi === 0);
        const allPast = wTo < todayISO;
        return `
        <details class="week${isCurrent ? " week-current" : ""}"${open ? " open" : ""}>
          <summary>
            <span class="week-name">Tuần ${wi + 1}</span>
            <span class="week-range">${shortDate(wFrom)} – ${shortDate(wTo)}</span>
            ${isCurrent ? `<span class="badge badge-active">Tuần này</span>` : allPast ? `<span class="week-check">✓</span>` : ""}
          </summary>
          <div class="week-list">
            ${week.map(l => {
              const t = splitTopic(l.topic);
              const d = parseISODate(l.date);
              const cls = l.date === todayISO ? "today" : l.date < todayISO ? "past" : "";
              return `
              <a class="lesson-row ${cls}" href="${lessonUrl(course, l.date)}">
                <span class="lr-date"><b>${WEEKDAYS[d.getDay()]}</b>${shortDate(l.date)}</span>
                <span class="lr-topic">
                  <span class="lr-vi">${escapeHtml(t.vi)}${isReview(l.topic) ? ` <span class="tag-review">Ôn tập</span>` : ""}${l.date === todayISO ? ` <span class="badge badge-active">Hôm nay</span>` : ""}</span>
                  ${t.en ? `<span class="lr-en">${escapeHtml(t.en)}</span>` : ""}
                </span>
                <span class="lr-go">›</span>
              </a>`;
            }).join("")}
          </div>
        </details>`;
      }).join("")}
    </div>`).join("");
}

document.getElementById("courseSwitch").addEventListener("click", e => {
  const btn = e.target.closest("button[data-course]");
  if(!btn) return;
  currentCourse = btn.dataset.course;
  localStorage.setItem(COURSE_KEY, currentCourse);
  renderRoadmap();
});

renderRoadmap();
