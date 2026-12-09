(function () {
  "use strict";

  const DATA = window.QUIZ_DATA;
  const QUESTIONS = DATA.questions;

  // Build deterministic unique video assignments per question & option
  // - Each question gets a distinct right video (cycling through all 12 right videos)
  // - Each wrong option within a question gets a distinct wrong video (cycling through all 10 wrong videos)
  const mediaAssignments = (() => {
    let wrongCursor = 0;
    return QUESTIONS.map((q, qIdx) => {
      const rightVideo = DATA.rightVideos[qIdx % DATA.rightVideos.length];
      const wrongMap = {};
      q.options.forEach((opt) => {
        if (opt.key !== q.correctKey) {
          wrongMap[opt.key] = DATA.wrongVideos[wrongCursor % DATA.wrongVideos.length];
          wrongCursor += 1;
        }
      });
      return { rightVideo, wrongMap };
    });
  })();

  // Application State
  const state = {
    screen: "intro", // "intro" | "rules" | "quiz" | "end"
    currentIndex: 0,
    questionStates: QUESTIONS.map(() => ({
      optionsRevealed: false,
      wrongTried: new Set(),
      solved: false,
      firstTryCorrect: false,
      lastVideoSrc: null
    })),
    videoMuted: false
  };

  // DOM References
  const screens = {
    intro: document.getElementById("introScreen"),
    rules: document.getElementById("rulesScreen"),
    quiz: document.getElementById("quizScreen"),
    end: document.getElementById("endScreen")
  };

  const brandHome = document.getElementById("brandHome");
  const navRulesBtn = document.getElementById("navRulesBtn");
  const introNextBtn = document.getElementById("introNextBtn");
  const rulesBackBtn = document.getElementById("rulesBackBtn");
  const rulesStartBtn = document.getElementById("rulesStartBtn");
  const rulesList = document.getElementById("rulesList");

  // Huss Huss Audio Elements
  const hussAudio = document.getElementById("hussAudio");
  const hussPlayBtn = document.getElementById("hussPlayBtn");
  const hussPlayIcon = document.getElementById("hussPlayIcon");
  const hussPlayLabel = document.getElementById("hussPlayLabel");
  const hussPauseBtn = document.getElementById("hussPauseBtn");
  const hussPauseIcon = document.getElementById("hussPauseIcon");
  const hussPauseLabel = document.getElementById("hussPauseLabel");
  const hussMuteBtn = document.getElementById("hussMuteBtn");
  const hussMuteIcon = document.getElementById("hussMuteIcon");
  const hussMuteLabel = document.getElementById("hussMuteLabel");
  const hussEq = document.getElementById("hussEq");

  const rulesHussBtn = document.getElementById("rulesHussBtn");
  const rulesHussText = document.getElementById("rulesHussText");
  const rulesHussControls = document.getElementById("rulesHussControls");
  const rulesPauseBtn = document.getElementById("rulesPauseBtn");
  const rulesMuteBtn = document.getElementById("rulesMuteBtn");

  // Audio 2 Elements (chaliye-shuru-karte-hai_jD4Gwwq.mp3)
  const audio2 = document.getElementById("audio2");
  const rulesAudio2Btn = document.getElementById("rulesAudio2Btn");
  const rulesAudio2Icon = document.getElementById("rulesAudio2Icon");
  const rulesAudio2Text = document.getElementById("rulesAudio2Text");
  const rulesAudio2Controls = document.getElementById("rulesAudio2Controls");
  const rulesAudio2PauseBtn = document.getElementById("rulesAudio2PauseBtn");
  const rulesAudio2MuteBtn = document.getElementById("rulesAudio2MuteBtn");

  const endHussBtn = document.getElementById("endHussBtn");
  const endHussText = document.getElementById("endHussText");
  const endHussControls = document.getElementById("endHussControls");
  const endPauseBtn = document.getElementById("endPauseBtn");
  const endMuteBtn = document.getElementById("endMuteBtn");

  // Quiz Elements
  const qCounter = document.getElementById("qCounter");
  const qDifficulty = document.getElementById("qDifficulty");
  const qOrigNum = document.getElementById("qOrigNum");
  const resetQuestionBtn = document.getElementById("resetQuestionBtn");
  const questionStepper = document.getElementById("questionStepper");
  const questionText = document.getElementById("questionText");
  const revealStage = document.getElementById("revealStage");
  const revealOptionsBtn = document.getElementById("revealOptionsBtn");
  const optionsGrid = document.getElementById("optionsGrid");
  const feedbackBanner = document.getElementById("feedbackBanner");
  const feedbackBadge = document.getElementById("feedbackBadge");
  const feedbackWhy = document.getElementById("feedbackWhy");
  const replayAnswerVideoBtn = document.getElementById("replayAnswerVideoBtn");
  const prevQuestionBtn = document.getElementById("prevQuestionBtn");
  const nextQuestionBtn = document.getElementById("nextQuestionBtn");

  // End Screen Elements
  const endStats = document.getElementById("endStats");
  const endReviewBtn = document.getElementById("endReviewBtn");
  const endRestartBtn = document.getElementById("endRestartBtn");

  // Video Modal Elements
  const videoModal = document.getElementById("videoModal");
  const videoModalCard = document.getElementById("videoModalCard");
  const videoStatusPill = document.getElementById("videoStatusPill");
  const videoModalTitle = document.getElementById("videoModalTitle");
  const closeVideoModalBtn = document.getElementById("closeVideoModalBtn");
  const reactionVideo = document.getElementById("reactionVideo");
  const videoPlayPauseBtn = document.getElementById("videoPlayPauseBtn");
  const videoPlayPauseIcon = document.getElementById("videoPlayPauseIcon");
  const videoPlayPauseLabel = document.getElementById("videoPlayPauseLabel");
  const videoMuteBtn = document.getElementById("videoMuteBtn");
  const videoMuteIcon = document.getElementById("videoMuteIcon");
  const videoMuteLabel = document.getElementById("videoMuteLabel");
  const videoReplayBtn = document.getElementById("videoReplayBtn");
  const videoContinueBtn = document.getElementById("videoContinueBtn");

  // Ensure background video stays playing & muted
  const bgVideo = document.getElementById("bgVideo");
  if (bgVideo) {
    bgVideo.muted = true;
    bgVideo.play().catch(() => {});
  }

  // Screen Navigation
  function showScreen(name) {
    state.screen = name;
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });
    if (name === "quiz") {
      renderQuestion();
    } else if (name === "end") {
      renderEndStats();
    }
  }

  // Render Rules
  function renderRules() {
    rulesList.innerHTML = "";
    DATA.rules.forEach((rule) => {
      const li = document.createElement("li");
      li.className = "rule-item";
      li.innerHTML = `
        <div class="rule-num">${rule.number}</div>
        <div class="rule-content">
          <h3>${escapeHtml(rule.title)}</h3>
          <p>${escapeHtml(rule.text)}</p>
        </div>
      `;
      rulesList.appendChild(li);
    });
  }

  // Huss Huss Audio Logic
  function syncHussAudioUI() {
    const isPlaying = !hussAudio.paused && !hussAudio.ended;
    const hasStarted = isPlaying || (hussAudio.currentTime > 0 && !hussAudio.ended);
    const isMuted = hussAudio.muted;

    // Topbar controls
    hussPauseBtn.classList.toggle("hidden", !hasStarted);
    hussMuteBtn.classList.toggle("hidden", !hasStarted);
    hussEq.classList.toggle("hidden", !isPlaying);

    hussPlayIcon.textContent = isPlaying ? "🔊" : "▶";
    hussPlayLabel.textContent = isPlaying ? "PLAYING" : "HUSS HUSS";

    hussPauseIcon.textContent = isPlaying ? "⏸" : "▶";
    hussPauseLabel.textContent = isPlaying ? "Pause" : "Resume";

    hussMuteIcon.textContent = isMuted ? "🔊" : "🔇";
    hussMuteLabel.textContent = isMuted ? "Unmute" : "Mute";
    hussMuteBtn.classList.toggle("active-muted", isMuted);

    // Rules screen controls
    rulesHussControls.classList.toggle("hidden", !hasStarted);
    rulesHussText.textContent = isPlaying ? "RESTART HUSS HUSS SOUND" : "PLAY HUSS HUSS SOUND";
    rulesPauseBtn.textContent = isPlaying ? "⏸ Pause" : "▶ Resume";
    rulesMuteBtn.textContent = isMuted ? "🔊 Unmute" : "🔇 Mute";
    rulesMuteBtn.classList.toggle("is-active", isMuted);

    // End screen controls
    endHussControls.classList.toggle("hidden", !hasStarted);
    endHussText.textContent = isPlaying ? "RESTART HUSS HUSS SOUND" : "PLAY HUSS HUSS SOUND";
    endPauseBtn.textContent = isPlaying ? "⏸ Pause" : "▶ Resume";
    endMuteBtn.textContent = isMuted ? "🔊 Unmute" : "🔇 Mute";
    endMuteBtn.classList.toggle("is-active", isMuted);
  }

  function playHussSound(restartIfPlaying = false) {
    if (!audio2.paused) {
      audio2.pause();
      syncAudio2UI();
    }
    if (!hussAudio.paused && !restartIfPlaying) {
      hussAudio.pause();
      syncHussAudioUI();
      return;
    }
    if (restartIfPlaying || hussAudio.ended) {
      hussAudio.currentTime = 0;
    }
    hussAudio.play().then(syncHussAudioUI).catch(() => {});
  }

  function toggleHussPause() {
    if (hussAudio.paused) {
      if (!audio2.paused) {
        audio2.pause();
        syncAudio2UI();
      }
      hussAudio.play().then(syncHussAudioUI).catch(() => {});
    } else {
      hussAudio.pause();
      syncHussAudioUI();
    }
  }

  function toggleHussMute() {
    hussAudio.muted = !hussAudio.muted;
    syncHussAudioUI();
  }

  hussAudio.addEventListener("play", syncHussAudioUI);
  hussAudio.addEventListener("pause", syncHussAudioUI);
  hussAudio.addEventListener("ended", () => {
    hussAudio.currentTime = 0;
    syncHussAudioUI();
  });
  hussAudio.addEventListener("volumechange", syncHussAudioUI);

  // Audio 2 Logic (chaliye-shuru-karte-hai_jD4Gwwq.mp3)
  function syncAudio2UI() {
    const isPlaying = !audio2.paused && !audio2.ended;
    const hasStarted = isPlaying || (audio2.currentTime > 0 && !audio2.ended);
    const isMuted = audio2.muted;

    rulesAudio2Controls.classList.toggle("hidden", !hasStarted);
    rulesAudio2Icon.textContent = isPlaying ? "🔊" : "▶";
    rulesAudio2Text.textContent = isPlaying
      ? "RESTART AUDIO 2"
      : "AUDIO 2: CHALIYE SHURU KARTE HAI";
    rulesAudio2PauseBtn.textContent = isPlaying ? "⏸ Pause" : "▶ Resume";
    rulesAudio2MuteBtn.textContent = isMuted ? "🔊 Unmute" : "🔇 Mute";
    rulesAudio2MuteBtn.classList.toggle("is-active", isMuted);
  }

  function playAudio2() {
    if (!hussAudio.paused) {
      hussAudio.pause();
      syncHussAudioUI();
    }
    audio2.currentTime = 0;
    audio2.play().then(syncAudio2UI).catch(() => {});
  }

  function toggleAudio2Pause() {
    if (audio2.paused) {
      if (!hussAudio.paused) {
        hussAudio.pause();
        syncHussAudioUI();
      }
      audio2.play().then(syncAudio2UI).catch(() => {});
    } else {
      audio2.pause();
      syncAudio2UI();
    }
  }

  function toggleAudio2Mute() {
    audio2.muted = !audio2.muted;
    syncAudio2UI();
  }

  audio2.addEventListener("play", syncAudio2UI);
  audio2.addEventListener("pause", syncAudio2UI);
  audio2.addEventListener("ended", () => {
    audio2.currentTime = 0;
    syncAudio2UI();
  });
  audio2.addEventListener("volumechange", syncAudio2UI);

  // Quiz Rendering
  function renderStepper() {
    questionStepper.innerHTML = "";
    QUESTIONS.forEach((_, idx) => {
      const qs = state.questionStates[idx];
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "step-dot";
      dot.textContent = String(idx + 1);
      dot.title = `Go to Question ${idx + 1}`;
      if (idx === state.currentIndex) dot.classList.add("current");
      if (qs.solved) dot.classList.add("solved");
      else if (qs.wrongTried.size > 0) dot.classList.add("has-wrong");
      dot.addEventListener("click", () => {
        state.currentIndex = idx;
        renderQuestion();
      });
      questionStepper.appendChild(dot);
    });
  }

  function renderQuestion() {
    const idx = state.currentIndex;
    const q = QUESTIONS[idx];
    const qs = state.questionStates[idx];

    qCounter.textContent = `QUESTION ${idx + 1} OF ${QUESTIONS.length}`;
    qDifficulty.textContent = q.difficulty;
    qOrigNum.textContent = `PDF #${q.originalNumber}`;
    questionText.textContent = q.question;

    renderStepper();

    // Stage 1 vs Stage 2 (Question only vs Question + Options)
    revealStage.classList.toggle("hidden", qs.optionsRevealed);
    optionsGrid.classList.toggle("hidden", !qs.optionsRevealed);

    // Render Options
    optionsGrid.innerHTML = "";
    if (qs.optionsRevealed) {
      q.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";

        const isCorrectOpt = opt.key === q.correctKey;
        const isWrongClicked = qs.wrongTried.has(opt.key);
        const isRightShown = qs.solved && isCorrectOpt;

        let statusText = "";
        if (isRightShown) {
          btn.classList.add("is-correct");
          statusText = "✓ Correct";
        } else if (isWrongClicked) {
          btn.classList.add("is-wrong");
          statusText = "✕ Wrong";
        }

        btn.innerHTML = `
          <span class="option-left">
            <span class="option-key">${opt.key}</span>
            <span class="option-text">${escapeHtml(opt.text)}</span>
          </span>
          <span class="option-status">${statusText}</span>
        `;

        btn.addEventListener("click", () => handleOptionClick(opt.key));
        optionsGrid.appendChild(btn);
      });
    }

    // Feedback Banner
    if (qs.solved) {
      feedbackBanner.classList.remove("hidden");
      feedbackBadge.textContent = `✓ Correct! Option ${q.correctKey}`;
      feedbackWhy.textContent = `Why: ${q.why}`;
    } else {
      feedbackBanner.classList.add("hidden");
    }

    // Footer buttons
    prevQuestionBtn.innerHTML = idx === 0
      ? '<span aria-hidden="true">←</span> BACK TO RULES'
      : '<span aria-hidden="true">←</span> PREVIOUS QUESTION';

    nextQuestionBtn.innerHTML = idx === QUESTIONS.length - 1
      ? 'FINISH QUIZ <span aria-hidden="true">→</span>'
      : 'NEXT QUESTION <span aria-hidden="true">→</span>';
  }

  function revealOptions() {
    const qs = state.questionStates[state.currentIndex];
    if (!qs.optionsRevealed) {
      qs.optionsRevealed = true;
      renderQuestion();
    }
  }

  function handleOptionClick(key) {
    const idx = state.currentIndex;
    const q = QUESTIONS[idx];
    const qs = state.questionStates[idx];
    const media = mediaAssignments[idx];

    if (key === q.correctKey) {
      if (!qs.solved) {
        qs.firstTryCorrect = qs.wrongTried.size === 0;
        qs.solved = true;
      }
      qs.lastVideoSrc = media.rightVideo;
      renderQuestion();
      openVideoModal({
        isCorrect: true,
        optionKey: key,
        src: media.rightVideo
      });
    } else {
      qs.wrongTried.add(key);
      const wrongVideo = media.wrongMap[key];
      qs.lastVideoSrc = wrongVideo;
      renderQuestion();
      openVideoModal({
        isCorrect: false,
        optionKey: key,
        src: wrongVideo
      });
    }
  }

  // Reaction Video Modal Controls
  function syncVideoControlsUI() {
    const isPaused = reactionVideo.paused;
    videoPlayPauseIcon.textContent = isPaused ? "▶" : "⏸";
    videoPlayPauseLabel.textContent = isPaused ? "Play" : "Pause";

    const isMuted = reactionVideo.muted;
    videoMuteIcon.textContent = isMuted ? "🔊" : "🔇";
    videoMuteLabel.textContent = isMuted ? "Unmute" : "Mute";
    videoMuteBtn.classList.toggle("is-active", isMuted);
  }

  function openVideoModal({ isCorrect, optionKey, src }) {
    // Pause background soundtracks if playing so audio doesn't clash
    if (!hussAudio.paused) {
      hussAudio.pause();
      syncHussAudioUI();
    }
    if (!audio2.paused) {
      audio2.pause();
      syncAudio2UI();
    }

    videoModalCard.classList.toggle("state-correct", isCorrect);
    videoModalCard.classList.toggle("state-wrong", !isCorrect);

    videoStatusPill.textContent = isCorrect ? "✓ Correct!" : "✕ Wrong Answer!";
    videoModalTitle.textContent = isCorrect
      ? `Option ${optionKey} is Right!`
      : `Option ${optionKey} is Incorrect — Try Again!`;

    videoContinueBtn.innerHTML = isCorrect
      ? 'Continue <span aria-hidden="true">→</span>'
      : 'Back to Question <span aria-hidden="true">→</span>';

    reactionVideo.src = src;
    reactionVideo.muted = state.videoMuted;
    reactionVideo.currentTime = 0;

    videoModal.classList.remove("hidden");
    reactionVideo.play().then(syncVideoControlsUI).catch(() => {
      syncVideoControlsUI();
    });
  }

  function closeVideoModal() {
    reactionVideo.pause();
    reactionVideo.removeAttribute("src");
    reactionVideo.load();
    videoModal.classList.add("hidden");
  }

  function toggleVideoPlayPause() {
    if (reactionVideo.paused) {
      reactionVideo.play().then(syncVideoControlsUI).catch(() => {});
    } else {
      reactionVideo.pause();
      syncVideoControlsUI();
    }
  }

  function toggleVideoMute() {
    state.videoMuted = !reactionVideo.muted;
    reactionVideo.muted = state.videoMuted;
    syncVideoControlsUI();
  }

  function replayModalVideo() {
    reactionVideo.currentTime = 0;
    reactionVideo.play().then(syncVideoControlsUI).catch(() => {});
  }

  reactionVideo.addEventListener("play", syncVideoControlsUI);
  reactionVideo.addEventListener("pause", syncVideoControlsUI);
  reactionVideo.addEventListener("ended", syncVideoControlsUI);
  reactionVideo.addEventListener("volumechange", syncVideoControlsUI);
  reactionVideo.addEventListener("click", toggleVideoPlayPause);

  // End Stats
  function renderEndStats() {
    const solvedCount = state.questionStates.filter((s) => s.solved).length;
    const firstTryCount = state.questionStates.filter((s) => s.firstTryCorrect).length;
    endStats.innerHTML = `
      <div class="stat-pill lime-fill">
        <span class="stat-val">${solvedCount} / ${QUESTIONS.length}</span>
        <span class="stat-lbl">Solved</span>
      </div>
      <div class="stat-pill blue-fill">
        <span class="stat-val">${firstTryCount}</span>
        <span class="stat-lbl">First-Try Correct</span>
      </div>
    `;
  }

  function restartQuiz() {
    state.currentIndex = 0;
    state.questionStates = QUESTIONS.map(() => ({
      optionsRevealed: false,
      wrongTried: new Set(),
      solved: false,
      firstTryCorrect: false,
      lastVideoSrc: null
    }));
    showScreen("intro");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event Wiring
  brandHome.addEventListener("click", () => showScreen("intro"));
  brandHome.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      showScreen("intro");
    }
  });
  navRulesBtn.addEventListener("click", () => showScreen("rules"));
  introNextBtn.addEventListener("click", () => showScreen("rules"));
  rulesBackBtn.addEventListener("click", () => showScreen("intro"));
  rulesStartBtn.addEventListener("click", () => {
    state.currentIndex = 0;
    showScreen("quiz");
  });

  // Huss Huss buttons
  hussPlayBtn.addEventListener("click", () => playHussSound(false));
  hussPauseBtn.addEventListener("click", toggleHussPause);
  hussMuteBtn.addEventListener("click", toggleHussMute);

  rulesHussBtn.addEventListener("click", () => playHussSound(true));
  rulesPauseBtn.addEventListener("click", toggleHussPause);
  rulesMuteBtn.addEventListener("click", toggleHussMute);

  rulesAudio2Btn.addEventListener("click", playAudio2);
  rulesAudio2PauseBtn.addEventListener("click", toggleAudio2Pause);
  rulesAudio2MuteBtn.addEventListener("click", toggleAudio2Mute);

  endHussBtn.addEventListener("click", () => playHussSound(true));
  endPauseBtn.addEventListener("click", toggleHussPause);
  endMuteBtn.addEventListener("click", toggleHussMute);

  // Quiz buttons
  revealOptionsBtn.addEventListener("click", revealOptions);
  resetQuestionBtn.addEventListener("click", () => {
    state.questionStates[state.currentIndex] = {
      optionsRevealed: false,
      wrongTried: new Set(),
      solved: false,
      firstTryCorrect: false,
      lastVideoSrc: null
    };
    renderQuestion();
  });

  replayAnswerVideoBtn.addEventListener("click", () => {
    const idx = state.currentIndex;
    const q = QUESTIONS[idx];
    const media = mediaAssignments[idx];
    openVideoModal({
      isCorrect: true,
      optionKey: q.correctKey,
      src: media.rightVideo
    });
  });

  prevQuestionBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    } else {
      showScreen("rules");
    }
  });

  nextQuestionBtn.addEventListener("click", () => {
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      showScreen("end");
    }
  });

  // End buttons
  endReviewBtn.addEventListener("click", () => {
    state.currentIndex = QUESTIONS.length - 1;
    showScreen("quiz");
  });
  endRestartBtn.addEventListener("click", restartQuiz);

  // Modal buttons
  closeVideoModalBtn.addEventListener("click", closeVideoModal);
  videoContinueBtn.addEventListener("click", closeVideoModal);
  videoPlayPauseBtn.addEventListener("click", toggleVideoPlayPause);
  videoMuteBtn.addEventListener("click", toggleVideoMute);
  videoReplayBtn.addEventListener("click", replayModalVideo);

  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      closeVideoModal();
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const modalOpen = !videoModal.classList.contains("hidden");
    if (modalOpen) {
      if (e.key === "Escape") {
        closeVideoModal();
      } else if (e.key === " ") {
        e.preventDefault();
        toggleVideoPlayPause();
      } else if (e.key.toLowerCase() === "m") {
        toggleVideoMute();
      }
      return;
    }

    if (state.screen === "quiz") {
      const qs = state.questionStates[state.currentIndex];
      if ((e.key === " " || e.key === "Enter") && !qs.optionsRevealed) {
        if (document.activeElement.tagName !== "BUTTON") {
          e.preventDefault();
          revealOptions();
        }
      } else if (e.key === "ArrowRight") {
        if (!qs.optionsRevealed) {
          revealOptions();
        } else {
          nextQuestionBtn.click();
        }
      } else if (e.key === "ArrowLeft") {
        prevQuestionBtn.click();
      }
    }
  });

  // Initialize
  renderRules();
  syncHussAudioUI();
  syncAudio2UI();
})();
