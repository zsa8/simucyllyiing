/**
 * RuangKomentar — Simulasi Interaktif Multi-Kasus (5 Titik Keputusan per Kasus)
 * Dirancang untuk dipandu guru di depan kelas maupun dimainkan mandiri oleh siswa tanpa login.
 */

const ATTITUDE_SUMMARY_META = {
  diamkan: { label: "Diamkan", chipClass: "chip-neutral", protective: false },
  nimbrung: { label: "Ikut Nimbrung", chipClass: "chip-danger", protective: false },
  bela: { label: "Bela Korban", chipClass: "chip-safe", protective: true },
  laporkan: { label: "Laporkan", chipClass: "chip-report", protective: true }
};

const state = {
  selectedCaseIndex: 0,
  currentStageIndex: 0,
  teacherMode: false,
  projectorMode: false,
  // Menyimpan pilihan pertama siswa di tiap tahap agar refleksi akhir tetap akurat meski guru/siswa mencoba pilihan lain
  recordedChoices: {},
  activeChoice: null
};

// DOM References
const el = {
  introScreen: document.getElementById("introScreen"),
  caseGrid: document.getElementById("caseGrid"),
  caseCountBadge: document.getElementById("caseCountBadge"),

  scenarioScreen: document.getElementById("scenarioScreen"),
  summaryScreen: document.getElementById("summaryScreen"),
  progressWrap: document.getElementById("progressWrap"),
  progressCaseTitle: document.getElementById("progressCaseTitle"),
  progressText: document.getElementById("progressText"),
  stageTopicText: document.getElementById("stageTopicText"),
  progressSteps: document.getElementById("progressSteps"),

  btnTeacherMode: document.getElementById("btnTeacherMode"),
  btnProjectorMode: document.getElementById("btnProjectorMode"),
  btnRestartTop: document.getElementById("btnRestartTop"),
  btnPlayAgain: document.getElementById("btnPlayAgain"),
  btnChooseOtherCase: document.getElementById("btnChooseOtherCase"),

  postAvatar: document.getElementById("postAvatar"),
  postAuthorName: document.getElementById("postAuthorName"),
  postHandle: document.getElementById("postHandle"),
  postTime: document.getElementById("postTime"),
  postBadge: document.getElementById("postBadge"),
  postText: document.getElementById("postText"),
  postMediaIcon: document.getElementById("postMediaIcon"),
  postMediaTitle: document.getElementById("postMediaTitle"),
  postMediaSubtitle: document.getElementById("postMediaSubtitle"),

  likeCount: document.getElementById("likeCount"),
  commentCount: document.getElementById("commentCount"),
  moodBadge: document.getElementById("moodBadge"),
  commentList: document.getElementById("commentList"),

  teacherBox: document.getElementById("teacherBox"),
  teacherPromptText: document.getElementById("teacherPromptText"),

  choicePanel: document.getElementById("choicePanel"),
  checkpointLabel: document.getElementById("checkpointLabel"),
  scenarioQuestionTitle: document.getElementById("scenarioQuestionTitle"),
  scenarioContext: document.getElementById("scenarioContext"),
  choicesList: document.getElementById("choicesList"),

  feedbackPanel: document.getElementById("feedbackPanel"),
  impactBadge: document.getElementById("impactBadge"),
  chosenLabel: document.getElementById("chosenLabel"),
  consequenceText: document.getElementById("consequenceText"),
  cyberbullyingTitle: document.getElementById("cyberbullyingTitle"),
  cyberbullyingReason: document.getElementById("cyberbullyingReason"),
  attitudeLesson: document.getElementById("attitudeLesson"),
  btnTryOther: document.getElementById("btnTryOther"),
  btnNextStage: document.getElementById("btnNextStage"),

  summaryCaseLabel: document.getElementById("summaryCaseLabel"),
  summaryHeadline: document.getElementById("summaryHeadline"),
  summarySubtitle: document.getElementById("summarySubtitle"),
  summaryStats: document.getElementById("summaryStats"),
  timelineList: document.getElementById("timelineList")
};

function getActiveCase() {
  return CASES[state.selectedCaseIndex];
}

function getActiveStages() {
  return getActiveCase().stages;
}

function init() {
  renderCaseSelector();

  el.btnRestartTop.addEventListener("click", resetToIntro);
  el.btnPlayAgain.addEventListener("click", () => startCase(state.selectedCaseIndex));
  el.btnChooseOtherCase.addEventListener("click", resetToIntro);

  el.btnTeacherMode.addEventListener("click", toggleTeacherMode);
  el.btnProjectorMode.addEventListener("click", toggleProjectorMode);

  el.btnTryOther.addEventListener("click", reopenChoicesForCurrentStage);
  el.btnNextStage.addEventListener("click", goToNextStage);
}

function renderCaseSelector() {
  el.caseCountBadge.textContent = `${CASES.length} Kasus Tersedia`;
  el.caseGrid.innerHTML = "";

  CASES.forEach((caseItem, index) => {
    const card = document.createElement("article");
    card.className = "case-card";

    const top = document.createElement("div");

    const topRow = document.createElement("div");
    topRow.className = "case-card-top";

    const category = document.createElement("span");
    category.className = "case-category";
    category.textContent = caseItem.category;

    const stagesPill = document.createElement("span");
    stagesPill.className = "case-stages-pill";
    stagesPill.textContent = `Kasus ${index + 1} • ${caseItem.stages.length} Titik Keputusan`;

    topRow.appendChild(category);
    topRow.appendChild(stagesPill);

    const title = document.createElement("h4");
    title.className = "case-card-title";
    title.textContent = caseItem.title;

    const desc = document.createElement("p");
    desc.className = "case-card-desc";
    desc.textContent = caseItem.summary;

    top.appendChild(topRow);
    top.appendChild(title);
    top.appendChild(desc);

    const bottom = document.createElement("div");
    bottom.className = "case-card-meta";

    const character = document.createElement("span");
    character.className = "case-character";
    character.textContent = `Tokoh: ${caseItem.post.author} (${caseItem.post.handle})`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-primary case-play-btn";
    btn.textContent = "Mainkan Kasus Ini →";
    btn.addEventListener("click", () => startCase(index));

    bottom.appendChild(character);
    bottom.appendChild(btn);

    card.appendChild(top);
    card.appendChild(bottom);
    el.caseGrid.appendChild(card);
  });
}

function toggleTeacherMode() {
  state.teacherMode = !state.teacherMode;
  el.btnTeacherMode.setAttribute("aria-pressed", String(state.teacherMode));
  el.teacherBox.classList.toggle("hidden", !state.teacherMode);
}

function toggleProjectorMode() {
  state.projectorMode = !state.projectorMode;
  el.btnProjectorMode.setAttribute("aria-pressed", String(state.projectorMode));
  document.body.classList.toggle("projector-mode", state.projectorMode);
}

function startCase(caseIndex) {
  state.selectedCaseIndex = caseIndex;
  state.currentStageIndex = 0;
  state.recordedChoices = {};
  state.activeChoice = null;

  renderPostHeader();

  el.introScreen.classList.add("hidden");
  el.summaryScreen.classList.add("hidden");
  el.scenarioScreen.classList.remove("hidden");
  el.progressWrap.classList.remove("hidden");
  el.btnRestartTop.classList.remove("hidden");

  renderStage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPostHeader() {
  const { post } = getActiveCase();
  el.postAvatar.textContent = post.initials;
  el.postAuthorName.textContent = post.author;
  el.postHandle.textContent = post.handle;
  el.postTime.textContent = post.time;
  el.postBadge.textContent = post.badge;
  el.postText.textContent = post.text;
  el.postMediaIcon.textContent = post.mediaIcon;
  el.postMediaTitle.textContent = post.mediaTitle;
  el.postMediaSubtitle.textContent = post.mediaSubtitle;
}

function resetToIntro() {
  state.currentStageIndex = 0;
  state.recordedChoices = {};
  state.activeChoice = null;

  el.scenarioScreen.classList.add("hidden");
  el.summaryScreen.classList.add("hidden");
  el.progressWrap.classList.add("hidden");
  el.btnRestartTop.classList.add("hidden");
  el.introScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderProgress() {
  const activeCase = getActiveCase();
  const stages = activeCase.stages;
  const idx = state.currentStageIndex;
  const stage = stages[idx];

  el.progressCaseTitle.textContent = activeCase.title;
  el.progressText.textContent = `Titik Keputusan ${idx + 1} dari ${stages.length}`;
  el.stageTopicText.textContent = stage.topic;
  el.progressSteps.setAttribute("aria-valuemax", String(stages.length));
  el.progressSteps.setAttribute("aria-valuenow", String(idx + 1));

  el.progressSteps.innerHTML = "";
  stages.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "progress-dot";
    if (i < idx) dot.classList.add("done");
    else if (i === idx) dot.classList.add("active");
    dot.textContent = String(i + 1);
    el.progressSteps.appendChild(dot);

    if (i < stages.length - 1) {
      const line = document.createElement("div");
      line.className = "progress-line";
      if (i < idx) line.classList.add("done");
      el.progressSteps.appendChild(line);
    }
  });
}

function createCommentElement(comment, options = {}) {
  const { isOld = false, isOutcome = false, outcomeTone = "" } = options;
  const item = document.createElement("div");
  item.className = "comment-item";
  if (isOld) item.classList.add("is-old");
  if (comment.isNew) item.classList.add("is-new");
  if (isOutcome) {
    item.classList.add("is-outcome", `outcome-${outcomeTone}`);
  }

  const avatar = document.createElement("div");
  avatar.className = `avatar ${comment.avatarClass}`;
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = comment.initials;

  const content = document.createElement("div");
  content.className = "comment-content";

  const meta = document.createElement("div");
  meta.className = "comment-meta";

  const author = document.createElement("span");
  author.className = "comment-author";
  author.textContent = comment.author;
  meta.appendChild(author);

  if (comment.isNew && !isOld) {
    const tag = document.createElement("span");
    tag.className = "comment-tag tag-new";
    tag.textContent = "Komentar Baru";
    meta.appendChild(tag);
  }

  if (isOutcome) {
    const tag = document.createElement("span");
    tag.className = "comment-tag tag-flagged";
    tag.textContent = "Akibat Pilihanmu";
    meta.appendChild(tag);
  }

  const text = document.createElement("p");
  text.className = "comment-text";
  text.textContent = comment.text;

  content.appendChild(meta);
  content.appendChild(text);

  if (comment.reactions) {
    const react = document.createElement("div");
    react.className = "comment-reactions";
    react.textContent = comment.reactions;
    content.appendChild(react);
  }

  item.appendChild(avatar);
  item.appendChild(content);
  return item;
}

function renderCommentThread(outcomeChoice = null) {
  el.commentList.innerHTML = "";
  const stages = getActiveStages();
  const idx = state.currentStageIndex;

  // Tampilkan seluruh komentar dari tahap sebelumnya (meredupkan yang lama agar fokus ke momen saat ini)
  for (let s = 0; s <= idx; s++) {
    const stageData = stages[s];
    const isPastStage = s < idx;
    stageData.comments.forEach((c) => {
      el.commentList.appendChild(createCommentElement(c, { isOld: isPastStage }));
    });
  }

  // Jika user sudah memilih sikap di tahap ini, tampilkan dampak langsungnya di bawah utas
  if (outcomeChoice) {
    const outcomeEl = createCommentElement(outcomeChoice.outcomeComment, {
      isOutcome: true,
      outcomeTone: outcomeChoice.impactTone
    });
    el.commentList.appendChild(outcomeEl);
    outcomeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function renderStage() {
  const stages = getActiveStages();
  const stage = stages[state.currentStageIndex];
  state.activeChoice = null;

  renderProgress();

  // Update stats & mood
  el.likeCount.textContent = String(stage.stats.likes);
  el.commentCount.textContent = String(stage.stats.comments);
  el.moodBadge.textContent = stage.stats.moodLabel;
  el.moodBadge.className = `mood-pill ${stage.stats.moodClass}`;

  // Teacher prompt
  el.teacherPromptText.textContent = stage.teacherPrompt;

  // Render thread without outcome yet
  renderCommentThread(null);

  // Render decision prompt
  el.checkpointLabel.textContent = `Titik Keputusan ${stage.id} dari ${stages.length}`;
  el.scenarioQuestionTitle.textContent = stage.questionTitle;
  el.scenarioContext.textContent = stage.context;

  el.choicesList.innerHTML = "";
  stage.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.choiceKey = choice.key;

    const icon = document.createElement("span");
    icon.className = "choice-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = choice.icon;

    const body = document.createElement("div");
    body.className = "choice-body";

    const title = document.createElement("span");
    title.className = "choice-title";
    title.textContent = choice.title;

    const desc = document.createElement("span");
    desc.className = "choice-desc";
    desc.textContent = choice.desc;

    body.appendChild(title);
    body.appendChild(desc);
    btn.appendChild(icon);
    btn.appendChild(body);

    btn.addEventListener("click", () => handleSelectChoice(choice));
    el.choicesList.appendChild(btn);
  });

  el.choicePanel.classList.remove("hidden");
  el.feedbackPanel.classList.add("hidden");
}

function handleSelectChoice(choice) {
  const stages = getActiveStages();
  const stage = stages[state.currentStageIndex];
  state.activeChoice = choice;

  // Catat pilihan pertama di tiap tahap untuk ringkasan akhir
  if (!state.recordedChoices[stage.id]) {
    state.recordedChoices[stage.id] = choice;
  }

  // Perbarui utas komentar dengan dampak pilihan
  renderCommentThread(choice);

  if (choice.impactTone === "safe" || choice.impactTone === "report") {
    el.moodBadge.textContent = "Suasana: Mulai Terkendali";
    el.moodBadge.className = "mood-pill mood-calm";
  } else {
    el.moodBadge.textContent = "Suasana: Makin Memanas";
    el.moodBadge.className = "mood-pill mood-hot";
  }

  // Isi panel umpan balik
  el.impactBadge.textContent = choice.impactLabel;
  el.impactBadge.className = `impact-badge impact-${choice.impactTone}`;
  el.chosenLabel.textContent = `Pilihanmu: ${choice.icon} ${choice.label}`;

  el.consequenceText.textContent = choice.consequence;
  el.cyberbullyingTitle.textContent = choice.cyberbullyingTitle;
  el.cyberbullyingReason.textContent = choice.cyberbullyingReason;
  el.attitudeLesson.textContent = choice.attitudeLesson;

  const isLastStage = state.currentStageIndex === stages.length - 1;
  el.btnNextStage.textContent = isLastStage
    ? "Lihat Ringkasan & Refleksi Kelas →"
    : `Lanjut ke Tahap ${state.currentStageIndex + 2} →`;

  el.choicePanel.classList.add("hidden");
  el.feedbackPanel.classList.remove("hidden");
}

function reopenChoicesForCurrentStage() {
  const stage = getActiveStages()[state.currentStageIndex];
  el.moodBadge.textContent = stage.stats.moodLabel;
  el.moodBadge.className = `mood-pill ${stage.stats.moodClass}`;
  renderCommentThread(null);
  el.feedbackPanel.classList.add("hidden");
  el.choicePanel.classList.remove("hidden");
}

function goToNextStage() {
  const stages = getActiveStages();
  if (state.currentStageIndex < stages.length - 1) {
    state.currentStageIndex += 1;
    renderStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    renderSummary();
  }
}

function renderSummary() {
  const activeCase = getActiveCase();
  const stages = activeCase.stages;

  el.scenarioScreen.classList.add("hidden");
  el.progressWrap.classList.add("hidden");
  el.summaryScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });

  el.summaryCaseLabel.textContent = `Kasus Selesai: ${activeCase.title} • ${stages.length} Titik Keputusan`;

  let protectiveCount = 0;
  let passiveCount = 0;
  let harmfulCount = 0;

  stages.forEach((stage) => {
    const picked = state.recordedChoices[stage.id];
    if (!picked) return;
    if (picked.key === "bela" || picked.key === "laporkan") protectiveCount += 1;
    else if (picked.key === "diamkan") passiveCount += 1;
    else harmfulCount += 1;
  });

  if (protectiveCount === stages.length) {
    el.summaryHeadline.textContent = "Pelindung Ruang Digital yang Sigap! 🛡️";
    el.summarySubtitle.textContent =
      `Di semua ${stages.length} titik kritis pada kasus "${activeCase.title}", kamu memilih sikap aktif untuk membela korban dan melaporkan perundungan.`;
  } else if (protectiveCount >= 3) {
    el.summaryHeadline.textContent = "Sudah Peka, Masih Bisa Lebih Konsisten 💪";
    el.summarySubtitle.textContent =
      `Pada kasus "${activeCase.title}", kamu beberapa kali mengambil langkah melindungi ${activeCase.post.author}. Mari diskusikan bersama kelas apa yang membuat seseorang kadang ragu bertindak di momen lainnya.`;
  } else {
    el.summaryHeadline.textContent = "Saatnya Refleksi Bersama Kelas 🔍";
    el.summarySubtitle.textContent =
      `Dari kasus "${activeCase.title}", kita melihat betapa cepatnya ejekan kecil berubah jadi ancaman serius ketika dibiarkan atau ikut ditertawakan. Yuk, coba ulangi atau pilih kasus lain!`;
  }

  el.summaryStats.innerHTML = `
    <div class="stat-card">
      <div class="stat-value">${protectiveCount}/${stages.length}</div>
      <div class="stat-label">Sikap Aktif Melindungi (Bela / Laporkan)</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${passiveCount}/${stages.length}</div>
      <div class="stat-label">Sikap Diam (Bystander Pasif)</div>
    </div>
    <div class="stat-card">
      <div class="stat-value">${harmfulCount}/${stages.length}</div>
      <div class="stat-label">Ikut Nimbrung (Memperparah)</div>
    </div>
  `;

  el.timelineList.innerHTML = "";
  stages.forEach((stage) => {
    const picked = state.recordedChoices[stage.id];
    const meta = ATTITUDE_SUMMARY_META[picked.key];

    const item = document.createElement("div");
    item.className = "timeline-item";

    const main = document.createElement("div");
    main.className = "timeline-item-main";

    const title = document.createElement("strong");
    title.textContent = `${stage.topic} — ${stage.questionTitle}`;

    const desc = document.createElement("span");
    desc.textContent = picked.attitudeLesson;

    main.appendChild(title);
    main.appendChild(desc);

    const chip = document.createElement("span");
    chip.className = `chip ${meta.chipClass}`;
    chip.textContent = `${picked.icon} ${meta.label}`;

    item.appendChild(main);
    item.appendChild(chip);
    el.timelineList.appendChild(item);
  });
}

init();
