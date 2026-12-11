// AI Academy — Foydalanuvchi holati, autentifikatsiya va o'quv jarayonini boshqarish (localStorage)

window.AIState = (function () {
  const STORAGE_KEY = 'ai_academy_platform_v1';

  const DEFAULT_DEMO_USER = {
    id: 'demo-azizbek',
    fullName: 'Azizbek Rahimov',
    email: 'azizbek@aiacademy.uz',
    password: 'demo1234',
    goal: 'Prompt muhandisligi va AI agentlar',
    level: "O'rta",
    joinedAt: '2026-11-12',
    xp: 1240,
    streak: 7,
    enrolledCourses: ['ai-asoslari', 'chatgpt-prompt', 'midjourney-dizayn'],
    completedLessons: [
      'ai-asoslari-1',
      'ai-asoslari-2',
      'ai-asoslari-3',
      'ai-asoslari-4',
      'ai-asoslari-5',
      'chatgpt-prompt-1',
      'chatgpt-prompt-2'
    ],
    quizScores: {
      'ai-asoslari-1': true,
      'ai-asoslari-2': true,
      'ai-asoslari-3': true,
      'ai-asoslari-4': true,
      'ai-asoslari-5': true,
      'chatgpt-prompt-1': true,
      'chatgpt-prompt-2': true
    },
    completedProjectSteps: {
      'proj-prompt-assistant': [0, 1, 2, 3],
      'proj-smm-funnel': [0, 1, 2]
    },
    completedProjects: ['proj-prompt-assistant'],
    bookmarkedNews: ['news-1', 'news-2'],
    certificates: [
      {
        id: 'AIA-2026-8492',
        courseId: 'ai-asoslari',
        courseTitle: "Sun'iy Intellekt Asoslari: Noldan Boshlash",
        level: "Boshlang'ich",
        studentName: 'Azizbek Rahimov',
        issuedAt: '2026-yil 4-dekabr',
        score: '100%'
      }
    ],
    weeklyActivity: [35, 55, 42, 68, 50, 85, 60]
  };

  function createGuestWorkspace() {
    return {
      id: 'guest',
      fullName: 'Mehmon Foydalanuvchi',
      email: '',
      goal: "Sun'iy intellektni o'rganish",
      level: "Boshlang'ich",
      joinedAt: '2026-12-11',
      xp: 0,
      streak: 1,
      enrolledCourses: [],
      completedLessons: [],
      quizScores: {},
      completedProjectSteps: {},
      completedProjects: [],
      bookmarkedNews: [],
      certificates: [],
      weeklyActivity: [15, 0, 0, 0, 0, 0, 0]
    };
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.users)) {
          if (!parsed.guest) parsed.guest = createGuestWorkspace();
          return parsed;
        }
      }
    } catch (e) {
      // ignore corrupted storage
    }
    const initial = {
      users: [structuredCloneSafe(DEFAULT_DEMO_USER)],
      currentUserId: null,
      guest: createGuestWorkspace()
    };
    saveDB(initial);
    return initial;
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function saveDB(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  let db = loadDB();

  function isAuthenticated() {
    return Boolean(db.currentUserId && db.users.some((u) => u.id === db.currentUserId));
  }

  function getActiveProfile() {
    if (db.currentUserId) {
      const found = db.users.find((u) => u.id === db.currentUserId);
      if (found) return found;
    }
    return db.guest;
  }

  function formatUzbekDate(dateObj = new Date()) {
    const months = [
      'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
      'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'
    ];
    const y = dateObj.getFullYear();
    const d = dateObj.getDate();
    const m = months[dateObj.getMonth()];
    return `${y}-yil ${d}-${m}`;
  }

  function generateCertId() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `AIA-2026-${num}`;
  }

  function register({ fullName, email, password, goal, level }) {
    const normalizedEmail = email.trim().toLowerCase();
    if (!fullName || fullName.trim().length < 2) {
      return { ok: false, error: "Iltimos, to'liq ism-familiyangizni kiriting." };
    }
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      return { ok: false, error: "To'g'ri elektron pochta manzilini kiriting." };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: "Parol kamida 6 ta belgidan iborat bo'lishi kerak." };
    }
    if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: "Bu elektron pochta allaqachon ro'yxatdan o'tgan." };
    }

    const guest = db.guest || createGuestWorkspace();
    const newUser = {
      id: 'user-' + Date.now(),
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      goal: goal || "AI ko'nikmalarini rivojlantirish",
      level: level || "Boshlang'ich",
      joinedAt: new Date().toISOString().slice(0, 10),
      xp: guest.xp + 50,
      streak: 1,
      enrolledCourses: [...guest.enrolledCourses],
      completedLessons: [...guest.completedLessons],
      quizScores: { ...guest.quizScores },
      completedProjectSteps: { ...guest.completedProjectSteps },
      completedProjects: [...guest.completedProjects],
      bookmarkedNews: [...guest.bookmarkedNews],
      certificates: guest.certificates.map((c) => ({ ...c, studentName: fullName.trim() })),
      weeklyActivity: [...guest.weeklyActivity]
    };

    db.users.push(newUser);
    db.currentUserId = newUser.id;
    db.guest = createGuestWorkspace();
    saveDB(db);
    return { ok: true, user: newUser };
  }

  function login({ email, password }) {
    const normalizedEmail = (email || '').trim().toLowerCase();
    const user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!user) {
      return { ok: false, error: 'Bunday elektron pochta topilmadi.' };
    }
    if (user.password !== password) {
      return { ok: false, error: "Parol noto'g'ri kiritildi." };
    }
    db.currentUserId = user.id;
    saveDB(db);
    return { ok: true, user };
  }

  function loginDemo() {
    let demo = db.users.find((u) => u.id === DEFAULT_DEMO_USER.id);
    if (!demo) {
      demo = structuredCloneSafe(DEFAULT_DEMO_USER);
      db.users.unshift(demo);
    }
    db.currentUserId = demo.id;
    saveDB(db);
    return { ok: true, user: demo };
  }

  function logout() {
    db.currentUserId = null;
    saveDB(db);
  }

  function enrollCourse(courseId) {
    const profile = getActiveProfile();
    if (!profile.enrolledCourses.includes(courseId)) {
      profile.enrolledCourses.push(courseId);
      profile.xp += 25;
      saveDB(db);
    }
  }

  function recordQuizPass(lessonId) {
    const profile = getActiveProfile();
    if (!profile.quizScores[lessonId]) {
      profile.quizScores[lessonId] = true;
      profile.xp += 30;
      saveDB(db);
    }
  }

  function completeLesson(courseId, lessonId) {
    const profile = getActiveProfile();
    if (!profile.enrolledCourses.includes(courseId)) {
      profile.enrolledCourses.push(courseId);
    }
    let newlyCompleted = false;
    if (!profile.completedLessons.includes(lessonId)) {
      profile.completedLessons.push(lessonId);
      profile.xp += 80;
      const dayIdx = 6;
      profile.weeklyActivity[dayIdx] = (profile.weeklyActivity[dayIdx] || 0) + 20;
      newlyCompleted = true;
    }

    let newCert = null;
    const course = (window.AI_DATA.courses || []).find((c) => c.id === courseId);
    if (course) {
      const allDone = course.lessons.every((l) => profile.completedLessons.includes(l.id));
      if (allDone && !profile.certificates.some((cert) => cert.courseId === courseId)) {
        newCert = {
          id: generateCertId(),
          courseId: course.id,
          courseTitle: course.title,
          level: course.level,
          studentName: profile.fullName,
          issuedAt: formatUzbekDate(new Date()),
          score: '100%'
        };
        profile.certificates.push(newCert);
        profile.xp += 200;
      }
    }

    saveDB(db);
    return { newlyCompleted, newCert };
  }

  function completeEntireCourse(courseId) {
    const course = (window.AI_DATA.courses || []).find((c) => c.id === courseId);
    if (!course) return null;
    let lastCert = null;
    course.lessons.forEach((l) => {
      const res = completeLesson(courseId, l.id);
      if (res.newCert) lastCert = res.newCert;
    });
    return lastCert;
  }

  function getCourseProgress(courseId) {
    const profile = getActiveProfile();
    const course = (window.AI_DATA.courses || []).find((c) => c.id === courseId);
    if (!course || !course.lessons.length) return { completed: 0, total: 0, percent: 0 };
    const completed = course.lessons.filter((l) => profile.completedLessons.includes(l.id)).length;
    const total = course.lessons.length;
    const percent = Math.round((completed / total) * 100);
    return { completed, total, percent };
  }

  function toggleProjectStep(projectId, stepIndex) {
    const profile = getActiveProfile();
    const current = profile.completedProjectSteps[projectId] || [];
    const idx = current.indexOf(stepIndex);
    if (idx === -1) {
      current.push(stepIndex);
    } else {
      current.splice(idx, 1);
    }
    profile.completedProjectSteps[projectId] = current;
    saveDB(db);
    return current;
  }

  function completeProject(projectId, xpEarned) {
    const profile = getActiveProfile();
    let isNew = false;
    if (!profile.completedProjects.includes(projectId)) {
      profile.completedProjects.push(projectId);
      profile.xp += xpEarned || 150;
      isNew = true;
      saveDB(db);
    }
    return isNew;
  }

  function toggleNewsBookmark(newsId) {
    const profile = getActiveProfile();
    const idx = profile.bookmarkedNews.indexOf(newsId);
    let saved = false;
    if (idx === -1) {
      profile.bookmarkedNews.push(newsId);
      saved = true;
    } else {
      profile.bookmarkedNews.splice(idx, 1);
      saved = false;
    }
    saveDB(db);
    return saved;
  }

  function updateCertificateName(certId, newName) {
    const profile = getActiveProfile();
    const cert = profile.certificates.find((c) => c.id === certId);
    if (cert && newName.trim().length >= 2) {
      cert.studentName = newName.trim();
      saveDB(db);
      return cert;
    }
    return null;
  }

  function getUserRank(xp) {
    if (xp >= 2000) return 'AI Arxitektor';
    if (xp >= 1200) return 'Prompt Ustasi';
    if (xp >= 600) return 'AI Tadqiqotchi';
    return 'Yangi Boshlovchi';
  }

  return {
    isAuthenticated,
    getActiveProfile,
    register,
    login,
    loginDemo,
    logout,
    enrollCourse,
    recordQuizPass,
    completeLesson,
    completeEntireCourse,
    getCourseProgress,
    toggleProjectStep,
    completeProject,
    toggleNewsBookmark,
    updateCertificateName,
    getUserRank,
    formatUzbekDate
  };
})();
