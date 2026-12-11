// AI Academy — UI Komponentlar va Sahifa Rendererlar (100% O'zbek tilida)

window.AIComponents = (function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function levelBadgeClass(level) {
    if (level === "Boshlang'ich") return 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30';
    if (level === "O'rta") return 'text-blue-300 bg-blue-500/15 border-blue-400/30';
    return 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30';
  }

  function renderCourseCard(course, delay = 0) {
    const progress = window.AIState.getCourseProgress(course.id);
    const isStarted = progress.completed > 0;
    const isFinished = progress.percent === 100;

    return `
      <div class="tilt-wrapper anim-slide h-full" data-slide="bottom" data-delay="${delay}">
        <article class="tilt-card glass-card rounded-2xl p-6 flex flex-col justify-between h-full overflow-hidden group" data-tilt-max="7" data-tilt-scale="1.015">
          <div class="relative z-10">
            <div class="h-1.5 w-full rounded-full bg-gradient-to-r ${course.gradient} mb-5 opacity-90"></div>

            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold border ${course.badgeColor}">
                ${escapeHtml(course.categoryLabel)}
              </span>
              <span class="px-2.5 py-1 rounded-full text-[11px] font-medium border ${levelBadgeClass(course.level)}">
                ${escapeHtml(course.level)}
              </span>
            </div>

            <h3 class="text-lg font-bold text-white font-display leading-snug group-hover:text-cyan-200 transition-colors">
              ${escapeHtml(course.title)}
            </h3>
            <p class="text-sm text-slate-400 mt-2 line-clamp-2 leading-relaxed">
              ${escapeHtml(course.subtitle)}
            </p>

            <div class="flex flex-wrap gap-1.5 mt-4">
              ${course.tools
                .map(
                  (t) => `<span class="px-2 py-0.5 rounded-md text-[11px] bg-white/5 border border-white/10 text-slate-300">${escapeHtml(t)}</span>`
                )
                .join('')}
            </div>
          </div>

          <div class="relative z-10 mt-6 pt-4 border-t border-white/10 space-y-4">
            <div class="flex items-center justify-between text-xs text-slate-400">
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
                </svg>
                ${escapeHtml(course.duration)} • ${course.lessons.length} dars
              </span>
              <span class="text-amber-300 font-medium">★ ${escapeHtml(course.rating)}</span>
            </div>

            ${
              isStarted
                ? `
                  <div>
                    <div class="flex justify-between text-[11px] mb-1">
                      <span class="text-slate-300">O'zlashtirish</span>
                      <span class="${isFinished ? 'text-emerald-300' : 'text-cyan-300'} font-semibold">${progress.percent}%</span>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-slate-800/90 overflow-hidden">
                      <div class="h-full rounded-full bg-gradient-to-r ${isFinished ? 'from-emerald-400 to-cyan-400' : 'from-violet-500 to-blue-500'}" style="width: ${progress.percent}%"></div>
                    </div>
                  </div>
                `
                : ''
            }

            <div class="flex items-center gap-2.5">
              <button data-action="open-course-modal" data-course-id="${escapeHtml(course.id)}" class="btn-secondary-ai flex-1 py-2.5 px-3 rounded-xl text-xs font-medium">
                Dastur
              </button>
              <button data-action="start-course" data-course-id="${escapeHtml(course.id)}" class="btn-primary-ai flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold">
                ${isFinished ? 'Takrorlash' : isStarted ? 'Davom ettirish' : 'Boshlash'}
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  // =========================================================================
  // 1. BOSH SAHIFA (Landing Page)
  // =========================================================================
  function renderHomeView(heroActiveTool = 'chatgpt') {
    const data = window.AI_DATA;
    const activeToolObj = data.tools.find((t) => t.id === heroActiveTool) || data.tools[0];
    const featuredCourses = data.courses.slice(0, 4);
    const previewNews = data.news.slice(0, 3);
    const sampleCert = {
      id: 'AIA-2026-8492',
      courseTitle: 'ChatGPT Pro: Mukammal Prompt Muhandisligi',
      level: "O'rta",
      studentName: window.AIState.isAuthenticated()
        ? window.AIState.getActiveProfile().fullName
        : 'Azizbek Rahimov',
      issuedAt: '2026-yil 11-dekabr',
      score: '100%'
    };

    return `
      <!-- HERO SECTION (Parallax + Slide Left/Right + 3D Tilt Showcase) -->
      <section id="heroSection" class="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <!-- Ko'p qatlamli Parallax fon qatlamlari (Type 4 Animation) -->
        <div class="absolute inset-0 bg-neural-grid parallax-layer pointer-events-none" data-parallax-speed="-0.18"></div>
        <div class="parallax-layer hero-depth-layer absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-violet-600/20 blur-[110px] pointer-events-none" data-parallax-speed="-0.3" data-depth="-22"></div>
        <div class="parallax-layer hero-depth-layer absolute top-1/4 -right-24 w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" data-parallax-speed="0.24" data-depth="24"></div>
        <div class="parallax-layer hero-depth-layer absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-cyan-500/10 blur-[95px] pointer-events-none" data-parallax-speed="0.15" data-depth="12"></div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <!-- Chap ustun (Slide from left) -->
            <div class="lg:col-span-6 space-y-6" data-slide-immediate data-slide="left">
              <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-pill text-xs font-medium text-cyan-200">
                <span class="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]"></span>
                O'zbekistondagi Zamonaviy AI Ta'lim Platformasi
              </div>

              <h1 class="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.1] font-display text-white">
                Sun'iy Intellektni
                <span class="text-gradient">Noldan Ekspert Darajasigacha</span>
                O'rganing
              </h1>

              <p class="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                ChatGPT, Claude, Gemini, Midjourney va AI Agentlar bilan ishlashni o'zbek tilidagi
                qadam-baqadam darslar, real loyihalar, interaktiv prompt laboratoriyasi va rasmiy sertifikatlar orqali egallang.
              </p>

              <div class="flex flex-wrap items-center gap-3.5 pt-1">
                <button data-action="hero-start" class="btn-primary-ai px-7 py-3.5 rounded-xl text-sm sm:text-base">
                  Bepul o'qishni boshlash
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button data-navigate="courses" class="btn-secondary-ai px-6 py-3.5 rounded-xl text-sm sm:text-base">
                  Barcha kurslarni ko'rish
                </button>
              </div>

              <!-- Platforma ko'rsatkichlari -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                <div class="glass-card rounded-xl p-3.5">
                  <div class="text-xl font-bold text-white font-display">8 ta</div>
                  <div class="text-xs text-slate-400 mt-0.5">Chuqurlashtirilgan kurs</div>
                </div>
                <div class="glass-card rounded-xl p-3.5">
                  <div class="text-xl font-bold text-cyan-300 font-display">36+</div>
                  <div class="text-xs text-slate-400 mt-0.5">Qadam-baqadam dars</div>
                </div>
                <div class="glass-card rounded-xl p-3.5">
                  <div class="text-xl font-bold text-violet-300 font-display">6+</div>
                  <div class="text-xs text-slate-400 mt-0.5">AI vosita qo'llanmasi</div>
                </div>
                <div class="glass-card rounded-xl p-3.5">
                  <div class="text-xl font-bold text-emerald-300 font-display">100%</div>
                  <div class="text-xs text-slate-400 mt-0.5">Amaliyot va Sertifikat</div>
                </div>
              </div>
            </div>

            <!-- O'ng ustun: Interaktiv 3D Prompt Interface Card (Slide from right + 3D Tilt) -->
            <div class="lg:col-span-6" data-slide-immediate data-slide="right" data-delay="0.12">
              <div class="tilt-wrapper hero-depth-layer" data-depth="10">
                <div class="tilt-card glass-card rounded-3xl p-5 sm:p-7 border border-violet-500/30 shadow-2xl" data-tilt-max="8" data-tilt-scale="1.015">
                  <div class="relative z-10 space-y-4">
                    <!-- Studio oynasi yuqori paneli -->
                    <div class="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                      <div class="flex items-center gap-2">
                        <span class="w-2.5 h-2.5 rounded-full bg-rose-400/80"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                        <span class="ml-2 text-xs font-medium text-slate-300 font-mono-code">AI Academy • Jonli Namuna</span>
                      </div>
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] bg-violet-500/20 text-violet-200 border border-violet-400/30">
                        3D Interaktiv Oyna
                      </span>
                    </div>

                    <!-- AI Vosita tanlash tugmalari -->
                    <div class="flex flex-wrap gap-2" id="heroToolTabs">
                      ${data.tools
                        .slice(0, 4)
                        .map(
                          (tool) => `
                            <button
                              data-action="hero-switch-tool"
                              data-tool-id="${escapeHtml(tool.id)}"
                              class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                tool.id === activeToolObj.id
                                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-indigo-500/30'
                                  : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                              }">
                              ${escapeHtml(tool.name)}
                            </button>
                          `
                        )
                        .join('')}
                    </div>

                    <!-- Tanlangan vosita prompt va natijasi -->
                    <div id="heroToolPreviewBody" class="space-y-3">
                      <div class="prompt-box rounded-xl p-4">
                        <div class="flex items-center justify-between mb-1.5">
                          <span class="text-[11px] uppercase tracking-wider text-violet-300 font-semibold">Sizning Promptingiz (${escapeHtml(activeToolObj.name)})</span>
                          <button data-action="copy-text" data-copy-value="${escapeHtml(activeToolObj.samplePrompt)}" class="text-[11px] text-cyan-300 hover:text-cyan-200 cursor-pointer">
                            Nusxalash
                          </button>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-200 font-mono-code leading-relaxed">
                          ${escapeHtml(activeToolObj.samplePrompt)}
                        </p>
                      </div>

                      <div class="rounded-xl p-4 bg-slate-900/75 border border-cyan-500/25">
                        <div class="flex items-center justify-between mb-1.5">
                          <span class="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">AI Natijasi</span>
                          <span class="text-[11px] text-emerald-300">✓ Optimallashtirilgan</span>
                        </div>
                        <pre class="text-xs text-slate-300 whitespace-pre-wrap font-sans leading-relaxed m-0">${escapeHtml(activeToolObj.simulatedReply)}</pre>
                      </div>
                    </div>

                    <div class="flex items-center justify-between pt-1 text-xs text-slate-400">
                      <span>O'zingiz sinab ko'rmoqchimisiz?</span>
                      <button data-navigate="tools" class="text-cyan-300 hover:text-cyan-200 font-semibold cursor-pointer">
                        Prompt Konstruktorini ochish →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- O'QISH YO'L XARITASI (Roadmap - Slide Animations) -->
      <section class="relative py-16 lg:py-24 border-t border-white/5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-12 anim-slide" data-slide="bottom">
            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Bosqichma-Bosqich Yo'l Xaritasi</span>
            <h2 class="text-3xl sm:text-4xl font-bold text-white mt-2 font-display">
              Boshlang'ichdan Ekspertgacha Aniq Tizim
            </h2>
            <p class="text-slate-400 mt-3 text-sm sm:text-base">
              Tartibsiz videolar o'rniga mantiqiy ketma-ketlikda tuzilgan o'quv dasturi bo'yicha o'sing.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            ${data.roadmap
              .map(
                (stage, idx) => `
                  <div class="anim-slide glass-card rounded-2xl p-6 flex flex-col justify-between" data-slide="${idx % 2 === 0 ? 'bottom' : 'top'}" data-delay="${idx * 0.08}">
                    <div>
                      <div class="flex items-center justify-between mb-4">
                        <span class="text-2xl font-extrabold font-display bg-gradient-to-r ${stage.color} bg-clip-text text-transparent">
                          ${escapeHtml(stage.stepNum || stage.step)}
                        </span>
                        <span class="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                          ${escapeHtml(stage.duration)}
                        </span>
                      </div>
                      <div class="text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1">${escapeHtml(stage.level)}</div>
                      <h3 class="text-lg font-bold text-white font-display leading-snug">${escapeHtml(stage.title)}</h3>
                      <p class="text-sm text-slate-400 mt-2.5 leading-relaxed">${escapeHtml(stage.description)}</p>
                    </div>
                    <div class="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/10">
                      ${stage.tools
                        .map((t) => `<span class="px-2 py-0.5 rounded text-[11px] bg-violet-500/15 text-violet-200 border border-violet-400/20">${escapeHtml(t)}</span>`)
                        .join('')}
                    </div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- TANLANGAN KURSLAR BO'LIMI -->
      <section class="relative py-16 lg:py-24 border-t border-white/5">
        <div class="parallax-layer absolute top-12 right-0 w-96 h-96 bg-purple-700/10 rounded-full blur-[120px] pointer-events-none" data-parallax-speed="0.22"></div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 anim-slide" data-slide="left">
            <div>
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">O'quv Dasturlari</span>
              <h2 class="text-3xl sm:text-4xl font-bold text-white mt-2 font-display">
                Mashhur AI Kurslari
              </h2>
              <p class="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
                Har bir kurs qadam-baqadam darslar, real prompt misollari, testlar va sertifikat bilan yakunlanadi.
              </p>
            </div>
            <button data-navigate="courses" class="btn-secondary-ai px-5 py-2.5 rounded-xl text-sm self-start sm:self-auto">
              Barcha 8 ta kursni ko'rish →
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${featuredCourses.map((c, idx) => renderCourseCard(c, idx * 0.07)).join('')}
          </div>
        </div>
      </section>

      <!-- AI VOSITALAR MARKAZI PREVIEW -->
      <section class="relative py-16 lg:py-24 border-t border-white/5 bg-slate-950/35">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 anim-slide" data-slide="bottom">
            <div>
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Amaliy Qo'llanmalar</span>
              <h2 class="text-3xl sm:text-4xl font-bold text-white mt-2 font-display">
                Eng Kuchli AI Vositalarni O'zlashtiring
              </h2>
            </div>
            <button data-navigate="tools" class="btn-primary-ai px-5 py-2.5 rounded-xl text-sm self-start sm:self-auto">
              Prompt Konstruktorini Sinash
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${data.tools
              .map(
                (tool, idx) => `
                  <div class="tilt-wrapper anim-fade" data-delay="${idx * 0.05}">
                    <div class="tilt-card glass-card rounded-2xl p-6 h-full flex flex-col justify-between" data-tilt-max="6" data-tilt-scale="1.015">
                      <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                          <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-gradient-to-br ${tool.accent} flex items-center justify-center text-slate-950 font-extrabold text-sm font-display">
                              ${escapeHtml(tool.name.slice(0, 2).toUpperCase())}
                            </div>
                            <div>
                              <h3 class="text-base font-bold text-white font-display">${escapeHtml(tool.name)}</h3>
                              <div class="text-xs text-slate-400">${escapeHtml(tool.maker)}</div>
                            </div>
                          </div>
                          <span class="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/10 text-cyan-300">
                            ${escapeHtml(tool.badge)}
                          </span>
                        </div>
                        <p class="text-sm text-slate-300 leading-relaxed mb-4">${escapeHtml(tool.tagline)}</p>
                        <ul class="space-y-1.5 text-xs text-slate-400">
                          ${tool.bestFor.slice(0, 3).map((b) => `<li class="flex items-center gap-2"><span class="text-violet-400">•</span>${escapeHtml(b)}</li>`).join('')}
                        </ul>
                      </div>
                      <button data-action="open-tool" data-tool-id="${escapeHtml(tool.id)}" class="mt-5 w-full btn-secondary-ai py-2.5 rounded-xl text-xs font-semibold">
                        Qo'llanmani ochish →
                      </button>
                    </div>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- SERTIFIKAT VA NATIJALAR BO'LIMI (3D Tilt Showcase + Slide Left/Right) -->
      <section class="relative py-16 lg:py-24 border-t border-white/5 overflow-hidden">
        <div class="parallax-layer absolute -bottom-24 left-0 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" data-parallax-speed="-0.2"></div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-5 space-y-5 anim-slide" data-slide="left">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Rasmiy Tasdiq</span>
              <h2 class="text-3xl sm:text-4xl font-bold text-white font-display leading-tight">
                Kursni Yakunlang va Raqamli Sertifikatga Ega Bo'ling
              </h2>
              <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
                Har bir kursning barcha darslari va testlarini tugatganingizdan so'ng sizning nomingizga
                noyob tekshiruv raqamiga ega AI Academy sertifikati rasmiylashtiriladi. Uni PDF ko'rinishida
                chop eting yoki yuqori sifatli PNG rasm sifatida yuklab olib rezyumengizga qo'shing.
              </p>
              <div class="space-y-2.5 text-sm text-slate-300">
                <div class="flex items-center gap-2.5">
                  <span class="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs">✓</span>
                  Shaxsiy ID raqami (AIA-2026-XXXX) bilan himoyalangan
                </div>
                <div class="flex items-center gap-2.5">
                  <span class="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs">✓</span>
                  LinkedIn va rezyume uchun tayyor PNG va PDF eksport
                </div>
                <div class="flex items-center gap-2.5">
                  <span class="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs">✓</span>
                  Kurs tugashi bilan Shaxsiy Kabinetda avtomatik ochiladi
                </div>
              </div>
              <div class="pt-2 flex flex-wrap gap-3">
                <button data-action="preview-sample-cert" class="btn-primary-ai px-5 py-3 rounded-xl text-sm">
                  Sertifikatni to'liq ko'rish
                </button>
                <button data-navigate="dashboard" class="btn-secondary-ai px-5 py-3 rounded-xl text-sm">
                  Kabinetga o'tish
                </button>
              </div>
            </div>

            <div class="lg:col-span-7 anim-slide" data-slide="right">
              ${window.AICertificate.renderCertificateMarkup(sampleCert, { interactiveTilt: true, id: 'homeCertShowcase' })}
            </div>
          </div>
        </div>
      </section>

      <!-- AI YANGILIKLAR PREVIEW -->
      <section class="relative py-16 lg:py-24 border-t border-white/5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 anim-slide" data-slide="bottom">
            <div>
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">AI Dunyosi Yangiliklari</span>
              <h2 class="text-3xl sm:text-4xl font-bold text-white mt-2 font-display">
                So'nggi Yangilanishlar va Tahlillar
              </h2>
            </div>
            <button data-navigate="news" class="btn-secondary-ai px-5 py-2.5 rounded-xl text-sm self-start sm:self-auto">
              Barcha yangiliklar →
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${previewNews
              .map(
                (item, idx) => `
                  <article class="anim-slide glass-card rounded-2xl p-6 flex flex-col justify-between" data-slide="bottom" data-delay="${idx * 0.08}">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold border ${item.tagColor}">${escapeHtml(item.category)}</span>
                        <span class="text-xs text-slate-400">${escapeHtml(item.date)}</span>
                      </div>
                      <h3 class="text-lg font-bold text-white font-display leading-snug">${escapeHtml(item.title)}</h3>
                      <p class="text-sm text-slate-400 mt-2.5 line-clamp-3 leading-relaxed">${escapeHtml(item.summary)}</p>
                    </div>
                    <div class="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span class="text-xs text-slate-400">${escapeHtml(item.readTime)} o'qish</span>
                      <button data-action="open-news" data-news-id="${escapeHtml(item.id)}" class="text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer">
                        Batafsil o'qish →
                      </button>
                    </div>
                  </article>
                `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- BITIRUVCHILAR FIKRLARI & KO'P BERILADIGAN SAVOLLAR -->
      <section class="relative py-16 lg:py-24 border-t border-white/5 bg-slate-950/35">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div class="text-center max-w-xl mx-auto mb-10 anim-fade">
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">O'quvchilar Natijalari</span>
              <h2 class="text-3xl font-bold text-white mt-2 font-display">Bitiruvchilarimiz Fikrlari</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${data.testimonials
                .map(
                  (t, idx) => `
                    <div class="anim-slide glass-card rounded-2xl p-6 flex flex-col justify-between" data-slide="bottom" data-delay="${idx * 0.08}">
                      <p class="text-sm text-slate-300 leading-relaxed italic">«${escapeHtml(t.quote)}»</p>
                      <div class="mt-5 pt-4 border-t border-white/10">
                        <div class="text-sm font-bold text-white">${escapeHtml(t.name)}</div>
                        <div class="text-xs text-slate-400">${escapeHtml(t.role)}</div>
                        <div class="text-[11px] text-cyan-300 mt-1">${escapeHtml(t.course)}</div>
                      </div>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>

          <!-- FAQ -->
          <div class="max-w-3xl mx-auto">
            <h2 class="text-2xl sm:text-3xl font-bold text-white text-center font-display mb-8 anim-fade">
              Ko'p Beriladigan Savollar
            </h2>
            <div class="space-y-3" id="faqAccordion">
              ${data.faqs
                .map(
                  (f, idx) => `
                    <div class="glass-card rounded-2xl overflow-hidden anim-fade" data-delay="${idx * 0.05}">
                      <button data-action="toggle-faq" data-faq-index="${idx}" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer">
                        <span class="text-sm sm:text-base font-semibold text-white">${escapeHtml(f.q)}</span>
                        <span class="faq-icon text-violet-300 text-xl transition-transform">+</span>
                      </button>
                      <div class="faq-answer hidden px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                        ${escapeHtml(f.a)}
                      </div>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // 2. KURSLAR KATALOGI (Courses + Categories + Search)
  // =========================================================================
  function filterCoursesList(filters) {
    const { category, level, tool, query } = filters;
    return window.AI_DATA.courses.filter((c) => {
      const catOk = category === 'all' || c.category === category;
      const levelOk = level === 'all' || c.level === level;
      const toolOk = tool === 'all' || c.tools.includes(tool);
      const q = (query || '').trim().toLowerCase();
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.tools.some((t) => t.toLowerCase().includes(q)) ||
        c.lessons.some((l) => l.title.toLowerCase().includes(q));
      return catOk && levelOk && toolOk && qOk;
    });
  }

  function renderCoursesResults(filters) {
    const filtered = filterCoursesList(filters);
    const { category, level, tool, query } = filters;
    return `
      <!-- Natijalar soni -->
      <div class="flex items-center justify-between text-xs text-slate-400">
        <span>Topilgan kurslar: <strong class="text-white">${filtered.length}</strong> ta</span>
        ${
          category !== 'all' || level !== 'all' || tool !== 'all' || query
            ? `<button data-action="reset-course-filters" class="text-cyan-300 hover:text-cyan-200 cursor-pointer">Filtrlarni tozalash</button>`
            : ''
        }
      </div>

      <!-- Kurslar gridi -->
      ${
        filtered.length
          ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${filtered.map((c, idx) => renderCourseCard(c, idx * 0.05)).join('')}</div>`
          : `
            <div class="glass-card rounded-2xl p-12 text-center space-y-4">
              <div class="text-3xl">🔍</div>
              <h3 class="text-xl font-bold text-white font-display">Mos kurs topilmadi</h3>
              <p class="text-sm text-slate-400 max-w-md mx-auto">Qidiruv so'zini o'zgartirib ko'ring yoki barcha filtrlarni tozalang.</p>
              <button data-action="reset-course-filters" class="btn-primary-ai px-5 py-2.5 rounded-xl text-sm">Barcha kurslarni ko'rsatish</button>
            </div>
          `
      }
    `;
  }

  function renderCoursesView(filters) {
    const data = window.AI_DATA;
    const { category, level, tool, query } = filters;
    const uniqueTools = ['all', 'ChatGPT', 'Claude', 'Gemini', 'Midjourney', 'API'];

    return `
      <section class="py-12 lg:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 anim-slide" data-slide="top">
            <div>
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Kurslar Katalogi</span>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-white mt-2 font-display">
                AI Kurslari: Boshlang'ichdan Ilg'or Darajagacha
              </h1>
              <p class="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
                Yo'nalish, murakkablik darajasi yoki AI vosita bo'yicha saralang va darhol o'rganishni boshlang.
              </p>
            </div>

            <!-- Qidiruv maydoni -->
            <div class="w-full lg:w-96 relative">
              <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                id="courseSearchInput"
                type="search"
                value="${escapeHtml(query)}"
                placeholder="Kurs, mavzu yoki vosita qidiring..."
                class="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-400 transition-colors"
              />
            </div>
          </div>

          <!-- Filtrlar paneli -->
          <div class="glass-card rounded-2xl p-4 sm:p-5 space-y-4 anim-fade">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs text-slate-400 mr-1">Kategoriya:</span>
              ${data.categories
                .map(
                  (cat) => `
                    <button
                      data-action="filter-course-cat"
                      data-cat="${escapeHtml(cat.id)}"
                      class="px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        category === cat.id
                          ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-indigo-500/25'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                      }">
                      ${escapeHtml(cat.label)}
                    </button>
                  `
                )
                .join('')}
            </div>

            <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-white/10">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs text-slate-400 mr-1">Daraja:</span>
                ${data.levels
                  .map(
                    (lvl) => `
                      <button
                        data-action="filter-course-level"
                        data-level="${escapeHtml(lvl.id)}"
                        class="px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                          level === lvl.id
                            ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                            : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                        }">
                        ${escapeHtml(lvl.label)}
                      </button>
                    `
                  )
                  .join('')}
              </div>

              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs text-slate-400 mr-1">Vosita:</span>
                ${uniqueTools
                  .map(
                    (t) => `
                      <button
                        data-action="filter-course-tool"
                        data-tool="${escapeHtml(t)}"
                        class="px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                          tool === t
                            ? 'bg-violet-500/25 text-violet-200 border border-violet-400/40'
                            : 'bg-white/5 text-slate-400 hover:text-white border border-white/10'
                        }">
                        ${t === 'all' ? 'Barcha vositalar' : escapeHtml(t)}
                      </button>
                    `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div id="coursesResultsContainer" class="space-y-6">
            ${renderCoursesResults(filters)}
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // 3. QADAM-BAQADAM DARS OYNASI (Lesson Workspace)
  // =========================================================================
  function renderLessonView(courseId, lessonId, quizFeedback = null) {
    const course = window.AI_DATA.courses.find((c) => c.id === courseId) || window.AI_DATA.courses[0];
    const lessonIndex = Math.max(
      0,
      course.lessons.findIndex((l) => l.id === lessonId)
    );
    const lesson = course.lessons[lessonIndex] || course.lessons[0];
    const profile = window.AIState.getActiveProfile();
    const progress = window.AIState.getCourseProgress(course.id);
    const isLessonCompleted = profile.completedLessons.includes(lesson.id);
    const quizPassed = Boolean(profile.quizScores[lesson.id]);
    const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
    const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;
    const earnedCert = profile.certificates.find((c) => c.courseId === course.id);

    return `
      <section class="py-8 lg:py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <!-- Yuqori navigatsiya va progress -->
          <div class="glass-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 anim-slide" data-slide="top">
            <div class="flex items-center gap-3">
              <button data-navigate="courses" class="btn-secondary-ai px-3.5 py-2 rounded-xl text-xs">
                ← Kurslarga qaytish
              </button>
              <div>
                <div class="text-xs text-violet-300 font-medium">${escapeHtml(course.categoryLabel)} • ${escapeHtml(course.level)}</div>
                <h1 class="text-base sm:text-lg font-bold text-white font-display">${escapeHtml(course.title)}</h1>
              </div>
            </div>

            <div class="flex items-center gap-4 min-w-[230px]">
              <div class="flex-1">
                <div class="flex justify-between text-xs mb-1">
                  <span class="text-slate-400">${progress.completed} / ${progress.total} dars tugatildi</span>
                  <span class="text-cyan-300 font-semibold">${progress.percent}%</span>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div class="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500" style="width: ${progress.percent}%"></div>
                </div>
              </div>
              ${
                earnedCert
                  ? `<button data-action="view-certificate" data-cert-id="${escapeHtml(earnedCert.id)}" class="btn-primary-ai px-3.5 py-2 rounded-xl text-xs whitespace-nowrap">🏆 Sertifikat</button>`
                  : ''
              }
            </div>
          </div>

          <!-- Asosiy 2 ustunli dars muhiti -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <!-- Chap panel: Darslar ro'yxati -->
            <aside class="lg:col-span-4 glass-card rounded-2xl p-4 sm:p-5 space-y-3 anim-slide" data-slide="left">
              <div class="flex items-center justify-between pb-2 border-b border-white/10">
                <h2 class="text-sm font-bold text-white font-display uppercase tracking-wider">Kurs Darslari</h2>
                <span class="text-xs text-slate-400">${course.lessons.length} qadam</span>
              </div>
              <div class="space-y-2">
                ${course.lessons
                  .map((l, idx) => {
                    const done = profile.completedLessons.includes(l.id);
                    const active = l.id === lesson.id;
                    return `
                      <button
                        data-action="select-lesson"
                        data-course-id="${escapeHtml(course.id)}"
                        data-lesson-id="${escapeHtml(l.id)}"
                        class="w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-violet-600/25 to-blue-600/20 border-violet-400/50 text-white'
                            : 'bg-white/[0.02] border-white/5 text-slate-300 hover:bg-white/[0.06]'
                        }">
                        <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          done
                            ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                            : active
                              ? 'bg-violet-500 text-white'
                              : 'bg-slate-800 text-slate-400'
                        }">
                          ${done ? '✓' : idx + 1}
                        </span>
                        <div class="min-w-0">
                          <div class="text-xs sm:text-sm font-semibold leading-snug">${escapeHtml(l.title)}</div>
                          <div class="text-[11px] text-slate-400 mt-1">${escapeHtml(l.duration)}</div>
                        </div>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </aside>

            <!-- O'ng panel: Dars tarkibi -->
            <div class="lg:col-span-8 space-y-6 anim-fade">
              <!-- Sarlavha va qisqacha ma'lumot -->
              <div class="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-200 border border-violet-400/30">
                    ${lessonIndex + 1}-qadam • ${escapeHtml(lesson.duration)}
                  </span>
                  ${
                    isLessonCompleted
                      ? `<span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">✓ Tugatilgan</span>`
                      : `<span class="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10">+80 XP mukofot</span>`
                  }
                </div>

                <h2 class="text-2xl sm:text-3xl font-extrabold text-white font-display leading-tight">
                  ${escapeHtml(lesson.title)}
                </h2>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed bg-blue-500/10 border border-blue-400/20 rounded-xl p-4">
                  <strong class="text-cyan-300">Asosiy g'oya:</strong> ${escapeHtml(lesson.summary)}
                </p>

                <!-- 1. Nazariya -->
                <div class="space-y-3 pt-2">
                  <h3 class="text-base font-bold text-white font-display flex items-center gap-2">
                    <span class="w-6 h-6 rounded-lg bg-violet-500/20 text-violet-300 flex items-center justify-center text-xs">1</span>
                    Nazariy Tushuncha
                  </h3>
                  ${lesson.theory.map((p) => `<p class="text-sm sm:text-base text-slate-300 leading-relaxed">${escapeHtml(p)}</p>`).join('')}
                </div>

                <!-- 2. Qadam-baqadam qo'llanma -->
                <div class="space-y-3 pt-3">
                  <h3 class="text-base font-bold text-white font-display flex items-center gap-2">
                    <span class="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs">2</span>
                    Qadam-baqadam Amaliy Qo'llanma
                  </h3>
                  <div class="space-y-2.5">
                    ${lesson.steps
                      .map(
                        (st, i) => `
                          <div class="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                            <span class="w-6 h-6 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">${i + 1}</span>
                            <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(st)}</p>
                          </div>
                        `
                      )
                      .join('')}
                  </div>
                </div>

                <!-- 3. Yomon vs Yaxshi Prompt -->
                <div class="space-y-3 pt-3">
                  <h3 class="text-base font-bold text-white font-display flex items-center gap-2">
                    <span class="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-xs">3</span>
                    Prompt Taqqoslash: Noto'g'ri vs Professional
                  </h3>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="rounded-xl p-4 bg-rose-950/30 border border-rose-500/30 space-y-2">
                      <div class="text-xs font-bold text-rose-300 uppercase tracking-wider">❌ Zaif Prompt</div>
                      <p class="text-xs sm:text-sm text-slate-300 font-mono-code leading-relaxed">${escapeHtml(lesson.promptComparison.bad)}</p>
                    </div>
                    <div class="rounded-xl p-4 bg-emerald-950/25 border border-emerald-500/35 space-y-2">
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-emerald-300 uppercase tracking-wider">✅ Kuchli Prompt</span>
                        <button data-action="copy-text" data-copy-value="${escapeHtml(lesson.promptComparison.good)}" class="text-xs text-cyan-300 hover:text-cyan-200 cursor-pointer">
                          Nusxalash
                        </button>
                      </div>
                      <p class="text-xs sm:text-sm text-slate-100 font-mono-code whitespace-pre-wrap leading-relaxed">${escapeHtml(lesson.promptComparison.good)}</p>
                    </div>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-300 bg-white/[0.03] rounded-xl p-3.5 border border-white/10">
                    <strong class="text-violet-300">Izoh:</strong> ${escapeHtml(lesson.promptComparison.explanation)}
                  </p>
                </div>

                <!-- 4. Bilimni tekshirish (Mini-test) -->
                <div class="space-y-3 pt-3">
                  <div class="flex items-center justify-between">
                    <h3 class="text-base font-bold text-white font-display flex items-center gap-2">
                      <span class="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs">4</span>
                      Bilimni Tekshirish (+30 XP)
                    </h3>
                    ${quizPassed ? `<span class="text-xs text-emerald-300 font-semibold">✓ To'g'ri yechildi</span>` : ''}
                  </div>

                  <div class="rounded-xl p-4 sm:p-5 bg-slate-900/70 border border-white/10 space-y-3">
                    <p class="text-sm sm:text-base font-semibold text-white">${escapeHtml(lesson.quiz.question)}</p>
                    <div class="space-y-2">
                      ${lesson.quiz.options
                        .map((opt, idx) => {
                          let optClass = 'bg-white/[0.03] border-white/10 text-slate-200 hover:bg-white/[0.08]';
                          if (quizFeedback && quizFeedback.selectedIndex === idx) {
                            optClass = quizFeedback.isCorrect
                              ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                              : 'bg-rose-500/20 border-rose-400/60 text-rose-200';
                          } else if (quizPassed && idx === lesson.quiz.correctIndex) {
                            optClass = 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200';
                          }
                          return `
                            <button
                              data-action="answer-quiz"
                              data-course-id="${escapeHtml(course.id)}"
                              data-lesson-id="${escapeHtml(lesson.id)}"
                              data-option-index="${idx}"
                              class="w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${optClass}">
                              ${escapeHtml(opt)}
                            </button>
                          `;
                        })
                        .join('')}
                    </div>

                    ${
                      quizFeedback
                        ? `
                          <div class="p-3 rounded-xl text-xs sm:text-sm ${
                            quizFeedback.isCorrect
                              ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30'
                              : 'bg-rose-500/15 text-rose-200 border border-rose-400/30'
                          }">
                            ${quizFeedback.isCorrect ? '🎉 ' : '⚠️ '}${escapeHtml(quizFeedback.message)}
                          </div>
                        `
                        : ''
                    }
                  </div>
                </div>

                <!-- 5. Amaliy vazifa -->
                <div class="rounded-xl p-4 sm:p-5 bg-gradient-to-r from-violet-950/50 to-blue-950/50 border border-violet-400/30 space-y-2.5">
                  <div class="text-xs font-bold uppercase tracking-wider text-cyan-300">5. Amaliy Topshiriq</div>
                  <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(lesson.task)}</p>
                  <button data-navigate="projects" class="text-xs font-semibold text-violet-300 hover:text-violet-200 cursor-pointer">
                    Amaliyot Laboratoriyasiga o'tish →
                  </button>
                </div>

                <!-- Pastki harakat tugmalari -->
                <div class="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    ${
                      prevLesson
                        ? `<button data-action="select-lesson" data-course-id="${escapeHtml(course.id)}" data-lesson-id="${escapeHtml(prevLesson.id)}" class="btn-secondary-ai px-4 py-2.5 rounded-xl text-xs sm:text-sm">← Oldingi dars</button>`
                        : `<span></span>`
                    }
                  </div>
                  <div class="flex flex-wrap items-center gap-3">
                    <button
                      data-action="complete-lesson"
                      data-course-id="${escapeHtml(course.id)}"
                      data-lesson-id="${escapeHtml(lesson.id)}"
                      data-next-lesson-id="${nextLesson ? escapeHtml(nextLesson.id) : ''}"
                      class="btn-primary-ai px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold">
                      ${
                        nextLesson
                          ? isLessonCompleted
                            ? "Keyingi darsga o'tish →"
                            : "Darsni yakunlash va keyingisiga o'tish →"
                          : isLessonCompleted
                            ? '🏆 Sertifikatni ochish'
                            : '🎓 Kursni yakunlash va Sertifikat olish'
                      }
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // 4. AI VOSITALAR MARKAZI VA PROMPT KONSTRUKTORI
  // =========================================================================
  function renderToolsView(selectedToolId = 'chatgpt', labState = {}) {
    const tools = window.AI_DATA.tools;
    const activeTool = tools.find((t) => t.id === selectedToolId) || tools[0];
    const mode = labState.mode || 'text';
    const generatedPrompt = labState.generatedPrompt || buildDefaultLabPrompt(mode, labState);
    const simResult = labState.simResult || '';

    return `
      <section class="py-12 lg:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="max-w-3xl anim-slide" data-slide="top">
            <span class="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">AI Vositalar Markazi</span>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-white mt-2 font-display">
              ChatGPT, Claude, Gemini, Midjourney va Boshqa AI Vositalar Qo'llanmasi
            </h1>
            <p class="text-slate-400 mt-2 text-sm sm:text-base">
              Qaysi vazifada qaysi AI vositasini tanlash kerakligini o'rganing va interaktiv Prompt Konstruktorida mukammal so'rovlar yarating.
            </p>
          </div>

          <!-- Vositalar tanlash tablari -->
          <div class="flex flex-wrap gap-2.5 anim-fade">
            ${tools
              .map(
                (t) => `
                  <button
                    data-action="select-tool-tab"
                    data-tool-id="${escapeHtml(t.id)}"
                    class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      t.id === activeTool.id
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-indigo-500/25'
                        : 'glass-card text-slate-300 hover:text-white'
                    }">
                    ${escapeHtml(t.name)}
                  </button>
                `
              )
              .join('')}
          </div>

          <!-- Tanlangan vosita batafsil qo'llanmasi -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-6 anim-slide" data-slide="left">
              <div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div class="flex items-center gap-3.5">
                  <div class="w-12 h-12 rounded-2xl bg-gradient-to-br ${activeTool.accent} flex items-center justify-center text-slate-950 font-extrabold text-lg font-display">
                    ${escapeHtml(activeTool.name.slice(0, 2).toUpperCase())}
                  </div>
                  <div>
                    <h2 class="text-2xl font-bold text-white font-display">${escapeHtml(activeTool.name)}</h2>
                    <div class="text-xs text-slate-400">Ishlab chiquvchi: ${escapeHtml(activeTool.maker)}</div>
                  </div>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                  ${escapeHtml(activeTool.badge)}
                </span>
              </div>

              <p class="text-slate-200 text-sm sm:text-base leading-relaxed">${escapeHtml(activeTool.tagline)}</p>

              <div>
                <h3 class="text-sm font-bold uppercase tracking-wider text-violet-300 mb-3">Qaysi vazifalarda eng kuchli?</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  ${activeTool.bestFor
                    .map(
                      (b) => `
                        <div class="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-slate-200 flex items-center gap-2">
                          <span class="text-cyan-400">✓</span> ${escapeHtml(b)}
                        </div>
                      `
                    )
                    .join('')}
                </div>
              </div>

              <div>
                <h3 class="text-sm font-bold uppercase tracking-wider text-cyan-300 mb-3">Qadam-baqadam foydalanish qoidalari</h3>
                <div class="space-y-2.5">
                  ${activeTool.tutorialSteps
                    .map(
                      (step, i) => `
                        <div class="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-white/10">
                          <span class="w-6 h-6 rounded-full bg-violet-500/25 text-violet-200 text-xs font-bold flex items-center justify-center shrink-0">${i + 1}</span>
                          <p class="text-xs sm:text-sm text-slate-200 leading-relaxed">${escapeHtml(step)}</p>
                        </div>
                      `
                    )
                    .join('')}
                </div>
              </div>

              <div class="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs sm:text-sm text-amber-100 leading-relaxed">
                <strong class="text-amber-300">💡 Pro Maslahat:</strong> ${escapeHtml(activeTool.proTip)}
              </div>
            </div>

            <!-- O'ng ustun: Tayyor shablon va namuna natija -->
            <div class="lg:col-span-5 space-y-5 anim-slide" data-slide="right">
              <div class="glass-card rounded-2xl p-6 space-y-4">
                <div class="flex items-center justify-between">
                  <h3 class="text-base font-bold text-white font-display">Namuna Prompt</h3>
                  <button data-action="copy-text" data-copy-value="${escapeHtml(activeTool.samplePrompt)}" class="btn-secondary-ai px-3 py-1.5 rounded-lg text-xs">
                    Nusxalash
                  </button>
                </div>
                <div class="prompt-box rounded-xl p-4">
                  <p class="text-xs sm:text-sm text-slate-200 font-mono-code whitespace-pre-wrap leading-relaxed">${escapeHtml(activeTool.samplePrompt)}</p>
                </div>
                <div>
                  <div class="text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-2">Kutilayotgan Natija</div>
                  <div class="rounded-xl p-4 bg-slate-900/75 border border-emerald-500/25">
                    <pre class="text-xs sm:text-sm text-slate-300 whitespace-pre-wrap font-sans leading-relaxed m-0">${escapeHtml(activeTool.simulatedReply)}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- INTERAKTIV PROMPT KONSTRUKTORI -->
          <div class="glass-card rounded-3xl p-6 sm:p-8 space-y-6 anim-slide" data-slide="bottom">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span class="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Interaktiv Vosita</span>
                <h2 class="text-2xl font-bold text-white font-display mt-1">Prompt Konstruktori va Simulyatori</h2>
                <p class="text-xs sm:text-sm text-slate-400 mt-1">Parametrlarni tanlang — tizim sizga tayyor professional prompt yaratib beradi.</p>
              </div>
              <div class="flex gap-2">
                <button data-action="lab-set-mode" data-mode="text" class="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${mode === 'text' ? 'bg-violet-600 text-white' : 'bg-white/5 text-slate-300 border border-white/10'}">
                  Matn AI (ChatGPT / Claude / Gemini)
                </button>
                <button data-action="lab-set-mode" data-mode="image" class="px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${mode === 'image' ? 'bg-blue-600 text-white' : 'bg-white/5 text-slate-300 border border-white/10'}">
                  Vizual AI (Midjourney)
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <!-- Chap: Parametrlar -->
              <div class="lg:col-span-5 space-y-4">
                ${
                  mode === 'text'
                    ? `
                      <div>
                        <label class="block text-xs text-slate-300 mb-1.5 font-medium">AI Roli</label>
                        <select id="labRole" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white">
                          <option value="Senior Marketing Strategi" ${labState.role === 'Senior Marketing Strategi' ? 'selected' : ''}>Senior Marketing Strategi</option>
                          <option value="Tajribali Dasturiy Arxitektor" ${labState.role === 'Tajribali Dasturiy Arxitektor' ? 'selected' : ''}>Tajribali Dasturiy Arxitektor</option>
                          <option value="Pedagog va O'quv Metodisti" ${labState.role === "Pedagog va O'quv Metodisti" ? 'selected' : ''}>Pedagog va O'quv Metodisti</option>
                          <option value="Biznes Tahlilchi" ${labState.role === 'Biznes Tahlilchi' ? 'selected' : ''}>Biznes Tahlilchi</option>
                        </select>
                      </div>
                      <div>
                        <label class="block text-xs text-slate-300 mb-1.5 font-medium">Mavzu yoki Vazifa</label>
                        <input id="labTopic" type="text" value="${escapeHtml(labState.topic || "Yangi onlayn ta'lim loyihasini ishga tushirish")}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white" />
                      </div>
                      <div class="grid grid-cols-2 gap-3">
                        <div>
                          <label class="block text-xs text-slate-300 mb-1.5 font-medium">Ohang (Tone)</label>
                          <select id="labTone" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white">
                            <option value="professional va amaliy" ${labState.tone === 'professional va amaliy' ? 'selected' : ''}>Professional va amaliy</option>
                            <option value="sodda va do'stona" ${labState.tone === "sodda va do'stona" ? 'selected' : ''}>Sodda va do'stona</option>
                            <option value="ishontiruvchi sotuv" ${labState.tone === 'ishontiruvchi sotuv' ? 'selected' : ''}>Sotuvchan</option>
                          </select>
                        </div>
                        <div>
                          <label class="block text-xs text-slate-300 mb-1.5 font-medium">Chiqish Formati</label>
                          <select id="labFormat" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white">
                            <option value="Markdown jadval" ${labState.format === 'Markdown jadval' ? 'selected' : ''}>Jadval (Markdown)</option>
                            <option value="5 bosqichli reja" ${labState.format === '5 bosqichli reja' ? 'selected' : ''}>5 bosqichli reja</option>
                            <option value="JSON tuzilma" ${labState.format === 'JSON tuzilma' ? 'selected' : ''}>JSON tuzilma</option>
                          </select>
                        </div>
                      </div>
                    `
                    : `
                      <div>
                        <label class="block text-xs text-slate-300 mb-1.5 font-medium">Asosiy Obyekt (Inglizcha/Uzbekcha)</label>
                        <input id="labSubject" type="text" value="${escapeHtml(labState.subject || 'Futuristic smart glasses on dark glass table')}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white" />
                      </div>
                      <div class="grid grid-cols-2 gap-3">
                        <div>
                          <label class="block text-xs text-slate-300 mb-1.5 font-medium">Vizual Uslub</label>
                          <select id="labStyle" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white">
                            <option value="hyper-realistic product photography, 85mm lens">Fotorealistik (85mm)</option>
                            <option value="futuristic 3D octane render, glassmorphism">3D Futuristik Render</option>
                            <option value="minimalist SaaS UI concept, dark mode">SaaS UI Kontseptsiya</option>
                          </select>
                        </div>
                        <div>
                          <label class="block text-xs text-slate-300 mb-1.5 font-medium">Yorug'lik</label>
                          <select id="labLighting" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white">
                            <option value="purple and cyan neon rim lighting">Binafsha & Ko'k Neon</option>
                            <option value="soft golden hour studio lighting">Yumshoq Studiya Nuri</option>
                            <option value="dramatic moody spotlight">Dramatik Fokus Nuri</option>
                          </select>
                        </div>
                      </div>
                      <div class="grid grid-cols-2 gap-3">
                        <div>
                          <label class="block text-xs text-slate-300 mb-1.5 font-medium">Tomonlar nisbati (--ar)</label>
                          <select id="labRatio" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white">
                            <option value="16:9">16:9 (Keng ekran)</option>
                            <option value="4:5">4:5 (Instagram)</option>
                            <option value="1:1">1:1 (Kvadrat)</option>
                            <option value="9:16">9:16 (Stories/Reels)</option>
                          </select>
                        </div>
                        <div>
                          <label class="block text-xs text-slate-300 mb-1.5 font-medium">Badiiylik (--stylize)</label>
                          <select id="labStylize" class="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-white">
                            <option value="150">150 (Aniqroq)</option>
                            <option value="300" selected>300 (Muvozanatli)</option>
                            <option value="650">650 (Badiiy)</option>
                          </select>
                        </div>
                      </div>
                    `
                }

                <button data-action="lab-generate" class="btn-primary-ai w-full py-3 rounded-xl text-sm font-semibold">
                  ✨ Promptni Yaratish va Sinash
                </button>
              </div>

              <!-- O'ng: Yaratilgan prompt va simulyatsiya -->
              <div class="lg:col-span-7 space-y-4">
                <div class="prompt-box rounded-2xl p-4 sm:p-5">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-semibold uppercase tracking-wider text-cyan-300">Tayyor Optimallashtirilgan Prompt</span>
                    <button data-action="copy-text" data-copy-value="${escapeHtml(generatedPrompt)}" class="btn-secondary-ai px-3 py-1 rounded-lg text-xs">
                      Nusxalash
                    </button>
                  </div>
                  <p id="labOutputPrompt" class="text-xs sm:text-sm text-slate-100 font-mono-code whitespace-pre-wrap leading-relaxed">${escapeHtml(generatedPrompt)}</p>
                </div>

                <div class="rounded-2xl p-4 sm:p-5 bg-slate-900/75 border border-violet-400/25 min-h-[150px]">
                  <div class="text-xs font-semibold uppercase tracking-wider text-violet-300 mb-2">Simulyatsiya Natijasi</div>
                  <pre class="text-xs sm:text-sm text-slate-300 whitespace-pre-wrap font-sans leading-relaxed m-0">${escapeHtml(
                    simResult ||
                      "«Promptni Yaratish va Sinash» tugmasini bosing — tizim tanlangan parametrlar asosida AI javob namunasini ko'rsatadi."
                  )}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function buildDefaultLabPrompt(mode, s = {}) {
    if (mode === 'image') {
      const subj = s.subject || 'Futuristic smart glasses on dark glass table';
      const style = s.style || 'hyper-realistic product photography, 85mm lens';
      const light = s.lighting || 'purple and cyan neon rim lighting';
      const ar = s.ratio || '16:9';
      const stylize = s.stylize || '300';
      return `${subj}, ${style}, ${light}, ultra detailed, clean composition --ar ${ar} --stylize ${stylize} --no watermark, blurry, text`;
    }
    const role = s.role || 'Senior Marketing Strategi';
    const topic = s.topic || "Yangi onlayn ta'lim loyihasini ishga tushirish";
    const tone = s.tone || 'professional va amaliy';
    const fmt = s.format || 'Markdown jadval';
    return `Sen ${role} rolidasan. Vazifa: "${topic}" mavzusida aniq harakatlar rejasini tuzib ber. Ohang: ${tone}. Natijani faqat ${fmt} ko'rinishida, o'zbek tilida taqdim et. Taxminiy umumiy gaplardan qoch va har bir bandga amaliy misol qo'sh.`;
  }

  // =========================================================================
  // 5. AMALIY LOYIHALAR VA PROMPT BAHOLAGICH
  // =========================================================================
  function renderProjectsView(levelFilter = 'all', evaluatorState = {}) {
    const projects = window.AI_DATA.projects.filter(
      (p) => levelFilter === 'all' || p.level === levelFilter
    );
    const profile = window.AIState.getActiveProfile();
    const evalPromptText = evaluatorState.promptText || '';
    const evalResult = evaluatorState.result || null;
    const activeProjectId = evaluatorState.projectId || (projects[0] ? projects[0].id : '');

    return `
      <section class="py-12 lg:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 anim-slide" data-slide="top">
            <div>
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Qo'lda Amaliyot</span>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-white mt-2 font-display">
                Amaliy Loyihalar va Mashqlar Laboratoriyasi
              </h1>
              <p class="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
                Har bir loyihaning bosqichlarini belgilab boring va o'z promptingizni aqlli baholagichda sinovdan o'tkazing.
              </p>
            </div>

            <div class="flex flex-wrap gap-2">
              ${['all', "Boshlang'ich", "O'rta", "Ilg'or"]
                .map(
                  (lvl) => `
                    <button
                      data-action="filter-project-level"
                      data-level="${escapeHtml(lvl)}"
                      class="px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                        levelFilter === lvl
                          ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                          : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                      }">
                      ${lvl === 'all' ? 'Barcha darajalar' : escapeHtml(lvl)}
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>

          <!-- Loyihalar ro'yxati -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${projects
              .map((proj, idx) => {
                const checkedSteps = profile.completedProjectSteps[proj.id] || [];
                const isDone = profile.completedProjects.includes(proj.id);
                return `
                  <article class="anim-slide glass-card rounded-2xl p-6 flex flex-col justify-between" data-slide="bottom" data-delay="${idx * 0.06}">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold border ${levelBadgeClass(proj.level)}">
                          ${escapeHtml(proj.level)}
                        </span>
                        <span class="text-xs font-semibold ${isDone ? 'text-emerald-300' : 'text-violet-300'}">
                          ${isDone ? '✓ Bajarildi' : `+${proj.xp} XP`}
                        </span>
                      </div>
                      <h3 class="text-lg font-bold text-white font-display leading-snug">${escapeHtml(proj.title)}</h3>
                      <p class="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">${escapeHtml(proj.description)}</p>

                      <div class="mt-4 space-y-2">
                        <div class="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                          Bosqichlar (${checkedSteps.length}/${proj.steps.length})
                        </div>
                        ${proj.steps
                          .map((st, sIdx) => {
                            const checked = checkedSteps.includes(sIdx);
                            return `
                              <label class="flex items-start gap-2.5 p-2 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer text-xs ${checked ? 'text-emerald-200 line-through opacity-80' : 'text-slate-300'}">
                                <input
                                  type="checkbox"
                                  data-action="toggle-project-step"
                                  data-project-id="${escapeHtml(proj.id)}"
                                  data-step-index="${sIdx}"
                                  ${checked ? 'checked' : ''}
                                  class="mt-0.5 accent-violet-500 rounded"
                                />
                                <span>${escapeHtml(st)}</span>
                              </label>
                            `;
                          })
                          .join('')}
                      </div>
                    </div>

                    <div class="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                      <button
                        data-action="load-project-evaluator"
                        data-project-id="${escapeHtml(proj.id)}"
                        class="btn-primary-ai w-full py-2.5 rounded-xl text-xs font-semibold">
                        Mashq maydoniga yuklash ↓
                      </button>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>

          <!-- PROMPT BAHOLAGICH LABORATORIYASI -->
          <div id="promptEvaluatorSection" class="glass-card rounded-3xl p-6 sm:p-8 space-y-6 anim-fade">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span class="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Aqlli Tekshiruv</span>
                <h2 class="text-2xl font-bold text-white font-display mt-1">Prompt Sifatini Baholash Laboratoriyasi</h2>
                <p class="text-xs sm:text-sm text-slate-400 mt-1">
                  O'z promptingizni yozing yoki loyiha shablonini yuklang. Tizim Rol, Vazifa, Kontekst, Format va Cheklovlar bo'yicha 100 ballik tahlil beradi.
                </p>
              </div>
              <select id="evaluatorProjectSelect" class="px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-xs sm:text-sm text-white">
                ${window.AI_DATA.projects
                  .map(
                    (p) => `<option value="${escapeHtml(p.id)}" ${p.id === activeProjectId ? 'selected' : ''}>${escapeHtml(p.title)}</option>`
                  )
                  .join('')}
              </select>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div class="lg:col-span-7 space-y-3">
                <label class="block text-xs font-medium text-slate-300">Sizning Promptingiz (O'zbek yoki Ingliz tilida):</label>
                <textarea
                  id="evaluatorTextarea"
                  rows="6"
                  placeholder="Masalan: Sen Tajribali Marketing Strategisan. Toshkentdagi yangi o'quv markazi uchun 5 ta Instagram posti g'oyasini jadval ko'rinishida yozib ber. Taxminiy gaplardan qoch..."
                  class="w-full p-4 rounded-2xl bg-slate-950/80 border border-white/15 text-sm text-white font-mono-code placeholder-slate-500 focus:outline-none focus:border-violet-400">${escapeHtml(evalPromptText)}</textarea>
                <div class="flex flex-wrap items-center gap-3">
                  <button data-action="evaluate-prompt" class="btn-primary-ai px-6 py-3 rounded-xl text-sm font-semibold">
                    Promptni Tekshirish va Baholash
                  </button>
                  <button data-action="insert-starter-prompt" class="btn-secondary-ai px-4 py-3 rounded-xl text-xs sm:text-sm">
                    Namuna shablonni qo'yish
                  </button>
                </div>
              </div>

              <div class="lg:col-span-5">
                <div class="rounded-2xl p-5 bg-slate-900/75 border border-white/10 h-full space-y-4">
                  ${
                    evalResult
                      ? `
                        <div class="flex items-center justify-between">
                          <span class="text-sm font-bold text-white font-display">Tahlil Natijasi</span>
                          <span class="px-3 py-1 rounded-full text-sm font-extrabold ${
                            evalResult.score >= 75
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                          }">
                            ${evalResult.score} / 100 ball
                          </span>
                        </div>
                        <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div class="h-full rounded-full bg-gradient-to-r ${evalResult.score >= 75 ? 'from-emerald-400 to-cyan-400' : 'from-amber-400 to-violet-500'}" style="width: ${evalResult.score}%"></div>
                        </div>
                        <div class="space-y-2 text-xs">
                          ${evalResult.checks
                            .map(
                              (ch) => `
                                <div class="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.03] border border-white/5">
                                  <span class="text-slate-200">${escapeHtml(ch.label)}</span>
                                  <span class="${ch.passed ? 'text-emerald-300' : 'text-amber-300'} font-semibold">${ch.passed ? '✓ Topildi' : '⚠️ Yetishmaydi'}</span>
                                </div>
                              `
                            )
                            .join('')}
                        </div>
                        <p class="text-xs text-slate-300 leading-relaxed pt-1">${escapeHtml(evalResult.summary)}</p>
                      `
                      : `
                        <div class="h-full flex flex-col justify-center items-center text-center py-6 space-y-2">
                          <div class="text-2xl">⚡</div>
                          <div class="text-sm font-semibold text-white">Tekshiruvga tayyor</div>
                          <p class="text-xs text-slate-400 max-w-xs">
                            Chap tomonga prompt yozing va tekshirish tugmasini bosing. 75+ ball to'plasangiz, tanlangan loyiha bajarilgan deb hisoblanadi!
                          </p>
                        </div>
                      `
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // 6. AI YANGILIKLAR VA TRENDLAR
  // =========================================================================
  function renderNewsView(category = 'all', onlySaved = false) {
    const profile = window.AIState.getActiveProfile();
    const cats = ['all', 'Modellar', 'Vositalar', "O'zbekiston AI", "Qo‘llanmalar"];
    const items = window.AI_DATA.news.filter((n) => {
      const catOk = category === 'all' || n.category === category;
      const savedOk = !onlySaved || profile.bookmarkedNews.includes(n.id);
      return catOk && savedOk;
    });

    return `
      <section class="py-12 lg:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 anim-slide" data-slide="top">
            <div>
              <span class="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Yangiliklar va Tahlillar</span>
              <h1 class="text-3xl sm:text-4xl font-extrabold text-white mt-2 font-display">
                AI Yangiliklar va Texnologik Yangilanishlar
              </h1>
              <p class="text-slate-400 mt-2 text-sm sm:text-base">
                Sun'iy intellekt olamidagi eng muhim yangiliklar va O'zbekiston bozoridagi o'zgarishlar.
              </p>
            </div>
            <button
              data-action="toggle-saved-news-filter"
              class="px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                onlySaved
                  ? 'bg-violet-600 text-white'
                  : 'glass-card text-slate-300 hover:text-white'
              }">
              🔖 Saqlanganlar (${profile.bookmarkedNews.length})
            </button>
          </div>

          <div class="flex flex-wrap gap-2 anim-fade">
            ${cats
              .map(
                (c) => `
                  <button
                    data-action="filter-news-cat"
                    data-cat="${escapeHtml(c)}"
                    class="px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer ${
                      category === c
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                        : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                    }">
                    ${c === 'all' ? 'Barcha mavzular' : escapeHtml(c)}
                  </button>
                `
              )
              .join('')}
          </div>

          ${
            items.length
              ? `
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  ${items
                    .map((item, idx) => {
                      const isSaved = profile.bookmarkedNews.includes(item.id);
                      return `
                        <article class="anim-slide glass-card rounded-2xl p-6 flex flex-col justify-between" data-slide="bottom" data-delay="${idx * 0.06}">
                          <div>
                            <div class="flex items-center justify-between gap-2 mb-3">
                              <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold border ${item.tagColor}">${escapeHtml(item.category)}</span>
                              <button data-action="bookmark-news" data-news-id="${escapeHtml(item.id)}" title="Saqlash" class="text-xs px-2.5 py-1 rounded-lg border cursor-pointer ${isSaved ? 'bg-violet-500/20 border-violet-400/40 text-violet-200' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'}">
                                ${isSaved ? '🔖 Saqlandi' : 'Saqlash'}
                              </button>
                            </div>
                            <div class="text-xs text-slate-400 mb-2">${escapeHtml(item.date)} • ${escapeHtml(item.readTime)}</div>
                            <h3 class="text-lg font-bold text-white font-display leading-snug">${escapeHtml(item.title)}</h3>
                            <p class="text-sm text-slate-400 mt-2.5 leading-relaxed">${escapeHtml(item.summary)}</p>
                          </div>
                          <div class="mt-5 pt-4 border-t border-white/10">
                            <button data-action="open-news" data-news-id="${escapeHtml(item.id)}" class="btn-secondary-ai w-full py-2.5 rounded-xl text-xs font-semibold">
                              To'liq maqolani o'qish →
                            </button>
                          </div>
                        </article>
                      `;
                    })
                    .join('')}
                </div>
              `
              : `
                <div class="glass-card rounded-2xl p-12 text-center space-y-3">
                  <div class="text-3xl">📰</div>
                  <h3 class="text-lg font-bold text-white">Hozircha saqlangan maqolalar yo'q</h3>
                  <p class="text-sm text-slate-400">Yoqqan maqolalaringizda "Saqlash" tugmasini bosing va keyin o'qing.</p>
                  <button data-action="toggle-saved-news-filter" class="btn-primary-ai px-5 py-2.5 rounded-xl text-xs">Barcha yangiliklarni ko'rish</button>
                </div>
              `
          }
        </div>
      </section>
    `;
  }

  // =========================================================================
  // 7. SHAXSIY KABINET (User Dashboard)
  // =========================================================================
  function renderDashboardView() {
    const isAuth = window.AIState.isAuthenticated();
    const profile = window.AIState.getActiveProfile();
    const rank = window.AIState.getUserRank(profile.xp);
    const totalLessonsCount = window.AI_DATA.courses.reduce((sum, c) => sum + c.lessons.length, 0);
    const enrolledOrStarted = window.AI_DATA.courses.filter((c) => {
      const p = window.AIState.getCourseProgress(c.id);
      return profile.enrolledCourses.includes(c.id) || p.completed > 0;
    });

    const days = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];
    const activity = profile.weeklyActivity || [15, 0, 0, 0, 0, 0, 0];
    const maxMin = Math.max(60, ...activity);

    return `
      <section class="py-12 lg:py-16">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          ${
            !isAuth
              ? `
                <div class="glass-card rounded-2xl p-5 sm:p-6 border border-violet-400/40 flex flex-col md:flex-row md:items-center justify-between gap-4 anim-slide" data-slide="top">
                  <div>
                    <div class="text-xs font-semibold uppercase tracking-wider text-cyan-300">Mehmon Rejimi</div>
                    <h2 class="text-lg sm:text-xl font-bold text-white font-display mt-1">
                      Natijalaringiz va sertifikatlaringizni doimiy saqlash uchun tizimga kiring
                    </h2>
                    <p class="text-xs sm:text-sm text-slate-300 mt-1">
                      Yangi hisob oching yoki tayyor «Demo Talaba (Azizbek Rahimov)» profili bilan barcha imkoniyatlarni sinab ko'ring.
                    </p>
                  </div>
                  <div class="flex flex-wrap gap-2.5 shrink-0">
                    <button data-action="demo-login" class="btn-primary-ai px-4 py-2.5 rounded-xl text-xs sm:text-sm">
                      Demo Profil bilan kirish
                    </button>
                    <button data-action="open-auth" data-tab="register" class="btn-secondary-ai px-4 py-2.5 rounded-xl text-xs sm:text-sm">
                      Ro'yxatdan o'tish
                    </button>
                  </div>
                </div>
              `
              : ''
          }

          <!-- Profil Header -->
          <div class="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 anim-slide" data-slide="left">
            <div class="flex items-center gap-4 sm:gap-5">
              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-2xl font-extrabold text-white font-display shadow-lg shadow-indigo-500/30 shrink-0">
                ${escapeHtml((profile.fullName || 'M').slice(0, 2).toUpperCase())}
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h1 class="text-2xl sm:text-3xl font-extrabold text-white font-display">${escapeHtml(profile.fullName)}</h1>
                  <span class="px-3 py-0.5 rounded-full text-xs font-semibold bg-violet-500/20 text-violet-200 border border-violet-400/30">
                    ${escapeHtml(rank)}
                  </span>
                </div>
                <p class="text-xs sm:text-sm text-slate-400 mt-1">Maqsad: ${escapeHtml(profile.goal)}</p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <button data-navigate="courses" class="btn-primary-ai px-5 py-2.5 rounded-xl text-xs sm:text-sm">
                Yangi kurs tanlash
              </button>
              ${
                isAuth
                  ? `<button data-action="logout" class="btn-secondary-ai px-4 py-2.5 rounded-xl text-xs sm:text-sm text-rose-300 border-rose-500/30">Chiqish</button>`
                  : `<button data-action="open-auth" data-tab="login" class="btn-secondary-ai px-4 py-2.5 rounded-xl text-xs sm:text-sm">Kirish</button>`
              }
            </div>
          </div>

          <!-- KPI Statistika Kartalari -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="glass-card rounded-2xl p-5 anim-slide" data-slide="bottom" data-delay="0.03">
              <div class="text-xs text-slate-400">Umumiy Tajriba (XP)</div>
              <div class="text-2xl sm:text-3xl font-extrabold text-gradient font-display mt-1">${profile.xp} XP</div>
              <div class="text-[11px] text-violet-300 mt-1">Daraja: ${escapeHtml(rank)}</div>
            </div>
            <div class="glass-card rounded-2xl p-5 anim-slide" data-slide="bottom" data-delay="0.06">
              <div class="text-xs text-slate-400">Tugatilgan Darslar</div>
              <div class="text-2xl sm:text-3xl font-extrabold text-cyan-300 font-display mt-1">${profile.completedLessons.length} / ${totalLessonsCount}</div>
              <div class="text-[11px] text-slate-400 mt-1">Qadam-baqadam progress</div>
            </div>
            <div class="glass-card rounded-2xl p-5 anim-slide" data-slide="bottom" data-delay="0.09">
              <div class="text-xs text-slate-400">Amaliy Loyihalar</div>
              <div class="text-2xl sm:text-3xl font-extrabold text-emerald-300 font-display mt-1">${profile.completedProjects.length} / ${window.AI_DATA.projects.length}</div>
              <div class="text-[11px] text-slate-400 mt-1">Bajarilgan topshiriqlar</div>
            </div>
            <div class="glass-card rounded-2xl p-5 anim-slide" data-slide="bottom" data-delay="0.12">
              <div class="text-xs text-slate-400">Sertifikatlar va Seriya</div>
              <div class="text-2xl sm:text-3xl font-extrabold text-amber-300 font-display mt-1">${profile.certificates.length} ta</div>
              <div class="text-[11px] text-amber-200/80 mt-1">🔥 ${profile.streak} kunlik faollik</div>
            </div>
          </div>

          <!-- Faol Kurslar va Haftalik Faollik Grafik -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div class="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4 anim-slide" data-slide="left">
              <div class="flex items-center justify-between">
                <h2 class="text-lg font-bold text-white font-display">Mening O'quv Kurslarim</h2>
                <button data-navigate="courses" class="text-xs text-cyan-300 hover:text-cyan-200 cursor-pointer">+ Barchasi</button>
              </div>

              ${
                enrolledOrStarted.length
                  ? `
                    <div class="space-y-3">
                      ${enrolledOrStarted
                        .map((c) => {
                          const pr = window.AIState.getCourseProgress(c.id);
                          return `
                            <div class="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                              <div class="flex-1 min-w-0">
                                <div class="text-xs text-violet-300">${escapeHtml(c.level)} • ${pr.completed}/${pr.total} dars</div>
                                <div class="text-sm sm:text-base font-bold text-white truncate mt-0.5">${escapeHtml(c.title)}</div>
                                <div class="w-full h-1.5 rounded-full bg-slate-800 mt-2.5 overflow-hidden">
                                  <div class="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" style="width: ${pr.percent}%"></div>
                                </div>
                              </div>
                              <div class="flex items-center gap-2 shrink-0">
                                <span class="text-xs font-bold ${pr.percent === 100 ? 'text-emerald-300' : 'text-cyan-300'}">${pr.percent}%</span>
                                <button data-action="start-course" data-course-id="${escapeHtml(c.id)}" class="btn-primary-ai px-3.5 py-2 rounded-xl text-xs">
                                  ${pr.percent === 100 ? "Ko'rish" : 'Davom ettirish'}
                                </button>
                              </div>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  `
                  : `
                    <div class="p-8 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-3">
                      <p class="text-sm text-slate-400">Hali hech qaysi kursni boshlamadingiz.</p>
                      <button data-navigate="courses" class="btn-primary-ai px-5 py-2.5 rounded-xl text-xs">Birinchi kursni boshlash</button>
                    </div>
                  `
              }
            </div>

            <!-- Haftalik o'qish faolligi -->
            <div class="lg:col-span-5 glass-card rounded-2xl p-6 space-y-5 anim-slide" data-slide="right">
              <div>
                <h2 class="text-lg font-bold text-white font-display">Haftalik O'qish Faolligi</h2>
                <p class="text-xs text-slate-400 mt-0.5">Kunlik o'qish va amaliyot daqiqalari</p>
              </div>
              <div class="grid grid-cols-7 gap-2 items-end h-44 pt-4">
                ${activity
                  .map((mins, i) => {
                    const pct = Math.max(8, Math.round((mins / maxMin) * 100));
                    return `
                      <div class="flex flex-col items-center justify-end h-full gap-2">
                        <span class="text-[10px] text-slate-400">${mins}d</span>
                        <div class="w-full max-w-[30px] rounded-t-lg bg-gradient-to-t from-violet-600/80 to-cyan-400/90 transition-all" style="height: ${pct}%"></div>
                        <span class="text-xs font-medium text-slate-300">${days[i]}</span>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          </div>

          <!-- MENING SERTIFIKATLARIM -->
          <div class="glass-card rounded-2xl p-6 sm:p-8 space-y-5 anim-fade">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 class="text-xl font-bold text-white font-display">Mening Rasmiy Sertifikatlarim</h2>
                <p class="text-xs sm:text-sm text-slate-400 mt-0.5">Kursning barcha darslarini yakunlaganingizda sertifikat shu yerda paydo bo'ladi.</p>
              </div>
            </div>

            ${
              profile.certificates.length
                ? `
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                    ${profile.certificates
                      .map(
                        (cert) => `
                          <div class="p-5 rounded-2xl bg-gradient-to-br from-violet-950/40 to-blue-950/40 border border-violet-400/35 flex flex-col justify-between gap-4">
                            <div>
                              <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-mono-code text-cyan-300">${escapeHtml(cert.id)}</span>
                                <span class="px-2.5 py-0.5 rounded-full text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">Tasdiqlangan</span>
                              </div>
                              <h3 class="text-base font-bold text-white mt-2 font-display">${escapeHtml(cert.courseTitle)}</h3>
                              <p class="text-xs text-slate-300 mt-1">Bitiruvchi: <strong>${escapeHtml(cert.studentName)}</strong> • ${escapeHtml(cert.issuedAt)}</p>
                            </div>
                            <div class="flex flex-wrap gap-2">
                              <button data-action="view-certificate" data-cert-id="${escapeHtml(cert.id)}" class="btn-primary-ai px-4 py-2 rounded-xl text-xs">
                                Ko'rish va Chop etish
                              </button>
                              <button data-action="download-cert-png" data-cert-id="${escapeHtml(cert.id)}" class="btn-secondary-ai px-4 py-2 rounded-xl text-xs">
                                PNG Yuklab olish
                              </button>
                            </div>
                          </div>
                        `
                      )
                      .join('')}
                  </div>
                `
                : `
                  <div class="p-8 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-3">
                    <div class="text-3xl">🎓</div>
                    <h3 class="text-base font-bold text-white">Hali sertifikat olinmagan</h3>
                    <p class="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
                      Istalgan kursning barcha darslarini yakunlang va shaxsiy AI Academy sertifikatingizni darhol qo'lga kiriting!
                    </p>
                    <button data-navigate="courses" class="btn-primary-ai px-5 py-2.5 rounded-xl text-xs">Kursga o'tish</button>
                  </div>
                `
            }
          </div>
        </div>
      </section>
    `;
  }

  return {
    escapeHtml,
    renderHomeView,
    renderCoursesView,
    renderCoursesResults,
    renderLessonView,
    renderToolsView,
    renderProjectsView,
    renderNewsView,
    renderDashboardView,
    buildDefaultLabPrompt
  };
})();
