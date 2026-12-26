(function () {
  const STORAGE_KEY = 'se_quiz_studio_v1';
  const BANK = window.SE_BANK;

  // ==================== Helpers ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeAnswer(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/[（]/g, '(')
      .replace(/[）]/g, ')')
      .replace(/[／]/g, '/')
      .replace(/[、，,；;。.\s]+/g, '');
  }

  function gradeFill(question, values) {
    return question.blanks.map((blank, idx) => {
      const userNorm = normalizeAnswer(values[idx] || '');
      if (!userNorm) return false;
      const accepted = (blank.accept || [blank.answer]).map(normalizeAnswer);
      return accepted.includes(userNorm);
    });
  }

  function gradeChoice(question, selectedKeys) {
    const expected = [...question.answer].sort().join('');
    const actual = [...new Set(selectedKeys)].sort().join('');
    return expected === actual;
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // ==================== Persistent State ====================
  function defaultProgress() {
    return {
      // id -> { status: 'correct'|'wrong', userValue, wrongCount, updatedAt }
      objective: {},
      bookmarks: {},
      // id -> { rating: 'hard'|'fuzzy'|'mastered', draft: '' }
      shortAnswers: {},
      // caseId -> { 0: true, ... }
      caseChecks: {}
    };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultProgress(), parsed);
    } catch {
      return defaultProgress();
    }
  }

  const state = {
    view: 'overview',
    progress: loadProgress(),
    // Objective workspace
    quizMode: 'practice', // 'practice' | 'exam' | 'study'
    filterChapter: 'all',
    filterType: 'all',
    filterStatus: 'all',
    shuffled: false,
    queue: [],
    currentIndex: 0,
    stageDir: 'none',
    draftSelection: {}, // id -> array of keys or blank strings for current session
    revealedPractice: {}, // id -> boolean (submitted in current session)
    // Exam session
    examActive: false,
    examSubmitted: false,
    examStartedAt: 0,
    examElapsedSec: 0,
    examTimerId: null,
    examAnswers: {}, // id -> array of keys or blank strings
    // Short answer workspace
    saSearch: '',
    saFilter: 'all', // 'all' | 'unrated' | 'hard' | 'fuzzy' | 'mastered'
    saClozeMode: false,
    saExpanded: {},
    saRevealedCloze: {}, // `${id}-${idx}` -> true
    // Case studio workspace
    activeCaseId: 'case-property',
    activeDiagramTab: 'usecase', // 'usecase'|'swimlane'|'dfd'|'er'|'schema'|'hipo'
    dfdLevel: 0,
    schemaMasked: false,
    caseGuideOpen: {},
    // Notebook tab
    notebookTab: 'wrong' // 'wrong' | 'bookmarks' | 'short-review'
  };

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch {
      // Storage quota fallback: keep state in memory
    }
    updateNavBadges();
  }

  // ==================== Toast & Modals ====================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast-pill');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2200);
  }

  function closeAllOverlays() {
    document.getElementById('backdrop').classList.remove('is-open');
    document.getElementById('sheet-drawer').classList.remove('is-open');
    document.getElementById('help-modal').classList.remove('is-open');
    document.getElementById('exam-modal').classList.remove('is-open');
  }

  function openSheetDrawer() {
    if (state.queue.length === 0) rebuildQueue(false);
    renderSheetDrawer();
    document.getElementById('backdrop').classList.add('is-open');
    document.getElementById('sheet-drawer').classList.add('is-open');
  }

  function openHelpModal() {
    document.getElementById('backdrop').classList.add('is-open');
    document.getElementById('help-modal').classList.add('is-open');
  }

  // ==================== Apple Sliding Segmented Control Engine ====================
  function syncSegmentedControl(container, immediate) {
    if (!container) return;
    const thumb = container.querySelector('.segmented-thumb');
    const active = container.querySelector('.segmented-btn.is-active');
    if (!thumb || !active) return;
    const left = active.offsetLeft;
    const width = active.offsetWidth;
    if (immediate) {
      thumb.style.transition = 'none';
    }
    thumb.style.transform = `translate3d(${left}px, 0, 0)`;
    thumb.style.width = `${width}px`;
    thumb.style.opacity = '1';
    if (immediate) {
      void thumb.offsetWidth;
      thumb.style.transition = '';
    }
  }

  function syncAllSegmented(immediate) {
    document.querySelectorAll('.segmented-control').forEach((el) => syncSegmentedControl(el, immediate));
  }

  function observeReveals() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );
    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add('is-visible');
      } else {
        io.observe(el);
      }
    });
  }

  // ==================== Computed Metrics ====================
  function computeStats() {
    const totalObj = BANK.objective.length;
    let doneObj = 0;
    let correctObj = 0;
    let wrongObj = 0;
    const perChapter = {};
    BANK.chapters.forEach((ch) => {
      perChapter[ch.id] = { total: 0, done: 0, correct: 0, wrong: 0 };
    });

    BANK.objective.forEach((q) => {
      perChapter[q.chapter].total += 1;
      const rec = state.progress.objective[q.id];
      if (rec) {
        doneObj += 1;
        perChapter[q.chapter].done += 1;
        if (rec.status === 'correct') {
          correctObj += 1;
          perChapter[q.chapter].correct += 1;
        } else if (rec.status === 'wrong') {
          wrongObj += 1;
          perChapter[q.chapter].wrong += 1;
        }
      }
    });

    const totalSa = BANK.shortAnswers.length;
    let masteredSa = 0;
    let reviewSa = 0;
    BANK.shortAnswers.forEach((sa) => {
      const rec = state.progress.shortAnswers[sa.id];
      if (rec && rec.rating === 'mastered') masteredSa += 1;
      else if (rec && (rec.rating === 'hard' || rec.rating === 'fuzzy')) reviewSa += 1;
    });

    const bookmarkCount = Object.keys(state.progress.bookmarks).filter((k) => state.progress.bookmarks[k]).length;
    const overallPct = Math.round(((correctObj + masteredSa) / (totalObj + totalSa)) * 100);
    const accuracyPct = doneObj > 0 ? Math.round((correctObj / doneObj) * 100) : 0;

    return {
      totalObj, doneObj, correctObj, wrongObj, accuracyPct,
      totalSa, masteredSa, reviewSa,
      bookmarkCount, overallPct, perChapter
    };
  }

  function updateNavBadges() {
    const stats = computeStats();
    const badge = document.getElementById('nav-wrong-count');
    if (badge) badge.textContent = String(stats.wrongObj);
  }

  // ==================== Queue & Exam Timer Management ====================
  function stopExamTimer() {
    if (state.examTimerId) {
      clearInterval(state.examTimerId);
      state.examTimerId = null;
    }
  }

  function startExamTimer() {
    stopExamTimer();
    state.examStartedAt = Date.now();
    state.examElapsedSec = 0;
    state.examTimerId = setInterval(() => {
      state.examElapsedSec = Math.floor((Date.now() - state.examStartedAt) / 1000);
      const timerEl = document.getElementById('exam-timer-display');
      if (timerEl) timerEl.textContent = formatDuration(state.examElapsedSec);
    }, 1000);
  }

  function rebuildQueue(resetIndex = true) {
    let items = BANK.objective.filter((q) => {
      if (state.filterChapter !== 'all' && q.chapter !== Number(state.filterChapter)) return false;
      if (state.filterType !== 'all' && q.type !== state.filterType) return false;
      if (state.filterStatus === 'unanswered' && state.progress.objective[q.id]) return false;
      if (state.filterStatus === 'wrong' && state.progress.objective[q.id]?.status !== 'wrong') return false;
      if (state.filterStatus === 'bookmarked' && !state.progress.bookmarks[q.id]) return false;
      return true;
    });
    if (state.shuffled) items = shuffleArray(items);
    state.queue = items;
    if (resetIndex) {
      state.currentIndex = 0;
      state.stageDir = 'none';
    } else if (state.currentIndex >= items.length) {
      state.currentIndex = Math.max(0, items.length - 1);
    }
  }

  function launchMockExam30() {
    const fills = shuffleArray(BANK.objective.filter((q) => q.type === 'fill')).slice(0, 10);
    const singles = shuffleArray(BANK.objective.filter((q) => q.type === 'single')).slice(0, 15);
    const multis = shuffleArray(BANK.objective.filter((q) => q.type === 'multi')).slice(0, 5);
    state.filterChapter = 'all';
    state.filterType = 'all';
    state.filterStatus = 'all';
    state.shuffled = false;
    state.quizMode = 'exam';
    state.queue = [...fills, ...singles, ...multis];
    state.currentIndex = 0;
    state.stageDir = 'none';
    state.examActive = true;
    state.examSubmitted = false;
    state.examAnswers = {};
    startExamTimer();
    switchView('practice');
    showToast('已生成 30 题全真抽考卷（10 填 + 15 单 + 5 多）');
  }

  function launchPracticePreset(opts = {}) {
    stopExamTimer();
    state.examActive = false;
    state.examSubmitted = false;
    state.quizMode = opts.mode || 'practice';
    state.filterChapter = opts.chapter != null ? String(opts.chapter) : 'all';
    state.filterType = opts.type || 'all';
    state.filterStatus = opts.status || 'all';
    state.shuffled = Boolean(opts.shuffled);
    state.revealedPractice = {};
    state.draftSelection = {};
    rebuildQueue(true);
    if (opts.jumpId) {
      const idx = state.queue.findIndex((q) => q.id === opts.jumpId);
      if (idx >= 0) state.currentIndex = idx;
    }
    switchView('practice');
  }

  // ==================== View Routing ====================
  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll('#main-nav .segmented-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === viewName);
    });
    syncSegmentedControl(document.getElementById('main-nav'), false);
    if (viewName === 'practice' && state.queue.length === 0) {
      rebuildQueue(true);
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== View 1: Overview ====================
  function renderOverview() {
    const stats = computeStats();
    const circumference = 2 * Math.PI * 46;
    const dashOffset = circumference * (1 - stats.overallPct / 100);

    const chapterCardsHtml = BANK.chapters
      .map((ch, idx) => {
        const c = stats.perChapter[ch.id];
        const pct = c.total ? Math.round((c.correct / c.total) * 100) : 0;
        return `
          <button type="button" class="chapter-card reveal-item" style="--stagger:${idx}" data-launch-chapter="${ch.id}">
            <div class="chapter-card-head">
              <span class="chapter-num">${ch.num}</span>
              <span class="chapter-ratio">${c.correct} / ${c.total} 掌握${c.wrong ? ` · ${c.wrong} 错` : ''}</span>
            </div>
            <h3 class="chapter-name">${escapeHtml(ch.title)}</h3>
            <p class="chapter-sub">${escapeHtml(ch.subtitle)}</p>
            <div class="progress-track">
              <div class="progress-fill ${pct === 100 ? 'done' : ''}" style="width:${pct}%"></div>
            </div>
          </button>
        `;
      })
      .join('');

    return `
      <div class="view-panel">
        <section class="hero-grid">
          <div class="hero-editorial">
            <div class="eyebrow-pill">
              <span class="eyebrow-dot"></span>
              <span>软件工程（计科）期末全题库 · 同步原卷答案</span>
            </div>
            <h1 class="hero-h1">沉静如纸，<br>把每道考点刷成<span class="accent-word">肌肉记忆</span>。</h1>
            <p class="hero-lead">
              完整收录 10 章 197 道分章客观题、16 道高频简答题与 5 道综合建模大题（含物业报修全套矢量图解与 8 张表结构）。全程本地持久保存，支持键盘流刷题、核心词挖空背诵与错题闭环。
            </p>
            <div class="hero-cta-row">
              <button type="button" class="btn btn-primary btn-pill" id="hero-start-practice">开始顺序刷题</button>
              <button type="button" class="btn btn-secondary btn-pill" id="hero-mock-exam">随机抽考 30 题</button>
              <button type="button" class="btn btn-soft btn-pill" id="hero-go-cases">精读物业报修建模</button>
            </div>
          </div>

          <div class="hero-chrome-card">
            <div class="chrome-header">
              <div class="chrome-dots">
                <span class="chrome-dot live"></span>
                <span class="chrome-dot"></span>
                <span class="chrome-dot"></span>
              </div>
              <span class="chrome-label">STUDY TELEMETRY · LOCAL</span>
            </div>

            <div class="mastery-ring-wrap">
              <svg class="ring-svg" viewBox="0 0 108 108" aria-label="总掌握进度 ${stats.overallPct}%">
                <circle class="ring-track" cx="54" cy="54" r="46"></circle>
                <circle class="ring-progress" cx="54" cy="54" r="46"
                  stroke-dasharray="${circumference.toFixed(2)}"
                  stroke-dashoffset="${dashOffset.toFixed(2)}"></circle>
              </svg>
              <div class="ring-meta">
                <div class="ring-big-num">${stats.overallPct}%</div>
                <div class="ring-sub">综合掌握率（客观 + 简答）</div>
                <div class="ring-sub" style="color:var(--color-on-dark);margin-top:4px;">
                  客观已刷 ${stats.doneObj} / ${stats.totalObj} · 正确率 ${stats.accuracyPct}%
                </div>
              </div>
            </div>

            <div class="chrome-stats-grid">
              <div class="chrome-stat">
                <div class="chrome-stat-val teal">${stats.correctObj}</div>
                <div class="chrome-stat-lbl">客观已掌握</div>
              </div>
              <div class="chrome-stat">
                <div class="chrome-stat-val coral">${stats.wrongObj}</div>
                <div class="chrome-stat-lbl">待消错题</div>
              </div>
              <div class="chrome-stat">
                <div class="chrome-stat-val amber">${stats.masteredSa}/${stats.totalSa}</div>
                <div class="chrome-stat-lbl">简答已背牢</div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div class="section-head">
            <div>
              <h2 class="section-title">三大复习模块</h2>
              <p class="section-desc">覆盖选择填空、名词论述与系统建模画图全部考试题型</p>
            </div>
          </div>
          <div class="pillar-grid">
            <button type="button" class="pillar-card reveal-item" style="--stagger:0" data-jump-view="practice">
              <div>
                <div class="pillar-top">
                  <span class="pillar-tag">OBJECTIVE</span>
                  <span class="pillar-count">197 题</span>
                </div>
                <h3 class="pillar-title" style="margin-top:16px;">分章客观题刷题</h3>
                <p class="pillar-desc">49 道填空（支持多空智能容错）、99 道单选、49 道多选，自由切换练习、模拟考与背题模式。</p>
              </div>
              <span class="pillar-link">进入刷题 →</span>
            </button>

            <button type="button" class="pillar-card reveal-item" style="--stagger:1" data-jump-view="short">
              <div>
                <div class="pillar-top">
                  <span class="pillar-tag">SHORT ANSWER</span>
                  <span class="pillar-count">16 题</span>
                </div>
                <h3 class="pillar-title" style="margin-top:16px;">简答题主动回忆</h3>
                <p class="pillar-desc">支持打字草稿自测与“核心考点挖空”胶囊记忆，点按弹性揭晓术语，三档自评掌握度。</p>
              </div>
              <span class="pillar-link">开始精背 →</span>
            </button>

            <button type="button" class="pillar-card reveal-item" style="--stagger:2" data-jump-view="cases">
              <div>
                <div class="pillar-top">
                  <span class="pillar-tag">SYSTEM MODELING</span>
                  <span class="pillar-count">1 精讲 + 4 样题</span>
                </div>
                <h3 class="pillar-title" style="margin-top:16px;">综合建模画图专题</h3>
                <p class="pillar-desc">物业报修系统六视图高清矢量拆解（用例/泳道/三层 DFD/E-R/8 张表/层次图）+ 四道考前样题清单。</p>
              </div>
              <span class="pillar-link">研读案例 →</span>
            </button>
          </div>
        </section>

        <section>
          <div class="section-head">
            <div>
              <h2 class="section-title">十章进度一览</h2>
              <p class="section-desc">点击任意章节直接进入该章专项训练</p>
            </div>
            ${stats.wrongObj > 0
              ? `<button type="button" class="btn btn-secondary btn-sm btn-pill" id="overview-drill-wrong">专攻全部 ${stats.wrongObj} 道错题</button>`
              : ''}
          </div>
          <div class="chapter-grid">${chapterCardsHtml}</div>
        </section>

        <section class="coral-callout reveal-item" style="--stagger:0">
          <div>
            <h2>临考热身：30 题全真随机抽考</h2>
            <p>跨全部十章自动组卷（10 填空 + 15 单选 + 5 多选），计时闭卷作答，交卷即时生成分章诊断报告。</p>
          </div>
          <button type="button" class="btn btn-on-coral" id="callout-mock-exam">立即开考 →</button>
        </section>
      </div>
    `;
  }

  // ==================== View 2: Objective Practice ====================
  function getQuestionTypeLabel(type) {
    if (type === 'fill') return '填空题';
    if (type === 'single') return '单项选择题';
    return '多项选择题';
  }

  function renderObjectiveView() {
    const chOptions = BANK.chapters
      .map((ch) => `<option value="${ch.id}" ${state.filterChapter === String(ch.id) ? 'selected' : ''}>${ch.num} ${ch.title}</option>`)
      .join('');

    const currentQ = state.queue[state.currentIndex];
    const examAnsweredCount = Object.keys(state.examAnswers).filter((id) => {
      const v = state.examAnswers[id];
      return Array.isArray(v) && v.some((x) => String(x || '').trim() !== '');
    }).length;

    let stageHtml = '';
    if (!currentQ) {
      stageHtml = `
        <div class="empty-state">
          <h3>当前筛选条件下没有题目</h3>
          <p style="color:var(--color-muted);margin:0 0 18px;">可以切换章节、题型或重置状态筛选。</p>
          <button type="button" class="btn btn-primary btn-pill" id="reset-filters-btn">显示全部 197 题</button>
        </div>
      `;
    } else {
      const chInfo = BANK.chapters.find((c) => c.id === currentQ.chapter);
      const isBookmarked = Boolean(state.progress.bookmarks[currentQ.id]);
      const isStudy = state.quizMode === 'study';
      const isExam = state.quizMode === 'exam';
      const isSubmitted = isStudy || (isExam ? state.examSubmitted : Boolean(state.revealedPractice[currentQ.id]));

      const activeValue = isExam
        ? state.examAnswers[currentQ.id]
        : state.draftSelection[currentQ.id];

      const animClass = state.stageDir === 'next' ? 'anim-next' : state.stageDir === 'prev' ? 'anim-prev' : '';
      const pctBar = state.queue.length ? Math.round(((state.currentIndex + 1) / state.queue.length) * 100) : 0;

      // Render answer controls
      let interactionHtml = '';
      let isCurrentCorrect = false;
      let blankResults = [];

      if (currentQ.type === 'fill') {
        const vals = Array.isArray(activeValue)
          ? activeValue
          : currentQ.blanks.map(() => '');
        blankResults = isSubmitted ? gradeFill(currentQ, vals) : [];
        isCurrentCorrect = isSubmitted && (isStudy || blankResults.every(Boolean));

        interactionHtml = `
          <div class="fill-inputs-stack">
            ${currentQ.blanks
              .map((blank, idx) => {
                const displayVal = isStudy ? blank.answer : (vals[idx] || '');
                let cls = 'text-input';
                if (isSubmitted && !isStudy) {
                  cls += blankResults[idx] ? ' is-correct' : ' is-wrong';
                }
                return `
                  <div class="fill-input-row">
                    <label class="fill-input-label" for="fill-input-${idx}">
                      ${currentQ.blanks.length > 1 ? `第 ${idx + 1} 空` : '请输入答案'}
                    </label>
                    <input
                      id="fill-input-${idx}"
                      type="text"
                      class="${cls}"
                      data-blank-idx="${idx}"
                      value="${escapeHtml(displayVal)}"
                      placeholder="输入关键词后按 Enter 提交..."
                      ${isStudy || (isExam && state.examSubmitted) ? 'readonly' : ''}
                      autocomplete="off"
                    >
                  </div>
                `;
              })
              .join('')}
          </div>
        `;
      } else {
        const selected = Array.isArray(activeValue) ? activeValue : [];
        isCurrentCorrect = isSubmitted && (isStudy || gradeChoice(currentQ, selected));

        interactionHtml = `
          <div class="option-list">
            ${currentQ.options
              .map((opt) => {
                const chosen = selected.includes(opt.key);
                const shouldBeRight = currentQ.answer.includes(opt.key);
                let cls = 'option-row';
                if (isSubmitted) {
                  if (shouldBeRight) cls += ' is-correct';
                  else if (chosen && !shouldBeRight) cls += ' is-wrong';
                } else if (chosen) {
                  cls += ' is-selected';
                }
                return `
                  <button type="button" class="${cls}" data-opt-key="${opt.key}" ${isStudy || (isExam && state.examSubmitted) ? 'disabled' : ''}>
                    <span class="option-key">${opt.key}</span>
                    <span class="option-text">${escapeHtml(opt.text)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        `;
      }

      // Render feedback accordion
      const answerDisplay =
        currentQ.type === 'fill'
          ? currentQ.blanks.map((b, i) => (currentQ.blanks.length > 1 ? `（${i + 1}）${b.answer}` : b.answer)).join('　')
          : currentQ.answer.join('');

      const feedbackBoxClass = isStudy
        ? 'feedback-box'
        : isCurrentCorrect
          ? 'feedback-box correct'
          : 'feedback-box wrong';

      const feedbackHeadHtml = isStudy
        ? `<div class="feedback-head" style="color:var(--color-primary-active);">参考答案与考点解析</div>`
        : isCurrentCorrect
          ? `<div class="feedback-head">
               <svg class="check-svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                 <path d="M3.5 9.5L7.2 13.2L14.5 5.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
               </svg>
               回答正确
             </div>`
          : `<div class="feedback-head">✕ 回答有误，已自动记入错题本</div>`;

      // Primary action button logic
      let submitBtnHtml = '';
      if (!isStudy && !isExam) {
        if (!isSubmitted && (currentQ.type === 'fill' || currentQ.type === 'multi')) {
          submitBtnHtml = `<button type="button" class="btn btn-primary btn-pill" id="submit-answer-btn">提交判定</button>`;
        } else if (isSubmitted) {
          submitBtnHtml = `<button type="button" class="btn btn-primary btn-pill" id="next-after-submit-btn">${state.currentIndex < state.queue.length - 1 ? '下一题 →' : '查看本轮小结'}</button>`;
        }
      } else if (isExam && !state.examSubmitted) {
        submitBtnHtml = `<button type="button" class="btn btn-primary btn-pill" id="submit-exam-btn">交卷批改（${examAnsweredCount}/${state.queue.length}）</button>`;
      }

      stageHtml = `
        <div class="quiz-stage-wrap">
          <div class="quiz-progress-header">
            <span class="quiz-counter">第 ${state.currentIndex + 1} / ${state.queue.length} 题 · ${chInfo ? `${chInfo.num} ${chInfo.title}` : ''}</span>
            <div style="display:flex;align-items:center;gap:8px;">
              ${isExam ? `<span class="quiz-timer" id="exam-timer-display">${formatDuration(state.examElapsedSec)}</span>` : ''}
              <button type="button" class="btn btn-soft btn-sm btn-pill" id="stage-open-sheet">答题卡</button>
            </div>
          </div>

          <div class="progress-track" style="margin-bottom:16px;">
            <div class="progress-fill" style="width:${pctBar}%"></div>
          </div>

          <article class="quiz-stage-card ${animClass}" id="quiz-stage-card">
            <div class="q-meta-row">
              <div class="q-badges">
                <span class="q-badge type-${currentQ.type}">${getQuestionTypeLabel(currentQ.type)}</span>
                <span class="q-badge">原卷第 ${currentQ.num} 题</span>
                ${state.progress.objective[currentQ.id]?.status === 'wrong' ? '<span class="q-badge" style="background:var(--color-error-bg);color:var(--color-error);">错题记录</span>' : ''}
              </div>
              <button type="button" class="bookmark-btn ${isBookmarked ? 'is-saved' : ''}" id="toggle-bookmark-btn">
                <span>${isBookmarked ? '★ 已收藏' : '☆ 收藏'}</span>
              </button>
            </div>

            <h2 class="q-stem">${escapeHtml(currentQ.prompt)}</h2>

            ${interactionHtml}

            <div class="feedback-accordion ${isSubmitted ? 'is-open' : ''}">
              <div class="feedback-inner">
                <div class="${feedbackBoxClass}">
                  ${feedbackHeadHtml}
                  <p class="feedback-answer-line"><strong>参考答案：</strong>${escapeHtml(answerDisplay)}</p>
                  <p class="feedback-note">${escapeHtml(currentQ.note || '')}</p>
                </div>
              </div>
            </div>

            <div class="quiz-footer-bar">
              <div style="display:flex;gap:8px;align-items:center;">
                <button type="button" class="btn btn-secondary btn-sm btn-pill" id="prev-q-btn" ${state.currentIndex === 0 ? 'disabled' : ''}>← 上一题</button>
                <button type="button" class="btn btn-secondary btn-sm btn-pill" id="next-q-btn" ${state.currentIndex >= state.queue.length - 1 ? 'disabled' : ''}>下一题 →</button>
              </div>
              <span class="kbd-hint"><span class="kbd">A-D</span> 选答 · <span class="kbd">Enter</span> 提交/下题 · <span class="kbd">←/→</span> 切换</span>
              <div style="display:flex;gap:8px;align-items:center;">
                ${!isStudy && !isExam && isSubmitted ? `<button type="button" class="btn btn-soft btn-sm btn-pill" id="retry-q-btn">重做本题</button>` : ''}
                ${submitBtnHtml}
              </div>
            </div>
          </article>
        </div>
      `;
    }

    return `
      <div class="view-panel">
        <div class="quiz-toolbar">
          <div class="segmented-control compact" id="mode-switch">
            <span class="segmented-thumb" aria-hidden="true"></span>
            <button type="button" class="segmented-btn ${state.quizMode === 'practice' ? 'is-active' : ''}" data-quiz-mode="practice">练习模式</button>
            <button type="button" class="segmented-btn ${state.quizMode === 'exam' ? 'is-active' : ''}" data-quiz-mode="exam">模拟测验</button>
            <button type="button" class="segmented-btn ${state.quizMode === 'study' ? 'is-active' : ''}" data-quiz-mode="study">背题模式</button>
          </div>

          <div class="toolbar-group">
            <select class="select-pill" id="filter-chapter" aria-label="按章筛选">
              <option value="all" ${state.filterChapter === 'all' ? 'selected' : ''}>全部 10 章（197 题）</option>
              ${chOptions}
            </select>
            <select class="select-pill" id="filter-type" aria-label="按题型筛选">
              <option value="all" ${state.filterType === 'all' ? 'selected' : ''}>全部题型</option>
              <option value="fill" ${state.filterType === 'fill' ? 'selected' : ''}>填空题（49）</option>
              <option value="single" ${state.filterType === 'single' ? 'selected' : ''}>单选题（99）</option>
              <option value="multi" ${state.filterType === 'multi' ? 'selected' : ''}>多选题（49）</option>
            </select>
            <select class="select-pill" id="filter-status" aria-label="按掌握状态筛选">
              <option value="all" ${state.filterStatus === 'all' ? 'selected' : ''}>全部状态</option>
              <option value="unanswered" ${state.filterStatus === 'unanswered' ? 'selected' : ''}>仅未做</option>
              <option value="wrong" ${state.filterStatus === 'wrong' ? 'selected' : ''}>仅错题</option>
              <option value="bookmarked" ${state.filterStatus === 'bookmarked' ? 'selected' : ''}>仅收藏</option>
            </select>
            <button type="button" class="toggle-chip ${state.shuffled ? 'is-active' : ''}" id="toggle-shuffle">
              ${state.shuffled ? '✓ 随机乱序' : '随机乱序'}
            </button>
          </div>
        </div>

        ${stageHtml}
      </div>
    `;
  }

  // ==================== View 3: Short Answers (16 Questions) ====================
  function applyClozeToText(saId, text, keywords) {
    if (!state.saClozeMode || !keywords.length) return escapeHtml(text);
    // Sort longest first to avoid partial overlap
    const sorted = [...keywords].sort((a, b) => b.length - a.length);
    const escapedTokens = sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escapedTokens.join('|')})`, 'g');
    let idx = 0;
    return escapeHtml(text).replace(regex, (match) => {
      const key = `${saId}-${idx++}-${match}`;
      const revealed = Boolean(state.saRevealedCloze[key]);
      return `<button type="button" class="cloze-pill ${revealed ? 'is-revealed' : ''}" data-cloze-key="${escapeHtml(key)}">${match}</button>`;
    });
  }

  function renderShortAnswersView() {
    const query = state.saSearch.trim().toLowerCase();
    const list = BANK.shortAnswers.filter((sa) => {
      const rec = state.progress.shortAnswers[sa.id] || {};
      if (state.saFilter === 'unrated' && rec.rating) return false;
      if (state.saFilter === 'hard' && rec.rating !== 'hard') return false;
      if (state.saFilter === 'fuzzy' && rec.rating !== 'fuzzy') return false;
      if (state.saFilter === 'mastered' && rec.rating !== 'mastered') return false;
      if (query) {
        const hay = `${sa.topic} ${sa.question} ${sa.keywords.join(' ')} ${sa.blocks.map((b) => b.text).join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const cardsHtml = list.length
      ? list
          .map((sa) => {
            const rec = state.progress.shortAnswers[sa.id] || {};
            const isOpen = Boolean(state.saExpanded[sa.id]);
            const ratingLabel =
              rec.rating === 'mastered' ? '已掌握' : rec.rating === 'fuzzy' ? '模糊待巩固' : rec.rating === 'hard' ? '未掌握' : '未自评';

            return `
              <article class="sa-card ${isOpen ? 'is-expanded' : ''}" data-sa-id="${sa.id}">
                <div class="sa-card-head">
                  <div>
                    <div class="q-badges">
                      <span class="q-badge">第 ${sa.num} 题</span>
                      <span class="q-badge type-single">${escapeHtml(sa.topic)}</span>
                      <span class="q-badge">${ratingLabel}</span>
                    </div>
                    <h3 class="sa-q-title">${escapeHtml(sa.question)}</h3>
                  </div>
                </div>

                <div class="sa-keywords-row">
                  ${sa.keywords.map((k) => `<span class="sa-kw-chip">${escapeHtml(k)}</span>`).join('')}
                </div>

                <textarea class="sa-draft-box" data-sa-draft="${sa.id}" placeholder="主动回忆草稿区：先默写要点关键词，再点击下方展开核对参考答案...">${escapeHtml(rec.draft || '')}</textarea>

                <div class="sa-actions-row">
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm btn-pill" data-sa-toggle="${sa.id}">
                      ${isOpen ? '收起参考答案' : '展开参考答案'}
                    </button>
                    ${isOpen && state.saClozeMode ? `<button type="button" class="btn btn-secondary btn-sm btn-pill" data-sa-reveal-all="${sa.id}">揭晓本题挖空</button>` : ''}
                  </div>

                  <div class="mastery-pills" role="group" aria-label="掌握度自评">
                    <button type="button" class="rate-pill ${rec.rating === 'hard' ? 'active-hard' : ''}" data-sa-rate="${sa.id}" data-rating="hard">未掌握</button>
                    <button type="button" class="rate-pill ${rec.rating === 'fuzzy' ? 'active-fuzzy' : ''}" data-sa-rate="${sa.id}" data-rating="fuzzy">模糊</button>
                    <button type="button" class="rate-pill ${rec.rating === 'mastered' ? 'active-mastered' : ''}" data-sa-rate="${sa.id}" data-rating="mastered">已掌握</button>
                  </div>
                </div>

                <div class="sa-answer-panel ${isOpen ? 'is-open' : ''}">
                  <div class="sa-answer-inner">
                    <div class="sa-answer-body">
                      ${sa.blocks
                        .map(
                          (b) => `
                          <p class="sa-block">
                            <span class="sa-block-lead">${applyClozeToText(sa.id, b.lead, sa.keywords)}：</span>
                            <span>${applyClozeToText(sa.id, b.text, sa.keywords)}</span>
                          </p>
                        `
                        )
                        .join('')}
                    </div>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')
      : `<div class="empty-state"><h3>没有匹配的简答题</h3><p style="color:var(--color-muted);margin:0;">尝试清除关键词或切换筛选状态。</p></div>`;

    return `
      <div class="view-panel">
        <div class="section-head">
          <div>
            <h1 class="section-title">简答题主动回忆（16 题）</h1>
            <p class="section-desc">完整收录复习提纲 16 道高频简答与论述题；可开启“核心考点挖空”点按记忆。</p>
          </div>
        </div>

        <div class="sa-toolbar">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input type="search" class="search-pill" id="sa-search-input" value="${escapeHtml(state.saSearch)}" placeholder="搜索考点，如：内聚、范式、黑盒...">
            <select class="select-pill" id="sa-filter-select" aria-label="按掌握状态筛选">
              <option value="all" ${state.saFilter === 'all' ? 'selected' : ''}>全部 16 题</option>
              <option value="unrated" ${state.saFilter === 'unrated' ? 'selected' : ''}>未自评</option>
              <option value="hard" ${state.saFilter === 'hard' ? 'selected' : ''}>未掌握</option>
              <option value="fuzzy" ${state.saFilter === 'fuzzy' ? 'selected' : ''}>模糊待巩固</option>
              <option value="mastered" ${state.saFilter === 'mastered' ? 'selected' : ''}>已掌握</option>
            </select>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="toggle-chip ${state.saClozeMode ? 'is-active' : ''}" id="toggle-cloze-mode">
              ${state.saClozeMode ? '✓ 核心考点挖空已开启' : '开启核心考点挖空'}
            </button>
            <button type="button" class="btn btn-secondary btn-sm btn-pill" id="sa-expand-all">全部展开</button>
            <button type="button" class="btn btn-soft btn-sm btn-pill" id="sa-collapse-all">全部收起</button>
          </div>
        </div>

        <div class="sa-list">${cardsHtml}</div>
      </div>
    `;
  }

  // ==================== View 4: Comprehensive Modeling Cases ====================
  function renderSchemaTables(tables) {
    return `
      <div class="schema-window ${state.schemaMasked ? 'schema-masked' : ''}">
        <div class="schema-window-head">
          <div>
            <div style="font-family:var(--font-mono);font-size:12px;color:var(--color-teal);">DATA DICTIONARY · 8 TABLES</div>
            <div style="font-size:15px;color:var(--color-on-dark);margin-top:2px;">物业报修管理系统 · 数据结构定义</div>
          </div>
          <button type="button" class="btn btn-dark btn-sm btn-pill" id="toggle-schema-mask">
            ${state.schemaMasked ? '显示类型与主外键' : '开启类型/主外键自测遮罩'}
          </button>
        </div>

        <div class="schema-grid">
          ${tables
            .map(
              (tbl) => `
              <div class="schema-table-card">
                <div class="schema-table-title">
                  <span>${escapeHtml(tbl.entity)}</span>
                  <span style="font-family:var(--font-mono);font-size:11px;color:var(--color-on-dark-soft);">${tbl.columns.length} 字段</span>
                </div>
                <table class="schema-table">
                  <thead>
                    <tr>
                      <th>数据项</th>
                      <th>类型及长度</th>
                      <th>键 / 备注</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${tbl.columns
                      .map((col) => {
                        let tag = '';
                        if (col.pk) tag += `<span class="schema-pk">${escapeHtml(col.pk)}</span> `;
                        if (col.note) {
                          const isFk = col.note.includes('外键');
                          tag += isFk
                            ? `<span class="schema-fk">${escapeHtml(col.note)}</span>`
                            : `<span style="color:var(--color-on-dark-soft);font-size:11.5px;">${escapeHtml(col.note)}</span>`;
                        }
                        return `
                          <tr>
                            <td>${escapeHtml(col.field)}</td>
                            <td><span class="schema-type">${escapeHtml(col.type)}</span></td>
                            <td>${tag || '<span style="color:rgba(250,249,245,0.22);">—</span>'}</td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderCasesView() {
    const featured = BANK.cases.featured;
    const practiceList = BANK.cases.practice;
    const allTabs = [
      { id: featured.id, label: '示范精讲：物业报修管理系统' },
      ...practiceList.map((p, idx) => ({ id: p.id, label: `样题 ${idx + 1}：${p.title}` }))
    ];

    let bodyHtml = '';
    if (state.activeCaseId === featured.id) {
      let diagramMarkup = '';
      if (state.activeDiagramTab === 'usecase') diagramMarkup = window.SE_DIAGRAMS.usecase();
      else if (state.activeDiagramTab === 'swimlane') diagramMarkup = window.SE_DIAGRAMS.swimlane();
      else if (state.activeDiagramTab === 'dfd') diagramMarkup = window.SE_DIAGRAMS.dfd(state.dfdLevel);
      else if (state.activeDiagramTab === 'er') diagramMarkup = window.SE_DIAGRAMS.er();
      else if (state.activeDiagramTab === 'schema') diagramMarkup = renderSchemaTables(featured.tables);
      else if (state.activeDiagramTab === 'hipo') diagramMarkup = window.SE_DIAGRAMS.hipo();

      bodyHtml = `
        <section class="case-card">
          <div class="q-badges" style="margin-bottom:10px;">
            <span class="q-badge type-single">${escapeHtml(featured.tag)}</span>
            <span class="q-badge">4 角色 · 6 视图 · 8 表结构</span>
          </div>
          <h2 class="section-title">${escapeHtml(featured.title)}</h2>
          <p class="section-desc" style="margin-top:6px;">${escapeHtml(featured.summary)}</p>

          <div class="case-req-grid">
            ${featured.requirements
              .map(
                (req) => `
                <div class="case-req-item">
                  <div class="case-req-role">${escapeHtml(req.role)}</div>
                  <p class="case-req-text">${escapeHtml(req.detail)}</p>
                </div>
              `
              )
              .join('')}
          </div>

          <div class="diagram-controls-bar">
            <div class="segmented-control compact" id="diagram-tabs">
              <span class="segmented-thumb" aria-hidden="true"></span>
              <button type="button" class="segmented-btn ${state.activeDiagramTab === 'usecase' ? 'is-active' : ''}" data-diag-tab="usecase">1. 用例图</button>
              <button type="button" class="segmented-btn ${state.activeDiagramTab === 'swimlane' ? 'is-active' : ''}" data-diag-tab="swimlane">2. 跨职能流程图</button>
              <button type="button" class="segmented-btn ${state.activeDiagramTab === 'dfd' ? 'is-active' : ''}" data-diag-tab="dfd">3. 数据流图 DFD</button>
              <button type="button" class="segmented-btn ${state.activeDiagramTab === 'er' ? 'is-active' : ''}" data-diag-tab="er">4. 实体关系图</button>
              <button type="button" class="segmented-btn ${state.activeDiagramTab === 'schema' ? 'is-active' : ''}" data-diag-tab="schema">5. 数据结构表</button>
              <button type="button" class="segmented-btn ${state.activeDiagramTab === 'hipo' ? 'is-active' : ''}" data-diag-tab="hipo">6. 功能层次图</button>
            </div>

            ${state.activeDiagramTab === 'dfd'
              ? `
                <div class="segmented-control compact" id="dfd-level-tabs">
                  <span class="segmented-thumb" aria-hidden="true"></span>
                  <button type="button" class="segmented-btn ${state.dfdLevel === 0 ? 'is-active' : ''}" data-dfd-level="0">0 层高层</button>
                  <button type="button" class="segmented-btn ${state.dfdLevel === 1 ? 'is-active' : ''}" data-dfd-level="1">1 层分解</button>
                  <button type="button" class="segmented-btn ${state.dfdLevel === 2 ? 'is-active' : ''}" data-dfd-level="2">2 层细化</button>
                </div>
              `
              : ''}
          </div>

          ${diagramMarkup}

          <div class="strategy-box">
            <h3>考场分析题题型与四步解题法（原卷总结）</h3>
            <div class="sa-keywords-row" style="margin:0 0 12px;">
              ${featured.examStrategy.types.map((t) => `<span class="q-badge" style="background:var(--color-canvas);">${escapeHtml(t)}</span>`).join('')}
            </div>
            <ol style="margin:0;padding-left:20px;line-height:1.75;font-size:14.5px;color:var(--color-body-strong);">
              ${featured.examStrategy.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
            </ol>
          </div>
        </section>
      `;
    } else {
      const item = practiceList.find((p) => p.id === state.activeCaseId) || practiceList[0];
      const checks = state.progress.caseChecks[item.id] || {};
      const doneCount = item.checklist.filter((_, idx) => checks[idx]).length;
      const guideOpen = Boolean(state.caseGuideOpen[item.id]);

      bodyHtml = `
        <section class="case-card">
          <div class="q-badges" style="margin-bottom:10px;">
            <span class="q-badge type-multi">考前样题实战</span>
            <span class="q-badge">${escapeHtml(item.subtitle)}</span>
            <span class="q-badge">自检进度 ${doneCount} / ${item.checklist.length}</span>
          </div>
          <h2 class="section-title">${escapeHtml(item.title)}</h2>
          <p class="section-desc" style="margin-top:6px;">${escapeHtml(item.intro)}</p>

          <div class="case-req-grid" style="grid-template-columns:1fr;">
            ${item.requirements
              .map(
                (req) => `
                <div class="case-req-item">
                  <p class="case-req-text">${escapeHtml(req)}</p>
                </div>
              `
              )
              .join('')}
          </div>

          <h3 style="font-family:var(--font-serif);font-size:21px;font-weight:400;margin:20px 0 6px;color:var(--color-ink);">四图实战自检清单（建议在纸上画完逐项勾选）</h3>
          <div class="checklist-stack">
            ${item.checklist
              .map((line, idx) => {
                const checked = Boolean(checks[idx]);
                return `
                  <label class="check-row ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" data-case-check="${item.id}" data-check-idx="${idx}" ${checked ? 'checked' : ''}>
                    <span style="font-size:14.5px;line-height:1.6;color:var(--color-body-strong);">${escapeHtml(line)}</span>
                  </label>
                `;
              })
              .join('')}
          </div>

          <div style="margin-top:18px;">
            <button type="button" class="btn btn-primary btn-sm btn-pill" data-toggle-guide="${item.id}">
              ${guideOpen ? '收起辅助建模参考思路' : '展开辅助建模参考思路'}
            </button>
          </div>

          <div class="sa-answer-panel ${guideOpen ? 'is-open' : ''}">
            <div class="sa-answer-inner">
              <div class="sa-answer-body">
                <div style="font-size:12.5px;color:var(--color-primary-active);font-weight:500;">${escapeHtml(item.guide.disclaimer)}</div>
                <div>
                  <div style="font-weight:600;color:var(--color-ink);margin-bottom:6px;">参考实体与主外键设计</div>
                  <ul style="margin:0;padding-left:20px;line-height:1.75;font-size:14px;">
                    ${item.guide.entities.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}
                  </ul>
                </div>
                <div style="margin-top:6px;">
                  <div style="font-weight:600;color:var(--color-ink);margin-bottom:4px;">0 层数据流核心边界</div>
                  <p style="margin:0;font-size:14px;line-height:1.65;">${escapeHtml(item.guide.flows)}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    return `
      <div class="view-panel">
        <div class="section-head">
          <div>
            <h1 class="section-title">综合分析与建模专题</h1>
            <p class="section-desc">精读物业报修系统标准范例，并对照 4 道高频业务样题动手演练四图建模。</p>
          </div>
        </div>

        <div class="case-selector-row">
          ${allTabs
            .map(
              (t) => `<button type="button" class="case-pill-btn ${state.activeCaseId === t.id ? 'is-active' : ''}" data-select-case="${t.id}">${escapeHtml(t.label)}</button>`
            )
            .join('')}
        </div>

        ${bodyHtml}
      </div>
    `;
  }

  // ==================== View 5: Notebook (Wrong + Bookmarks + Short Review) ====================
  function renderNotebookView() {
    const wrongItems = BANK.objective.filter((q) => state.progress.objective[q.id]?.status === 'wrong');
    const bookmarkedItems = BANK.objective.filter((q) => state.progress.bookmarks[q.id]);
    const shortReviewItems = BANK.shortAnswers.filter((sa) => {
      const r = state.progress.shortAnswers[sa.id]?.rating;
      return r === 'hard' || r === 'fuzzy';
    });

    let listHtml = '';
    if (state.notebookTab === 'wrong' || state.notebookTab === 'bookmarks') {
      const source = state.notebookTab === 'wrong' ? wrongItems : bookmarkedItems;
      if (!source.length) {
        listHtml = `
          <div class="empty-state">
            <h3>${state.notebookTab === 'wrong' ? '目前没有错题记录' : '目前没有收藏题目'}</h3>
            <p style="color:var(--color-muted);margin:0 0 18px;">${state.notebookTab === 'wrong' ? '刷题时做错的客观题会自动汇总到这里。' : '刷题时点击右上角星标或按 S 键即可收藏重点题。'}</p>
            <button type="button" class="btn btn-primary btn-pill" data-jump-view="practice">去客观题刷题</button>
          </div>
        `;
      } else {
        listHtml = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${source
              .map((q) => {
                const ch = BANK.chapters.find((c) => c.id === q.chapter);
                const ans = q.type === 'fill' ? q.blanks.map((b) => b.answer).join(' / ') : q.answer.join('');
                return `
                  <div class="notebook-item">
                    <div style="flex:1;">
                      <div class="q-badges" style="margin-bottom:8px;">
                        <span class="q-badge">${ch ? ch.num : ''}</span>
                        <span class="q-badge type-${q.type}">${getQuestionTypeLabel(q.type)}</span>
                        <span class="q-badge">参考答案：${escapeHtml(ans)}</span>
                      </div>
                      <div style="font-size:15.5px;color:var(--color-ink);line-height:1.5;margin-bottom:6px;">${escapeHtml(q.prompt)}</div>
                      <div style="font-size:13px;color:var(--color-muted);">${escapeHtml(q.note || '')}</div>
                    </div>
                    <div style="display:flex;gap:8px;flex-shrink:0;">
                      <button type="button" class="btn btn-secondary btn-sm btn-pill" data-jump-q="${q.id}" data-jump-mode="${state.notebookTab === 'wrong' ? 'wrong' : 'bookmarked'}">重做</button>
                      ${state.notebookTab === 'wrong'
                        ? `<button type="button" class="btn btn-soft btn-sm btn-pill" data-clear-wrong="${q.id}">移出</button>`
                        : `<button type="button" class="btn btn-soft btn-sm btn-pill" data-clear-bookmark="${q.id}">取消收藏</button>`}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `;
      }
    } else {
      if (!shortReviewItems.length) {
        listHtml = `
          <div class="empty-state">
            <h3>暂无标记为“未掌握 / 模糊”的简答题</h3>
            <p style="color:var(--color-muted);margin:0 0 18px;">在简答背诵中对题目进行自评后，薄弱题目会自动归集于此。</p>
            <button type="button" class="btn btn-primary btn-pill" data-jump-view="short">去背简答题</button>
          </div>
        `;
      } else {
        listHtml = `
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${shortReviewItems
              .map((sa) => {
                const r = state.progress.shortAnswers[sa.id]?.rating;
                return `
                  <div class="notebook-item">
                    <div style="flex:1;">
                      <div class="q-badges" style="margin-bottom:8px;">
                        <span class="q-badge">简答第 ${sa.num} 题</span>
                        <span class="q-badge type-single">${escapeHtml(sa.topic)}</span>
                        <span class="q-badge" style="${r === 'hard' ? 'background:var(--color-error-bg);color:var(--color-error);' : 'background:var(--color-warning-bg);color:var(--color-warning);'}">${r === 'hard' ? '未掌握' : '模糊'}</span>
                      </div>
                      <div style="font-family:var(--font-serif);font-size:19px;color:var(--color-ink);">${escapeHtml(sa.question)}</div>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm btn-pill" data-jump-sa="${sa.id}">前往精背</button>
                  </div>
                `;
              })
              .join('')}
          </div>
        `;
      }
    }

    return `
      <div class="view-panel">
        <div class="section-head">
          <div>
            <h1 class="section-title">错题本与收藏夹</h1>
            <p class="section-desc">聚焦薄弱题与重点收藏，考前高效收口。</p>
          </div>
          ${state.notebookTab === 'wrong' && wrongItems.length
            ? `<button type="button" class="btn btn-primary btn-pill btn-sm" id="drill-all-wrong-btn">专攻全部 ${wrongItems.length} 道错题 →</button>`
            : ''}
        </div>

        <div style="margin-bottom:22px;">
          <div class="segmented-control compact" id="notebook-tabs">
            <span class="segmented-thumb" aria-hidden="true"></span>
            <button type="button" class="segmented-btn ${state.notebookTab === 'wrong' ? 'is-active' : ''}" data-nb-tab="wrong">客观错题 (${wrongItems.length})</button>
            <button type="button" class="segmented-btn ${state.notebookTab === 'bookmarks' ? 'is-active' : ''}" data-nb-tab="bookmarks">重点收藏 (${bookmarkedItems.length})</button>
            <button type="button" class="segmented-btn ${state.notebookTab === 'short-review' ? 'is-active' : ''}" data-nb-tab="short-review">薄弱简答 (${shortReviewItems.length})</button>
          </div>
        </div>

        ${listHtml}
      </div>
    `;
  }

  // ==================== Answer Sheet Drawer & Exam Report ====================
  function renderSheetDrawer() {
    const summaryEl = document.getElementById('sheet-summary');
    const gridEl = document.getElementById('sheet-grid');
    if (!summaryEl || !gridEl) return;

    summaryEl.textContent = `当前队列共 ${state.queue.length} 题 · 点击题号直达`;
    gridEl.innerHTML = state.queue
      .map((q, idx) => {
        let cls = 'sheet-cell';
        if (idx === state.currentIndex) cls += ' is-current';
        if (state.quizMode === 'exam' && !state.examSubmitted) {
          const v = state.examAnswers[q.id];
          if (Array.isArray(v) && v.some((x) => String(x || '').trim() !== '')) cls += ' is-answered';
        } else {
          const rec = state.progress.objective[q.id];
          if (rec?.status === 'correct') cls += ' is-correct';
          else if (rec?.status === 'wrong') cls += ' is-wrong';
        }
        const saved = Boolean(state.progress.bookmarks[q.id]);
        return `<button type="button" class="${cls}" data-sheet-idx="${idx}">${idx + 1}${saved ? '<span class="star-dot"></span>' : ''}</button>`;
      })
      .join('');
  }

  function submitCurrentExam() {
    stopExamTimer();
    state.examSubmitted = true;
    let correct = 0;
    const wrongIds = [];
    const chMap = {};

    state.queue.forEach((q) => {
      if (!chMap[q.chapter]) chMap[q.chapter] = { total: 0, correct: 0 };
      chMap[q.chapter].total += 1;

      const userVal = state.examAnswers[q.id] || [];
      const ok = q.type === 'fill'
        ? gradeFill(q, userVal).every(Boolean)
        : gradeChoice(q, userVal);

      if (ok) {
        correct += 1;
        chMap[q.chapter].correct += 1;
        state.progress.objective[q.id] = { status: 'correct', userValue: userVal, updatedAt: Date.now() };
      } else {
        wrongIds.push(q.id);
        const prevWrong = state.progress.objective[q.id]?.wrongCount || 0;
        state.progress.objective[q.id] = { status: 'wrong', userValue: userVal, wrongCount: prevWrong + 1, updatedAt: Date.now() };
      }
    });

    saveProgress();
    render();

    const total = state.queue.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const breakdownRows = Object.keys(chMap)
      .sort((a, b) => Number(a) - Number(b))
      .map((cid) => {
        const ch = BANK.chapters.find((c) => c.id === Number(cid));
        const d = chMap[cid];
        return `<tr><td>${ch ? `${ch.num} ${ch.title}` : `第 ${cid} 章`}</td><td>${d.correct} / ${d.total}</td></tr>`;
      })
      .join('');

    const body = document.getElementById('exam-modal-body');
    body.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <h2 style="font-family:var(--font-serif);font-size:28px;font-weight:400;margin:0;color:var(--color-ink);">模拟测验成绩单</h2>
        <button type="button" class="btn-icon" id="close-exam-modal" aria-label="关闭">✕</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0;">
        <div style="background:var(--color-surface-card);padding:14px;border-radius:var(--radius-md);text-align:center;">
          <div style="font-family:var(--font-serif);font-size:34px;color:var(--color-primary);line-height:1.1;">${pct}%</div>
          <div style="font-size:12.5px;color:var(--color-muted);margin-top:4px;">正确率</div>
        </div>
        <div style="background:var(--color-surface-card);padding:14px;border-radius:var(--radius-md);text-align:center;">
          <div style="font-family:var(--font-mono);font-size:24px;color:var(--color-ink);line-height:1.4;">${correct}/${total}</div>
          <div style="font-size:12.5px;color:var(--color-muted);">答对题数</div>
        </div>
        <div style="background:var(--color-surface-card);padding:14px;border-radius:var(--radius-md);text-align:center;">
          <div style="font-family:var(--font-mono);font-size:24px;color:var(--color-ink);line-height:1.4;">${formatDuration(state.examElapsedSec)}</div>
          <div style="font-size:12.5px;color:var(--color-muted);">用时</div>
        </div>
      </div>
      <table class="shortcut-table"><tbody>${breakdownRows}</tbody></table>
      <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary btn-sm btn-pill" id="exam-review-all">逐题核对解析</button>
        ${wrongIds.length ? `<button type="button" class="btn btn-primary btn-sm btn-pill" id="exam-drill-wrong">专攻本次 ${wrongIds.length} 道错题</button>` : ''}
      </div>
    `;

    document.getElementById('backdrop').classList.add('is-open');
    document.getElementById('exam-modal').classList.add('is-open');

    document.getElementById('close-exam-modal')?.addEventListener('click', closeAllOverlays);
    document.getElementById('exam-review-all')?.addEventListener('click', () => {
      closeAllOverlays();
      state.currentIndex = 0;
      render();
    });
    document.getElementById('exam-drill-wrong')?.addEventListener('click', () => {
      closeAllOverlays();
      launchPracticePreset({ mode: 'practice', status: 'wrong' });
    });
  }

  // ==================== Practice Grading Actions ====================
  function submitPracticeQuestion(q) {
    if (!q) return;
    const draft = state.draftSelection[q.id] || [];
    let isCorrect = false;
    if (q.type === 'fill') {
      const vals = q.blanks.map((_, i) => {
        const inp = document.getElementById(`fill-input-${i}`);
        return inp ? inp.value : (draft[i] || '');
      });
      state.draftSelection[q.id] = vals;
      if (vals.every((v) => !v.trim())) {
        showToast('请先输入答案再提交');
        return;
      }
      isCorrect = gradeFill(q, vals).every(Boolean);
    } else {
      if (!draft.length) {
        showToast('请先选择答案');
        return;
      }
      isCorrect = gradeChoice(q, draft);
    }

    state.revealedPractice[q.id] = true;
    const prevWrong = state.progress.objective[q.id]?.wrongCount || 0;
    state.progress.objective[q.id] = {
      status: isCorrect ? 'correct' : 'wrong',
      userValue: state.draftSelection[q.id],
      wrongCount: isCorrect ? prevWrong : prevWrong + 1,
      updatedAt: Date.now()
    };
    saveProgress();
    state.stageDir = 'none';
    render();

    if (!isCorrect) {
      const card = document.getElementById('quiz-stage-card');
      if (card) {
        card.classList.remove('anim-shake');
        void card.offsetWidth;
        card.classList.add('anim-shake');
      }
    }
  }

  function handleOptionClick(optKey) {
    const q = state.queue[state.currentIndex];
    if (!q || state.quizMode === 'study') return;
    if (state.quizMode === 'exam' && state.examSubmitted) return;
    if (state.quizMode === 'practice' && state.revealedPractice[q.id]) return;

    const bucket = state.quizMode === 'exam' ? state.examAnswers : state.draftSelection;
    if (q.type === 'single') {
      bucket[q.id] = [optKey];
      if (state.quizMode === 'practice') {
        submitPracticeQuestion(q);
      } else {
        state.stageDir = 'none';
        render();
      }
    } else {
      const cur = new Set(Array.isArray(bucket[q.id]) ? bucket[q.id] : []);
      if (cur.has(optKey)) cur.delete(optKey);
      else cur.add(optKey);
      bucket[q.id] = [...cur];
      state.stageDir = 'none';
      render();
    }
  }

  function navigateQuestion(delta) {
    const nextIdx = state.currentIndex + delta;
    if (nextIdx < 0 || nextIdx >= state.queue.length) return;
    state.stageDir = delta > 0 ? 'next' : 'prev';
    state.currentIndex = nextIdx;
    render();
  }

  // ==================== Render & Event Binding ====================
  function render() {
    const root = document.getElementById('app-root');
    if (!root) return;
    if (state.view === 'overview') root.innerHTML = renderOverview();
    else if (state.view === 'practice') root.innerHTML = renderObjectiveView();
    else if (state.view === 'short') root.innerHTML = renderShortAnswersView();
    else if (state.view === 'cases') root.innerHTML = renderCasesView();
    else if (state.view === 'notebook') root.innerHTML = renderNotebookView();

    bindViewEvents();
    requestAnimationFrame(() => {
      syncAllSegmented(false);
      observeReveals();
    });
  }

  function bindViewEvents() {
    const root = document.getElementById('app-root');

    // Overview actions
    root.querySelector('#hero-start-practice')?.addEventListener('click', () => launchPracticePreset({ mode: 'practice' }));
    root.querySelector('#hero-mock-exam')?.addEventListener('click', launchMockExam30);
    root.querySelector('#callout-mock-exam')?.addEventListener('click', launchMockExam30);
    root.querySelector('#hero-go-cases')?.addEventListener('click', () => {
      state.activeCaseId = 'case-property';
      switchView('cases');
    });
    root.querySelector('#overview-drill-wrong')?.addEventListener('click', () => launchPracticePreset({ status: 'wrong' }));

    root.querySelectorAll('[data-jump-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.jumpView));
    });
    root.querySelectorAll('[data-launch-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => launchPracticePreset({ chapter: btn.dataset.launchChapter }));
    });

    // Objective workspace controls
    root.querySelectorAll('[data-quiz-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.quizMode;
        if (mode === state.quizMode) return;
        state.quizMode = mode;
        state.stageDir = 'none';
        if (mode === 'exam') {
          state.examActive = true;
          state.examSubmitted = false;
          state.examAnswers = {};
          startExamTimer();
          showToast('已切换到模拟测验模式，开始计时');
        } else {
          stopExamTimer();
          state.examActive = false;
          state.examSubmitted = false;
        }
        render();
      });
    });

    root.querySelector('#filter-chapter')?.addEventListener('change', (e) => {
      state.filterChapter = e.target.value;
      rebuildQueue(true);
      render();
    });
    root.querySelector('#filter-type')?.addEventListener('change', (e) => {
      state.filterType = e.target.value;
      rebuildQueue(true);
      render();
    });
    root.querySelector('#filter-status')?.addEventListener('change', (e) => {
      state.filterStatus = e.target.value;
      rebuildQueue(true);
      render();
    });
    root.querySelector('#toggle-shuffle')?.addEventListener('click', () => {
      state.shuffled = !state.shuffled;
      rebuildQueue(true);
      render();
      showToast(state.shuffled ? '已开启随机打乱题序' : '已恢复原卷顺序');
    });
    root.querySelector('#reset-filters-btn')?.addEventListener('click', () => {
      launchPracticePreset({ mode: state.quizMode });
    });

    root.querySelectorAll('[data-opt-key]').forEach((btn) => {
      btn.addEventListener('click', () => handleOptionClick(btn.dataset.optKey));
    });

    root.querySelectorAll('[data-blank-idx]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const q = state.queue[state.currentIndex];
        if (!q) return;
        const idx = Number(e.target.dataset.blankIdx);
        const bucket = state.quizMode === 'exam' ? state.examAnswers : state.draftSelection;
        const arr = Array.isArray(bucket[q.id]) ? [...bucket[q.id]] : q.blanks.map(() => '');
        arr[idx] = e.target.value;
        bucket[q.id] = arr;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const q = state.queue[state.currentIndex];
          const idx = Number(e.target.dataset.blankIdx);
          if (q && idx < q.blanks.length - 1) {
            document.getElementById(`fill-input-${idx + 1}`)?.focus();
          } else if (state.quizMode === 'practice') {
            if (state.revealedPractice[q.id]) navigateQuestion(1);
            else submitPracticeQuestion(q);
          } else if (state.quizMode === 'exam') {
            navigateQuestion(1);
          }
        }
      });
    });

    root.querySelector('#submit-answer-btn')?.addEventListener('click', () => {
      submitPracticeQuestion(state.queue[state.currentIndex]);
    });
    root.querySelector('#next-after-submit-btn')?.addEventListener('click', () => {
      if (state.currentIndex < state.queue.length - 1) navigateQuestion(1);
      else showToast('已完成当前筛选队列全部题目！');
    });
    root.querySelector('#submit-exam-btn')?.addEventListener('click', submitCurrentExam);
    root.querySelector('#prev-q-btn')?.addEventListener('click', () => navigateQuestion(-1));
    root.querySelector('#next-q-btn')?.addEventListener('click', () => navigateQuestion(1));
    root.querySelector('#stage-open-sheet')?.addEventListener('click', openSheetDrawer);
    root.querySelector('#retry-q-btn')?.addEventListener('click', () => {
      const q = state.queue[state.currentIndex];
      if (!q) return;
      delete state.revealedPractice[q.id];
      delete state.draftSelection[q.id];
      state.stageDir = 'none';
      render();
    });
    root.querySelector('#toggle-bookmark-btn')?.addEventListener('click', () => {
      const q = state.queue[state.currentIndex];
      if (!q) return;
      state.progress.bookmarks[q.id] = !state.progress.bookmarks[q.id];
      saveProgress();
      state.stageDir = 'none';
      render();
      showToast(state.progress.bookmarks[q.id] ? '已加入重点收藏' : '已取消收藏');
    });

    // Short-answer workspace controls
    const saSearchEl = root.querySelector('#sa-search-input');
    if (saSearchEl) {
      saSearchEl.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.saSearch = e.target.value;
        render();
        const nextInp = document.getElementById('sa-search-input');
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(pos, pos);
        }
      });
    }
    root.querySelector('#sa-filter-select')?.addEventListener('change', (e) => {
      state.saFilter = e.target.value;
      render();
    });
    root.querySelector('#toggle-cloze-mode')?.addEventListener('click', () => {
      state.saClozeMode = !state.saClozeMode;
      state.saRevealedCloze = {};
      render();
      showToast(state.saClozeMode ? '已开启核心考点挖空，点击模糊胶囊揭晓' : '已关闭挖空模式');
    });
    root.querySelector('#sa-expand-all')?.addEventListener('click', () => {
      BANK.shortAnswers.forEach((sa) => (state.saExpanded[sa.id] = true));
      render();
    });
    root.querySelector('#sa-collapse-all')?.addEventListener('click', () => {
      state.saExpanded = {};
      render();
    });
    root.querySelectorAll('[data-sa-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.saToggle;
        state.saExpanded[id] = !state.saExpanded[id];
        render();
      });
    });
    root.querySelectorAll('[data-sa-reveal-all]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.sa-card');
        card?.querySelectorAll('.cloze-pill').forEach((pill) => {
          state.saRevealedCloze[pill.dataset.clozeKey] = true;
          pill.classList.add('is-revealed');
        });
      });
    });
    root.querySelectorAll('[data-cloze-key]').forEach((pill) => {
      pill.addEventListener('click', () => {
        const k = pill.dataset.clozeKey;
        state.saRevealedCloze[k] = !state.saRevealedCloze[k];
        pill.classList.toggle('is-revealed', state.saRevealedCloze[k]);
      });
    });
    root.querySelectorAll('[data-sa-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.saRate;
        const rating = btn.dataset.rating;
        const existing = state.progress.shortAnswers[id] || {};
        state.progress.shortAnswers[id] = Object.assign({}, existing, { rating });
        saveProgress();
        render();
      });
    });
    root.querySelectorAll('[data-sa-draft]').forEach((ta) => {
      ta.addEventListener('input', (e) => {
        const id = e.target.dataset.saDraft;
        const existing = state.progress.shortAnswers[id] || {};
        state.progress.shortAnswers[id] = Object.assign({}, existing, { draft: e.target.value });
        saveProgress();
      });
    });

    // Case study studio controls
    root.querySelectorAll('[data-select-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCaseId = btn.dataset.selectCase;
        render();
      });
    });
    root.querySelectorAll('[data-diag-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDiagramTab = btn.dataset.diagTab;
        render();
      });
    });
    root.querySelectorAll('[data-dfd-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.dfdLevel = Number(btn.dataset.dfdLevel);
        render();
      });
    });
    root.querySelector('#toggle-schema-mask')?.addEventListener('click', () => {
      state.schemaMasked = !state.schemaMasked;
      render();
    });
    root.querySelectorAll('[data-case-check]').forEach((cb) => {
      cb.addEventListener('change', (e) => {
        const cid = e.target.dataset.caseCheck;
        const idx = e.target.dataset.checkIdx;
        state.progress.caseChecks[cid] = state.progress.caseChecks[cid] || {};
        state.progress.caseChecks[cid][idx] = e.target.checked;
        saveProgress();
        render();
      });
    });
    root.querySelectorAll('[data-toggle-guide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleGuide;
        state.caseGuideOpen[id] = !state.caseGuideOpen[id];
        render();
      });
    });

    // Notebook controls
    root.querySelectorAll('[data-nb-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.notebookTab = btn.dataset.nbTab;
        render();
      });
    });
    root.querySelector('#drill-all-wrong-btn')?.addEventListener('click', () => {
      launchPracticePreset({ mode: 'practice', status: 'wrong' });
    });
    root.querySelectorAll('[data-jump-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        launchPracticePreset({ mode: 'practice', status: btn.dataset.jumpMode, jumpId: btn.dataset.jumpQ });
      });
    });
    root.querySelectorAll('[data-clear-wrong]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.clearWrong;
        if (state.progress.objective[id]) {
          state.progress.objective[id].status = 'correct';
          saveProgress();
          render();
          showToast('已标记掌握并移出错题本');
        }
      });
    });
    root.querySelectorAll('[data-clear-bookmark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        delete state.progress.bookmarks[btn.dataset.clearBookmark];
        saveProgress();
        render();
      });
    });
    root.querySelectorAll('[data-jump-sa]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.jumpSa;
        state.saExpanded[id] = true;
        state.saFilter = 'all';
        state.saSearch = '';
        switchView('short');
        setTimeout(() => {
          document.querySelector(`[data-sa-id="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      });
    });
  }

  // ==================== Global Chrome & Keyboard Shortcuts ====================
  function initGlobalListeners() {
    document.getElementById('brand-home')?.addEventListener('click', () => switchView('overview'));

    document.querySelectorAll('#main-nav .segmented-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('open-sheet-btn')?.addEventListener('click', openSheetDrawer);
    document.getElementById('close-sheet-btn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('open-help-btn')?.addEventListener('click', openHelpModal);
    document.getElementById('close-help-btn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('backdrop')?.addEventListener('click', closeAllOverlays);

    document.getElementById('sheet-grid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sheet-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.sheetIdx);
      state.stageDir = idx > state.currentIndex ? 'next' : 'prev';
      state.currentIndex = idx;
      closeAllOverlays();
      if (state.view !== 'practice') switchView('practice');
      else render();
    });

    // Data Export / Import / Reset
    document.getElementById('export-data-btn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `se-quiz-progress-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('学习进度已导出为 JSON');
    });

    document.getElementById('import-data-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state.progress = Object.assign(defaultProgress(), parsed);
          saveProgress();
          closeAllOverlays();
          render();
          showToast('学习进度已成功导入');
        } catch {
          showToast('导入失败：JSON 格式无效');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('reset-data-btn')?.addEventListener('click', () => {
      if (!window.confirm('确认清空全部刷题记录、错题本、收藏夹与简答自评吗？')) return;
      state.progress = defaultProgress();
      state.revealedPractice = {};
      state.draftSelection = {};
      state.examAnswers = {};
      saveProgress();
      closeAllOverlays();
      render();
      showToast('已清空全部学习记录');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
        return;
      }

      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (state.view !== 'practice') return;

      const q = state.queue[state.currentIndex];
      if (!q) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateQuestion(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateQuestion(-1);
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        openSheetDrawer();
      } else if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        state.progress.bookmarks[q.id] = !state.progress.bookmarks[q.id];
        saveProgress();
        state.stageDir = 'none';
        render();
        showToast(state.progress.bookmarks[q.id] ? '已加入重点收藏' : '已取消收藏');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (state.quizMode === 'practice') {
          if (state.revealedPractice[q.id]) navigateQuestion(1);
          else submitPracticeQuestion(q);
        } else {
          navigateQuestion(1);
        }
      } else if (q.type !== 'fill') {
        const keyMap = { a: 'A', b: 'B', c: 'C', d: 'D', '1': 'A', '2': 'B', '3': 'C', '4': 'D' };
        const mapped = keyMap[e.key.toLowerCase()];
        if (mapped) {
          e.preventDefault();
          handleOptionClick(mapped);
        }
      }
    });

    window.addEventListener('resize', () => syncAllSegmented(true));
  }

  // ==================== Boot ====================
  function boot() {
    updateNavBadges();
    rebuildQueue(true);
    initGlobalListeners();
    render();
    requestAnimationFrame(() => syncAllSegmented(true));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncAllSegmented(true));
    }
  }

  // Expose tiny grading hook for automated verification if needed
  window.SE_APP_UTILS = { normalizeAnswer, gradeFill, gradeChoice };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
