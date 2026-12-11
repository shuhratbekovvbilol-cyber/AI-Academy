// AI Academy — Asosiy Ilova Kontrolleri, Router va Interaktiv Hodisalar

(function () {
  const esc = (s) => window.AIComponents.escapeHtml(s);

  const VIEW_HASH_MAP = {
    home: 'bosh-sahifa',
    courses: 'kurslar',
    lesson: 'dars',
    tools: 'vositalar',
    projects: 'amaliyot',
    news: 'yangiliklar',
    dashboard: 'kabinet'
  };

  const HASH_VIEW_MAP = Object.fromEntries(
    Object.entries(VIEW_HASH_MAP).map(([k, v]) => [v, k])
  );

  const appState = {
    view: 'home',
    heroActiveTool: 'chatgpt',
    courseFilters: {
      category: 'all',
      level: 'all',
      tool: 'all',
      query: ''
    },
    activeCourseId: 'ai-asoslari',
    activeLessonId: 'ai-asoslari-1',
    quizFeedback: null,
    selectedToolId: 'chatgpt',
    labState: {
      mode: 'text',
      role: 'Senior Marketing Strategi',
      topic: "Yangi onlayn ta'lim loyihasini ishga tushirish",
      tone: 'professional va amaliy',
      format: 'Markdown jadval',
      subject: 'Futuristic smart glasses on dark glass table',
      style: 'hyper-realistic product photography, 85mm lens',
      lighting: 'purple and cyan neon rim lighting',
      ratio: '16:9',
      stylize: '300',
      generatedPrompt: '',
      simResult: ''
    },
    projectLevelFilter: 'all',
    evaluatorState: {
      projectId: 'proj-prompt-assistant',
      promptText: '',
      result: null
    },
    newsCategory: 'all',
    newsOnlySaved: false,
    activeCertificate: null
  };

  const dom = {
    main: () => document.getElementById('appMain'),
    navLinks: () => document.querySelectorAll('[data-nav-item]'),
    authArea: () => document.getElementById('navAuthArea'),
    mobileAuthArea: () => document.getElementById('mobileAuthArea'),
    mobileDrawer: () => document.getElementById('mobileDrawer'),
    modalOverlay: () => document.getElementById('modalOverlay'),
    modalBox: () => document.getElementById('modalBox'),
    modalContent: () => document.getElementById('modalContent'),
    toastContainer: () => document.getElementById('toastContainer')
  };

  // =========================================================================
  // TOAST BILDIRISHNOMALARI (Slide Right + Fade Out)
  // =========================================================================
  function showToast(message, type = 'info') {
    const container = dom.toastContainer();
    if (!container) return;

    const palette =
      type === 'success'
        ? 'border-emerald-400/50 bg-emerald-950/90 text-emerald-100'
        : type === 'error'
          ? 'border-rose-400/50 bg-rose-950/90 text-rose-100'
          : 'border-violet-400/50 bg-slate-900/95 text-slate-100';

    const icon = type === 'success' ? '✓' : type === 'error' ? '!' : '✦';

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl text-xs sm:text-sm max-w-sm ${palette}`;
    toast.innerHTML = `
      <span class="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-xs font-bold shrink-0">${icon}</span>
      <span class="leading-snug">${esc(message)}</span>
    `;
    container.appendChild(toast);

    window.AIAnimations.slideIn(toast, { direction: 'right', distance: 40, duration: 0.35 });

    setTimeout(() => {
      window.AIAnimations.fadeOut(toast, {
        duration: 0.25,
        onComplete: () => toast.remove()
      });
    }, 3200);
  }

  // =========================================================================
  // MODALLARNI BOSHQARISH (Fade In / Fade Out)
  // =========================================================================
  function openModal(html, maxWidthClass = 'max-w-2xl') {
    const overlay = dom.modalOverlay();
    const box = dom.modalBox();
    const content = dom.modalContent();
    if (!overlay || !box || !content) return;

    box.className = `w-full ${maxWidthClass} glass-card rounded-3xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto border border-violet-400/35`;
    content.innerHTML = html;
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    document.body.style.overflow = 'hidden';

    window.AIAnimations.fadeIn(overlay, { duration: 0.22 });
    window.AIAnimations.slideIn(box, { direction: 'bottom', distance: 24, duration: 0.32 });
    window.AIAnimations.init3DTilt(content);
  }

  function closeModal() {
    const overlay = dom.modalOverlay();
    if (!overlay || overlay.classList.contains('hidden')) return;

    window.AIAnimations.fadeOut(overlay, {
      duration: 0.2,
      hideDisplay: false,
      onComplete: () => {
        overlay.classList.add('hidden');
        overlay.classList.remove('flex');
        document.body.style.overflow = '';
      }
    });
  }

  // =========================================================================
  // NAVIGATSIYA VA SAHIFALARNI RENDER QILISH
  // =========================================================================
  function navigateTo(view, { pushHash = true, scrollTop = true } = {}) {
    if (!VIEW_HASH_MAP[view]) view = 'home';
    appState.view = view;

    if (pushHash) {
      const targetHash = '#' + VIEW_HASH_MAP[view];
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }

    closeMobileDrawer();
    updateNavUI();

    const main = dom.main();
    if (!main) return;

    window.AIAnimations.fadeOut(main, {
      duration: 0.16,
      hideDisplay: false,
      onComplete: () => {
        renderCurrentViewHTML(false);
        if (scrollTop) {
          window.scrollTo({ top: 0, behavior: 'instant' });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }
        window.AIAnimations.fadeIn(main, { duration: 0.3 });
        window.AIAnimations.refreshActiveView(main, { animateReveals: true });
      }
    });
  }

  function renderCurrentViewHTML(inPlaceUpdate = false) {
    const main = dom.main();
    if (!main) return;

    let html = '';
    switch (appState.view) {
      case 'home':
        html = window.AIComponents.renderHomeView(appState.heroActiveTool);
        break;
      case 'courses':
        html = window.AIComponents.renderCoursesView(appState.courseFilters);
        break;
      case 'lesson':
        html = window.AIComponents.renderLessonView(
          appState.activeCourseId,
          appState.activeLessonId,
          appState.quizFeedback
        );
        break;
      case 'tools':
        html = window.AIComponents.renderToolsView(appState.selectedToolId, appState.labState);
        break;
      case 'projects':
        html = window.AIComponents.renderProjectsView(
          appState.projectLevelFilter,
          appState.evaluatorState
        );
        break;
      case 'news':
        html = window.AIComponents.renderNewsView(appState.newsCategory, appState.newsOnlySaved);
        break;
      case 'dashboard':
        html = window.AIComponents.renderDashboardView();
        break;
      default:
        html = window.AIComponents.renderHomeView(appState.heroActiveTool);
    }

    main.innerHTML = html;
    if (inPlaceUpdate) {
      window.AIAnimations.refreshActiveView(main, { animateReveals: false });
    }
  }

  function updateNavUI() {
    dom.navLinks().forEach((el) => {
      const target = el.getAttribute('data-navigate');
      if (target === appState.view || (appState.view === 'lesson' && target === 'courses')) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
    updateAuthHeader();
  }

  function updateAuthHeader() {
    const authArea = dom.authArea();
    const mobileAuth = dom.mobileAuthArea();
    const isAuth = window.AIState.isAuthenticated();
    const profile = window.AIState.getActiveProfile();

    if (authArea) {
      if (isAuth) {
        authArea.innerHTML = `
          <button data-navigate="dashboard" class="flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-xl glass-card border border-violet-400/30 hover:border-cyan-400/50 transition-all cursor-pointer">
            <span class="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
              ${esc(profile.fullName.slice(0, 2).toUpperCase())}
            </span>
            <span class="text-xs font-semibold text-white max-w-[110px] truncate">${esc(profile.fullName.split(' ')[0])}</span>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-violet-500/25 text-violet-200">${profile.xp} XP</span>
          </button>
        `;
      } else {
        authArea.innerHTML = `
          <button data-action="open-auth" data-tab="login" class="btn-secondary-ai px-3.5 py-2 rounded-xl text-xs font-medium">
            Kirish
          </button>
          <button data-action="open-auth" data-tab="register" class="btn-primary-ai px-4 py-2 rounded-xl text-xs font-semibold">
            Ro'yxatdan o'tish
          </button>
        `;
      }
    }

    if (mobileAuth) {
      if (isAuth) {
        mobileAuth.innerHTML = `
          <div class="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
                ${esc(profile.fullName.slice(0, 2).toUpperCase())}
              </div>
              <div>
                <div class="text-sm font-bold text-white">${esc(profile.fullName)}</div>
                <div class="text-xs text-violet-300">${profile.xp} XP • ${profile.certificates.length} sertifikat</div>
              </div>
            </div>
            <div class="flex gap-2">
              <button data-navigate="dashboard" class="btn-primary-ai flex-1 py-2 rounded-lg text-xs">Kabinet</button>
              <button data-action="logout" class="btn-secondary-ai flex-1 py-2 rounded-lg text-xs text-rose-300">Chiqish</button>
            </div>
          </div>
        `;
      } else {
        mobileAuth.innerHTML = `
          <div class="space-y-2">
            <button data-action="open-auth" data-tab="register" class="btn-primary-ai w-full py-2.5 rounded-xl text-xs font-semibold">Ro'yxatdan o'tish</button>
            <button data-action="open-auth" data-tab="login" class="btn-secondary-ai w-full py-2.5 rounded-xl text-xs">Kirish</button>
          </div>
        `;
      }
    }
  }

  // =========================================================================
  // MOBIL MENYU (Slide Right)
  // =========================================================================
  function openMobileDrawer() {
    const drawer = dom.mobileDrawer();
    if (!drawer) return;
    drawer.classList.remove('hidden');
    const panel = drawer.querySelector('#mobileDrawerPanel');
    window.AIAnimations.fadeIn(drawer, { duration: 0.2 });
    if (panel) {
      window.AIAnimations.slideIn(panel, { direction: 'right', distance: 260, duration: 0.32 });
    }
  }

  function closeMobileDrawer() {
    const drawer = dom.mobileDrawer();
    if (!drawer || drawer.classList.contains('hidden')) return;
    const panel = drawer.querySelector('#mobileDrawerPanel');
    if (panel) {
      window.AIAnimations.slideOut(panel, {
        direction: 'right',
        distance: 260,
        duration: 0.22,
        hideDisplay: false,
        onComplete: () => {
          drawer.classList.add('hidden');
        }
      });
    } else {
      drawer.classList.add('hidden');
    }
  }

  // =========================================================================
  // KURSLAR, DARSLAR, MODALLAR VA FUNKSIYALAR
  // =========================================================================
  function openCourseModal(courseId) {
    const course = window.AI_DATA.courses.find((c) => c.id === courseId);
    if (!course) return;
    const profile = window.AIState.getActiveProfile();
    const progress = window.AIState.getCourseProgress(course.id);

    const html = `
      <div class="space-y-6">
        <div class="pr-8">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            <span class="px-2.5 py-1 rounded-full text-xs font-semibold border ${course.badgeColor}">${esc(course.categoryLabel)}</span>
            <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-slate-200">${esc(course.level)}</span>
            <span class="text-xs text-slate-400">★ ${esc(course.rating)} • ${esc(course.students)} o'quvchi</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-white font-display">${esc(course.title)}</h2>
          <p class="text-sm text-slate-300 mt-2 leading-relaxed">${esc(course.subtitle)}</p>
          <div class="text-xs text-cyan-300 mt-2">Mentor: ${esc(course.instructor)} • Davomiyligi: ${esc(course.duration)}</div>
        </div>

        <div>
          <h3 class="text-xs font-bold uppercase tracking-wider text-violet-300 mb-2.5">Kursda nimalarni o'rganasiz:</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${course.outcomes
              .map(
                (o) => `
                  <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-200 flex items-start gap-2">
                    <span class="text-emerald-400 shrink-0">✓</span>
                    <span>${esc(o)}</span>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-2.5">
            <h3 class="text-xs font-bold uppercase tracking-wider text-cyan-300">O'quv Dasturi (${course.lessons.length} dars)</h3>
            <span class="text-xs text-slate-400">Progress: ${progress.percent}%</span>
          </div>
          <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
            ${course.lessons
              .map((l, i) => {
                const done = profile.completedLessons.includes(l.id);
                return `
                  <button
                    data-action="jump-to-lesson"
                    data-course-id="${esc(course.id)}"
                    data-lesson-id="${esc(l.id)}"
                    class="w-full text-left p-3 rounded-xl bg-slate-900/70 hover:bg-slate-800/80 border border-white/10 flex items-center justify-between gap-3 cursor-pointer transition-colors">
                    <div class="flex items-center gap-3 min-w-0">
                      <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${done ? 'bg-emerald-500/25 text-emerald-300' : 'bg-violet-500/20 text-violet-200'}">
                        ${done ? '✓' : i + 1}
                      </span>
                      <span class="text-xs sm:text-sm text-white font-medium truncate">${esc(l.title)}</span>
                    </div>
                    <span class="text-[11px] text-slate-400 shrink-0">${esc(l.duration)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
          <div class="text-xs text-slate-400">Tugatish mukofoti: <strong class="text-amber-300">+${course.xpReward} XP & Sertifikat</strong></div>
          <button data-action="start-course" data-course-id="${esc(course.id)}" class="btn-primary-ai px-6 py-3 rounded-xl text-sm font-semibold">
            ${progress.completed > 0 ? "O'qishni davom ettirish →" : 'Kursni boshlash →'}
          </button>
        </div>
      </div>
    `;
    openModal(html, 'max-w-3xl');
  }

  function startCourse(courseId, specificLessonId = null) {
    const course = window.AI_DATA.courses.find((c) => c.id === courseId);
    if (!course) return;
    window.AIState.enrollCourse(courseId);
    const profile = window.AIState.getActiveProfile();

    let targetLesson = specificLessonId
      ? course.lessons.find((l) => l.id === specificLessonId)
      : course.lessons.find((l) => !profile.completedLessons.includes(l.id));
    if (!targetLesson) targetLesson = course.lessons[0];

    appState.activeCourseId = course.id;
    appState.activeLessonId = targetLesson.id;
    appState.quizFeedback = null;
    closeModal();
    navigateTo('lesson');
  }

  function openNewsModal(newsId) {
    const item = window.AI_DATA.news.find((n) => n.id === newsId);
    if (!item) return;
    const profile = window.AIState.getActiveProfile();
    const isSaved = profile.bookmarkedNews.includes(item.id);

    const html = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center gap-2 pr-8">
          <span class="px-2.5 py-1 rounded-full text-xs font-semibold border ${item.tagColor}">${esc(item.category)}</span>
          <span class="text-xs text-slate-400">${esc(item.date)} • ${esc(item.readTime)} o'qish</span>
        </div>

        <h2 class="text-2xl sm:text-3xl font-extrabold text-white font-display leading-snug">${esc(item.title)}</h2>
        <p class="text-sm sm:text-base text-cyan-200 leading-relaxed bg-blue-500/10 border border-blue-400/20 rounded-xl p-4">
          ${esc(item.summary)}
        </p>

        <div class="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed">
          ${item.content.map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>

        <div class="rounded-2xl p-4 bg-white/[0.03] border border-white/10 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-violet-300">Asosiy Xulosalar</div>
          <ul class="space-y-1.5 text-xs sm:text-sm text-slate-300">
            ${item.takeaways.map((t) => `<li class="flex items-start gap-2"><span class="text-cyan-400">•</span><span>${esc(t)}</span></li>`).join('')}
          </ul>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
          <button data-action="bookmark-news" data-news-id="${esc(item.id)}" class="btn-secondary-ai px-4 py-2.5 rounded-xl text-xs">
            ${isSaved ? '🔖 Saqlanganlardan olish' : '🔖 Keyin o‘qish uchun saqlash'}
          </button>
          <button data-action="close-modal-go-courses" class="btn-primary-ai px-5 py-2.5 rounded-xl text-xs">
            Mavzuga oid kurslarni ko'rish →
          </button>
        </div>
      </div>
    `;
    openModal(html, 'max-w-2xl');
  }

  function openCertificateModal(certObj, isUnlockedJustNow = false) {
    if (!certObj) return;
    appState.activeCertificate = certObj;

    const html = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 pr-8">
          <div>
            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              ${isUnlockedJustNow ? '🎉 Tabriklaymiz! Yangi Sertifikat Ochildi' : 'Rasmiy Raqamli Sertifikat'}
            </span>
            <h2 class="text-xl sm:text-2xl font-bold text-white font-display mt-0.5">AI Academy Bitiruv Sertifikati</h2>
          </div>
        </div>

        ${window.AICertificate.renderCertificateMarkup(certObj, { interactiveTilt: true, id: 'certificatePrintArea' })}

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div class="flex items-center gap-2 flex-1">
            <input
              id="certNameInput"
              type="text"
              value="${esc(certObj.studentName)}"
              placeholder="Sertifikatdagi ism-familiya"
              class="flex-1 px-3 py-2 rounded-xl bg-slate-900/90 border border-white/15 text-xs text-white"
            />
            <button data-action="update-cert-name" data-cert-id="${esc(certObj.id)}" class="btn-secondary-ai px-3 py-2 rounded-xl text-xs whitespace-nowrap">
              Ismni yangilash
            </button>
          </div>

          <div class="flex flex-wrap gap-2">
            <button data-action="copy-text" data-copy-value="${esc(certObj.id)}" class="btn-secondary-ai px-3.5 py-2 rounded-xl text-xs">
              ID nusxalash
            </button>
            <button data-action="print-certificate" class="btn-secondary-ai px-3.5 py-2 rounded-xl text-xs">
              🖨️ Chop etish / PDF
            </button>
            <button data-action="download-active-cert-png" class="btn-primary-ai px-4 py-2 rounded-xl text-xs">
              ⬇ PNG Yuklab olish
            </button>
          </div>
        </div>
      </div>
    `;
    openModal(html, 'max-w-4xl');
  }

  // =========================================================================
  // AUTENTIFIKATSIYA MODALI (Kirish / Ro'yxatdan o'tish)
  // =========================================================================
  function openAuthModal(defaultTab = 'login', errorMsg = '') {
    const isLogin = defaultTab === 'login';
    const html = `
      <div class="space-y-5">
        <div class="text-center space-y-1.5">
          <div class="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">AI Academy Profili</div>
          <h2 class="text-2xl font-extrabold text-white font-display">
            ${isLogin ? 'Akkauntga Kirish' : "Yangi Hisob Yaratish"}
          </h2>
          <p class="text-xs text-slate-400">
            Progressingiz, amaliy mashqlar va rasmiy sertifikatlaringizni saqlang.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-900/80 border border-white/10">
          <button data-action="switch-auth-tab" data-tab="login" class="py-2 rounded-lg text-xs font-semibold cursor-pointer ${isLogin ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : 'text-slate-400 hover:text-white'}">
            Kirish
          </button>
          <button data-action="switch-auth-tab" data-tab="register" class="py-2 rounded-lg text-xs font-semibold cursor-pointer ${!isLogin ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : 'text-slate-400 hover:text-white'}">
            Ro'yxatdan o'tish
          </button>
        </div>

        ${
          errorMsg
            ? `<div class="p-3 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200">${esc(errorMsg)}</div>`
            : ''
        }

        ${
          isLogin
            ? `
              <form id="loginForm" class="space-y-3.5">
                <div>
                  <label class="block text-xs text-slate-300 mb-1">Elektron pochta</label>
                  <input name="email" type="email" required placeholder="azizbek@aiacademy.uz" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400" />
                </div>
                <div>
                  <label class="block text-xs text-slate-300 mb-1">Parol</label>
                  <input name="password" type="password" required placeholder="••••••" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400" />
                </div>
                <button type="submit" class="btn-primary-ai w-full py-3 rounded-xl text-sm font-semibold">
                  Kirish
                </button>
              </form>
            `
            : `
              <form id="registerForm" class="space-y-3.5">
                <div>
                  <label class="block text-xs text-slate-300 mb-1">To'liq ism-familiya (sertifikat uchun)</label>
                  <input name="fullName" type="text" required placeholder="Masalan: Dilshod Karimov" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400" />
                </div>
                <div>
                  <label class="block text-xs text-slate-300 mb-1">Elektron pochta</label>
                  <input name="email" type="email" required placeholder="ism@example.uz" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400" />
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block text-xs text-slate-300 mb-1">Boshlang'ich daraja</label>
                    <select name="level" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-xs sm:text-sm text-white">
                      <option value="Boshlang'ich">Boshlang'ich</option>
                      <option value="O'rta">O'rta</option>
                      <option value="Ilg'or">Ilg'or</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs text-slate-300 mb-1">Asosiy maqsad</label>
                    <select name="goal" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-xs sm:text-sm text-white">
                      <option value="Kundalik samaradorlik va Prompting">Kundalik samaradorlik</option>
                      <option value="Dizayn va Midjourney">Dizayn va Midjourney</option>
                      <option value="Dasturlash va AI Agentlar">Dasturlash va Agentlar</option>
                      <option value="Biznes va Marketing">Biznes va Marketing</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label class="block text-xs text-slate-300 mb-1">Parol (kamida 6 belgi)</label>
                  <input name="password" type="password" required minlength="6" placeholder="Kamida 6 ta belgi" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white focus:outline-none focus:border-violet-400" />
                </div>
                <button type="submit" class="btn-primary-ai w-full py-3 rounded-xl text-sm font-semibold">
                  Ro'yxatdan o'tish va Boshlash
                </button>
              </form>
            `
        }

        <div class="pt-3 border-t border-white/10 text-center space-y-2.5">
          <div class="text-[11px] text-slate-400">Yoki bir bosishda tayyor demo talaba hisobini sinab ko'ring:</div>
          <button data-action="demo-login" class="btn-secondary-ai w-full py-2.5 rounded-xl text-xs font-semibold text-cyan-200 border-cyan-500/30">
            ⚡ Demo Talaba (Azizbek Rahimov) sifatida kirish
          </button>
        </div>
      </div>
    `;
    openModal(html, 'max-w-md');
  }

  // =========================================================================
  // GLOBAL QIDIRUV MODALI
  // =========================================================================
  function openSearchModal() {
    const html = `
      <div class="space-y-4">
        <div class="pr-8">
          <h2 class="text-lg font-bold text-white font-display">Platforma Bo'ylab Tezkor Qidiruv</h2>
          <p class="text-xs text-slate-400 mt-0.5">Kurslar, darslar, AI vositalar, amaliy loyihalar va yangiliklarni toping</p>
        </div>
        <div class="relative">
          <input
            id="globalSearchInput"
            type="search"
            placeholder="Masalan: ChatGPT, Midjourney, XML, Agentlar, JSON..."
            class="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-violet-400/40 text-sm text-white placeholder-slate-500 focus:outline-none"
          />
        </div>
        <div id="globalSearchResults" class="space-y-2 max-h-80 overflow-y-auto"></div>
      </div>
    `;
    openModal(html, 'max-w-2xl');
    setTimeout(() => {
      const inp = document.getElementById('globalSearchInput');
      if (inp) {
        inp.focus();
        renderGlobalSearchResults('');
      }
    }, 60);
  }

  function renderGlobalSearchResults(query) {
    const box = document.getElementById('globalSearchResults');
    if (!box) return;
    const q = (query || '').trim().toLowerCase();
    const results = [];

    window.AI_DATA.courses.forEach((c) => {
      if (!q || c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q)) {
        results.push({ type: 'Kurs', title: c.title, sub: `${c.level} • ${c.duration}`, action: 'start-course', id: c.id });
      }
      c.lessons.forEach((l) => {
        if (q && (l.title.toLowerCase().includes(q) || l.summary.toLowerCase().includes(q))) {
          results.push({ type: 'Dars', title: l.title, sub: c.title, action: 'jump-to-lesson', id: c.id, lessonId: l.id });
        }
      });
    });

    window.AI_DATA.tools.forEach((t) => {
      if (!q || t.name.toLowerCase().includes(q) || t.tagline.toLowerCase().includes(q)) {
        results.push({ type: 'Vosita', title: t.name, sub: t.tagline, action: 'open-tool', id: t.id });
      }
    });

    window.AI_DATA.news.forEach((n) => {
      if (q && (n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q))) {
        results.push({ type: 'Yangilik', title: n.title, sub: n.date, action: 'open-news', id: n.id });
      }
    });

    const sliced = results.slice(0, 10);
    if (!sliced.length) {
      box.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">«${esc(query)}» bo'yicha hech narsa topilmadi.</div>`;
      return;
    }

    box.innerHTML = sliced
      .map(
        (r) => `
          <button
            data-action="${esc(r.action)}"
            ${r.action === 'open-tool' ? `data-tool-id="${esc(r.id)}"` : r.action === 'open-news' ? `data-news-id="${esc(r.id)}"` : `data-course-id="${esc(r.id)}"`}
            ${r.lessonId ? `data-lesson-id="${esc(r.lessonId)}"` : ''}
            class="w-full text-left p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between gap-3 cursor-pointer">
            <div class="min-w-0">
              <div class="text-xs sm:text-sm font-semibold text-white truncate">${esc(r.title)}</div>
              <div class="text-[11px] text-slate-400 truncate">${esc(r.sub)}</div>
            </div>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-violet-500/20 text-violet-200 shrink-0">${esc(r.type)}</span>
          </button>
        `
      )
      .join('');
  }

  // =========================================================================
  // AQLLI PROMPT BAHOLAGICH MANTIQI
  // =========================================================================
  function evaluatePromptText(rawText) {
    const text = (rawText || '').trim();
    const lower = text.toLowerCase();

    const hasRole = /(sen|rol|sifatida|mutaxassis|strateg|muhandis|repetitor|auditor|arxitektor|role|you are|act as)/.test(lower);
    const hasTask = /(yoz|tuz|tahlil|solishtir|yarat|ber|chiqar|tekshir|tushuntir|ajrat|aniqla|create|write|analyze|build)/.test(lower);
    const hasContext = text.split(/\s+/).length >= 14;
    const hasFormat = /(jadval|ro'yxat|bosqich|json|markdown|abzas|ustun|punkt|format|table|list|--ar)/.test(lower);
    const hasConstraint = /(faqat|qoch|yozma|maksimum|cheklov|taxmin|manba|asoslan|--no|without|only|limit)/.test(lower);

    const checks = [
      { label: 'Aniq Rol tayinlangan (masalan: "Sen ... rolidasan")', passed: hasRole, pts: 20 },
      { label: 'Aniq Vazifa fe’li mavjud (tuz, tahlil qil, yarat)', passed: hasTask, pts: 20 },
      { label: 'Yetarli Kontekst va tafsilotlar (14+ so‘z)', passed: hasContext, pts: 20 },
      { label: 'Chiqish Formati ko‘rsatilgan (jadval, ro‘yxat, JSON, --ar)', passed: hasFormat, pts: 20 },
      { label: 'Cheklov va sifat qoidasi bor (faqat, taxmin qilma, limit)', passed: hasConstraint, pts: 20 }
    ];

    const score = checks.reduce((sum, c) => sum + (c.passed ? c.pts : 0), 0);
    let summary = '';
    if (score >= 80) {
      summary = "Ajoyib! Sizning promptingiz professional standartga to'liq javob beradi va yuqori aniqlikda natija olishga tayyor.";
    } else if (score >= 60) {
      summary = "Yaxshi boshlanish! Yana ham aniqroq natija olish uchun yetishmayotgan format yoki cheklov bandini qo'shing.";
    } else {
      summary = "Prompt hozircha umumiy ko'rinishda. AI ga kim ekanini (Rol), qanday formatda chiqarishini va cheklovlarni aniqroq yozing.";
    }

    return { score, checks, summary };
  }

  // =========================================================================
  // BARCHA HODISALAR DELEGATSIYASI
  // =========================================================================
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const navTarget = e.target.closest('[data-navigate]');
      if (navTarget) {
        const view = navTarget.getAttribute('data-navigate');
        navigateTo(view);
        return;
      }

      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.getAttribute('data-action');

      switch (action) {
        case 'hero-start':
          if (window.AIState.isAuthenticated()) {
            navigateTo('courses');
          } else {
            openAuthModal('register');
          }
          break;

        case 'hero-switch-tool': {
          const toolId = actionEl.getAttribute('data-tool-id');
          appState.heroActiveTool = toolId;
          const previewBody = document.getElementById('heroToolPreviewBody');
          if (previewBody) {
            window.AIAnimations.fadeOut(previewBody, {
              duration: 0.14,
              hideDisplay: false,
              onComplete: () => {
                renderCurrentViewHTML(true);
                const freshPreview = document.getElementById('heroToolPreviewBody');
                if (freshPreview) window.AIAnimations.fadeIn(freshPreview, { duration: 0.22 });
              }
            });
          } else {
            renderCurrentViewHTML(true);
          }
          break;
        }

        case 'copy-text': {
          const text = actionEl.getAttribute('data-copy-value') || '';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(
              () => showToast('Matn buferga nusxalandi!', 'success'),
              () => showToast('Nusxalandi!', 'success')
            );
          } else {
            showToast('Matn nusxalandi!', 'success');
          }
          break;
        }

        case 'open-course-modal':
          openCourseModal(actionEl.getAttribute('data-course-id'));
          break;

        case 'start-course':
          startCourse(actionEl.getAttribute('data-course-id'));
          break;

        case 'jump-to-lesson':
          startCourse(
            actionEl.getAttribute('data-course-id'),
            actionEl.getAttribute('data-lesson-id')
          );
          break;

        case 'select-lesson':
          appState.activeCourseId = actionEl.getAttribute('data-course-id');
          appState.activeLessonId = actionEl.getAttribute('data-lesson-id');
          appState.quizFeedback = null;
          renderCurrentViewHTML(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;

        case 'answer-quiz': {
          const courseId = actionEl.getAttribute('data-course-id');
          const lessonId = actionEl.getAttribute('data-lesson-id');
          const optIdx = parseInt(actionEl.getAttribute('data-option-index'), 10);
          const course = window.AI_DATA.courses.find((c) => c.id === courseId);
          const lesson = course && course.lessons.find((l) => l.id === lessonId);
          if (!lesson) break;

          const isCorrect = optIdx === lesson.quiz.correctIndex;
          if (isCorrect) {
            window.AIState.recordQuizPass(lesson.id);
            updateAuthHeader();
            showToast("To'g'ri javob! +30 XP", 'success');
          } else {
            showToast("Yana bir bor o'ylab ko'ring!", 'error');
          }
          appState.quizFeedback = {
            selectedIndex: optIdx,
            isCorrect,
            message: isCorrect
              ? lesson.quiz.explanation
              : "Noto'g'ri javob. Yuqoridagi nazariya bo'limini ko'rib qayta urinib ko'ring."
          };
          renderCurrentViewHTML(true);
          break;
        }

        case 'complete-lesson': {
          const courseId = actionEl.getAttribute('data-course-id');
          const lessonId = actionEl.getAttribute('data-lesson-id');
          const nextLessonId = actionEl.getAttribute('data-next-lesson-id');
          const res = window.AIState.completeLesson(courseId, lessonId);
          updateAuthHeader();

          if (res.newlyCompleted) {
            showToast('Dars muvaffaqiyatli yakunlandi! +80 XP', 'success');
          }

          if (res.newCert) {
            renderCurrentViewHTML(true);
            openCertificateModal(res.newCert, true);
          } else if (nextLessonId) {
            appState.activeLessonId = nextLessonId;
            appState.quizFeedback = null;
            renderCurrentViewHTML(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const cert = window.AIState.getActiveProfile().certificates.find((c) => c.courseId === courseId);
            if (cert) {
              openCertificateModal(cert, false);
            } else {
              navigateTo('dashboard');
            }
          }
          break;
        }

        case 'filter-course-cat':
          appState.courseFilters.category = actionEl.getAttribute('data-cat');
          renderCurrentViewHTML(true);
          break;

        case 'filter-course-level':
          appState.courseFilters.level = actionEl.getAttribute('data-level');
          renderCurrentViewHTML(true);
          break;

        case 'filter-course-tool':
          appState.courseFilters.tool = actionEl.getAttribute('data-tool');
          renderCurrentViewHTML(true);
          break;

        case 'reset-course-filters':
          appState.courseFilters = { category: 'all', level: 'all', tool: 'all', query: '' };
          renderCurrentViewHTML(true);
          break;

        case 'open-tool':
          appState.selectedToolId = actionEl.getAttribute('data-tool-id');
          closeModal();
          navigateTo('tools');
          break;

        case 'select-tool-tab':
          appState.selectedToolId = actionEl.getAttribute('data-tool-id');
          renderCurrentViewHTML(true);
          break;

        case 'lab-set-mode':
          appState.labState.mode = actionEl.getAttribute('data-mode');
          appState.labState.generatedPrompt = window.AIComponents.buildDefaultLabPrompt(
            appState.labState.mode,
            appState.labState
          );
          appState.labState.simResult = '';
          renderCurrentViewHTML(true);
          break;

        case 'lab-generate': {
          const mode = appState.labState.mode;
          if (mode === 'text') {
            appState.labState.role = (document.getElementById('labRole') || {}).value || appState.labState.role;
            appState.labState.topic = (document.getElementById('labTopic') || {}).value || appState.labState.topic;
            appState.labState.tone = (document.getElementById('labTone') || {}).value || appState.labState.tone;
            appState.labState.format = (document.getElementById('labFormat') || {}).value || appState.labState.format;
            appState.labState.generatedPrompt = window.AIComponents.buildDefaultLabPrompt('text', appState.labState);
            appState.labState.simResult =
              `[${appState.labState.role} javobi — ${appState.labState.format} formatida]\n\n` +
              `Mavzu: ${appState.labState.topic}\n` +
              `1. Maqsadli tahlil: Auditoriya ehtiyojini aniqlash va asosiy qiymat taklifini belgilash.\n` +
              `2. Amaliy reja: 3 bosqichli ishga tushirish strategiyasi va KPI mezonlari.\n` +
              `3. Namuna misol: Birinchi hafta uchun tayyor harakatlar jadvali.\n\n` +
              `✓ Ohang: ${appState.labState.tone} tarzida shakllantirildi.`;
          } else {
            appState.labState.subject = (document.getElementById('labSubject') || {}).value || appState.labState.subject;
            appState.labState.style = (document.getElementById('labStyle') || {}).value || appState.labState.style;
            appState.labState.lighting = (document.getElementById('labLighting') || {}).value || appState.labState.lighting;
            appState.labState.ratio = (document.getElementById('labRatio') || {}).value || appState.labState.ratio;
            appState.labState.stylize = (document.getElementById('labStylize') || {}).value || appState.labState.stylize;
            appState.labState.generatedPrompt = window.AIComponents.buildDefaultLabPrompt('image', appState.labState);
            appState.labState.simResult =
              `[Midjourney v6 Render Parametrlari Tasdiqlandi]\n` +
              `• Asosiy sahna: ${appState.labState.subject}\n` +
              `• Uslub va obyektiv: ${appState.labState.style}\n` +
              `• Yorug'lik muhiti: ${appState.labState.lighting}\n` +
              `• Tomonlar nisbati: --ar ${appState.labState.ratio} | --stylize ${appState.labState.stylize}\n` +
              `• Tozalash: --no watermark, blurry, text`;
          }
          renderCurrentViewHTML(true);
          showToast('Prompt yaratildi va simulyatsiya qilindi!', 'success');
          break;
        }

        case 'filter-project-level':
          appState.projectLevelFilter = actionEl.getAttribute('data-level');
          renderCurrentViewHTML(true);
          break;

        case 'toggle-project-step': {
          const projId = actionEl.getAttribute('data-project-id');
          const stepIdx = parseInt(actionEl.getAttribute('data-step-index'), 10);
          window.AIState.toggleProjectStep(projId, stepIdx);
          renderCurrentViewHTML(true);
          break;
        }

        case 'load-project-evaluator': {
          const projId = actionEl.getAttribute('data-project-id');
          const proj = window.AI_DATA.projects.find((p) => p.id === projId);
          if (proj) {
            appState.evaluatorState.projectId = proj.id;
            appState.evaluatorState.promptText = proj.starterPrompt;
            appState.evaluatorState.result = null;
            renderCurrentViewHTML(true);
            const sec = document.getElementById('promptEvaluatorSection');
            if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          }
          break;
        }

        case 'insert-starter-prompt': {
          const select = document.getElementById('evaluatorProjectSelect');
          const projId = select ? select.value : appState.evaluatorState.projectId;
          const proj = window.AI_DATA.projects.find((p) => p.id === projId) || window.AI_DATA.projects[0];
          appState.evaluatorState.projectId = proj.id;
          appState.evaluatorState.promptText = proj.starterPrompt;
          renderCurrentViewHTML(true);
          break;
        }

        case 'evaluate-prompt': {
          const textarea = document.getElementById('evaluatorTextarea');
          const select = document.getElementById('evaluatorProjectSelect');
          const text = textarea ? textarea.value : '';
          const projId = select ? select.value : appState.evaluatorState.projectId;
          if (!text.trim()) {
            showToast('Avval tekshirish uchun prompt yozing!', 'error');
            break;
          }
          const evalRes = evaluatePromptText(text);
          appState.evaluatorState = { projectId: projId, promptText: text, result: evalRes };

          if (evalRes.score >= 75) {
            const proj = window.AI_DATA.projects.find((p) => p.id === projId);
            const isNew = window.AIState.completeProject(projId, proj ? proj.xp : 180);
            updateAuthHeader();
            showToast(
              isNew
                ? `Loyiha muvaffaqiyatli yakunlandi! +${proj ? proj.xp : 180} XP`
                : 'Ajoyib natija! Promptingiz yuqori baholandi.',
              'success'
            );
          } else {
            showToast(`Natija: ${evalRes.score}/100. Yana bir oz yaxshilang!`, 'info');
          }
          renderCurrentViewHTML(true);
          break;
        }

        case 'filter-news-cat':
          appState.newsCategory = actionEl.getAttribute('data-cat');
          renderCurrentViewHTML(true);
          break;

        case 'toggle-saved-news-filter':
          appState.newsOnlySaved = !appState.newsOnlySaved;
          renderCurrentViewHTML(true);
          break;

        case 'bookmark-news': {
          const nId = actionEl.getAttribute('data-news-id');
          const saved = window.AIState.toggleNewsBookmark(nId);
          showToast(saved ? 'Maqola saqlandi!' : 'Saqlanganlardan olib tashlandi', 'info');
          if (appState.view === 'news') renderCurrentViewHTML(true);
          if (!dom.modalOverlay().classList.contains('hidden')) {
            openNewsModal(nId);
          }
          break;
        }

        case 'open-news':
          openNewsModal(actionEl.getAttribute('data-news-id'));
          break;

        case 'close-modal-go-courses':
          closeModal();
          navigateTo('courses');
          break;

        case 'toggle-faq': {
          const card = actionEl.closest('.glass-card');
          const answer = card && card.querySelector('.faq-answer');
          const icon = card && card.querySelector('.faq-icon');
          if (answer) {
            const isHidden = answer.classList.contains('hidden');
            if (isHidden) {
              answer.classList.remove('hidden');
              window.AIAnimations.fadeIn(answer, { duration: 0.25 });
              if (icon) icon.textContent = '−';
            } else {
              answer.classList.add('hidden');
              if (icon) icon.textContent = '+';
            }
          }
          break;
        }

        case 'preview-sample-cert': {
          const sample = {
            id: 'AIA-2026-8492',
            courseTitle: 'ChatGPT Pro: Mukammal Prompt Muhandisligi',
            level: "O'rta",
            studentName: window.AIState.isAuthenticated()
              ? window.AIState.getActiveProfile().fullName
              : 'Azizbek Rahimov',
            issuedAt: '2026-yil 11-dekabr',
            score: '100%'
          };
          openCertificateModal(sample, false);
          break;
        }

        case 'view-certificate': {
          const certId = actionEl.getAttribute('data-cert-id');
          const cert = window.AIState.getActiveProfile().certificates.find((c) => c.id === certId);
          if (cert) openCertificateModal(cert, false);
          break;
        }

        case 'update-cert-name': {
          const certId = actionEl.getAttribute('data-cert-id');
          const inp = document.getElementById('certNameInput');
          const newName = inp ? inp.value.trim() : '';
          if (newName.length < 2) {
            showToast("Iltimos, to'liq ism kiriting!", 'error');
            break;
          }
          const updated = window.AIState.updateCertificateName(certId, newName);
          const targetCert = updated || { ...appState.activeCertificate, studentName: newName };
          openCertificateModal(targetCert, false);
          showToast('Sertifikatdagi ism yangilandi!', 'success');
          break;
        }

        case 'print-certificate':
          window.print();
          break;

        case 'download-active-cert-png':
          if (appState.activeCertificate) {
            window.AICertificate.downloadCertificatePNG(appState.activeCertificate);
            showToast('Sertifikat PNG shaklida yuklab olindi!', 'success');
          }
          break;

        case 'download-cert-png': {
          const certId = actionEl.getAttribute('data-cert-id');
          const cert = window.AIState.getActiveProfile().certificates.find((c) => c.id === certId);
          if (cert) {
            window.AICertificate.downloadCertificatePNG(cert);
            showToast('Sertifikat PNG shaklida yuklab olindi!', 'success');
          }
          break;
        }

        case 'open-auth':
          openAuthModal(actionEl.getAttribute('data-tab') || 'login');
          break;

        case 'switch-auth-tab':
          openAuthModal(actionEl.getAttribute('data-tab') || 'login');
          break;

        case 'demo-login':
          window.AIState.loginDemo();
          closeModal();
          updateAuthHeader();
          showToast('Xush kelibsiz, Azizbek Rahimov!', 'success');
          if (appState.view === 'dashboard' || appState.view === 'home') {
            renderCurrentViewHTML(true);
          }
          break;

        case 'logout':
          window.AIState.logout();
          closeMobileDrawer();
          updateAuthHeader();
          showToast('Tizimdan chiqdingiz.', 'info');
          renderCurrentViewHTML(true);
          break;

        case 'open-search':
          openSearchModal();
          break;

        case 'open-mobile-menu':
          openMobileDrawer();
          break;

        case 'close-mobile-menu':
          closeMobileDrawer();
          break;

        case 'close-modal':
          closeModal();
          break;
      }
    });

    // Live inputs (Course Search, Global Search, Evaluator Textarea)
    document.addEventListener('input', (e) => {
      if (e.target.id === 'courseSearchInput') {
        appState.courseFilters.query = e.target.value;
        const container = document.getElementById('coursesResultsContainer');
        if (container) {
          container.innerHTML = window.AIComponents.renderCoursesResults(appState.courseFilters);
          window.AIAnimations.refreshActiveView(container, { animateReveals: false });
        }
      } else if (e.target.id === 'globalSearchInput') {
        renderGlobalSearchResults(e.target.value);
      } else if (e.target.id === 'evaluatorTextarea') {
        appState.evaluatorState.promptText = e.target.value;
      }
    });

    // Forms (Login, Register, Newsletter)
    document.addEventListener('submit', (e) => {
      if (e.target.id === 'loginForm') {
        e.preventDefault();
        const fd = new FormData(e.target);
        const res = window.AIState.login({
          email: fd.get('email'),
          password: fd.get('password')
        });
        if (!res.ok) {
          openAuthModal('login', res.error);
          return;
        }
        closeModal();
        updateAuthHeader();
        showToast(`Xush kelibsiz, ${res.user.fullName}!`, 'success');
        if (appState.view === 'dashboard' || appState.view === 'home') {
          renderCurrentViewHTML(true);
        }
      } else if (e.target.id === 'registerForm') {
        e.preventDefault();
        const fd = new FormData(e.target);
        const res = window.AIState.register({
          fullName: fd.get('fullName'),
          email: fd.get('email'),
          password: fd.get('password'),
          goal: fd.get('goal'),
          level: fd.get('level')
        });
        if (!res.ok) {
          openAuthModal('register', res.error);
          return;
        }
        closeModal();
        updateAuthHeader();
        showToast("Tabriklaymiz! Akkaunt muvaffaqiyatli yaratildi (+50 XP).", 'success');
        navigateTo('dashboard');
      } else if (e.target.id === 'newsletterForm') {
        e.preventDefault();
        const inp = e.target.querySelector('input[type="email"]');
        if (inp && inp.value.trim()) {
          inp.value = '';
          showToast("Obunangiz tasdiqlandi! Haftalik AI dayjesti yuboriladi.", 'success');
        }
      }
    });

    // Modal backdrop & Escape key
    const overlay = dom.modalOverlay();
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
      });
    }

    const mobileDrawer = dom.mobileDrawer();
    if (mobileDrawer) {
      mobileDrawer.addEventListener('click', (e) => {
        if (e.target === mobileDrawer) closeMobileDrawer();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeMobileDrawer();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      }
    });

    // Browser back/forward hash sync
    window.addEventListener('hashchange', () => {
      const slug = window.location.hash.replace('#', '');
      const targetView = HASH_VIEW_MAP[slug] || 'home';
      if (targetView !== appState.view) {
        navigateTo(targetView, { pushHash: false });
      }
    });
  }

  // =========================================================================
  // BOSHLANG'ICH YUKLANISH
  // =========================================================================
  function init() {
    const slug = window.location.hash.replace('#', '');
    if (HASH_VIEW_MAP[slug]) {
      appState.view = HASH_VIEW_MAP[slug];
    }

    // Navbar Slide-from-top entry (Type 2 Animation)
    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
      window.AIAnimations.slideIn(navbar, { direction: 'top', distance: 26, duration: 0.5 });
    }

    bindEvents();
    updateNavUI();
    renderCurrentViewHTML(false);
    window.AIAnimations.refreshActiveView(dom.main(), { animateReveals: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
