/* ============================================================================
   1) PORTFOLIO_CONFIG — عدّل بياناتك ومشاريعك وروابطك هنا فقط
   Edit your profile, skills, social links, and projects in this section.
   ============================================================================ */
const PORTFOLIO_CONFIG = {
  profile: {
    brand: "Ahmed-Geek",
    email: "ahmed@example.com", // ضع بريدك الإلكتروني الحقيقي هنا
    githubUrl: "https://github.com/Ahmed-Geek",
    linkedinUrl: "https://linkedin.com/in/ahmed-geek",
    xUrl: "https://x.com/ahmed_geek",
  },

  skills: [
    {
      title: { ar: "تطوير الواجهات والويب", en: "Web & Frontend" },
      items: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "Tailwind CSS", "REST APIs"],
    },
    {
      title: { ar: "بايثون والأنظمة الخلفية", en: "Python & Backend" },
      items: ["Python 3", "FastAPI", "Django", "Flask", "Automation", "Web Scraping"],
    },
    {
      title: { ar: "قواعد البيانات والأدوات", en: "Databases & Tools" },
      items: ["SQLite / PostgreSQL", "Git & GitHub", "GitHub Pages", "Linux CLI", "Docker"],
    },
  ],

  // لإضافة مشروع جديد: انسخ أي عنصر من القائمة وأضفه هنا
  // To add a project: copy any item below and update its fields.
  projects: [
    {
      id: "taskflow-api",
      category: "fullstack", // "web" | "python" | "fullstack"
      symbol: "API // UI",
      image: "", // اختياري: ضع رابط أو مسار صورة للمشروع مثل "./assets/project1.png"
      status: { ar: "نموذج قابل للتعديل", en: "Customizable Template" },
      title: {
        ar: "منصة إدارة المهام الذكية (TaskFlow)",
        en: "TaskFlow — Smart Task Manager",
      },
      summary: {
        ar: "تطبيق ويب متكامل لإدارة المهام والمشاريع بواجهة سريعة وواجهة برمجية مبنية بـ FastAPI مع مصادقة وتصنيف فوري.",
        en: "Full-stack task management app pairing a responsive JavaScript frontend with a FastAPI REST backend and instant filtering.",
      },
      highlights: {
        ar: [
          "واجهة مستخدم متجاوبة تدعم الوضع الليلي والنهاري.",
          "واجهة برمجية سريعة ببايثون (FastAPI) مع توثيق OpenAPI تلقائي.",
          "تخزين منظم للمهام مع حالات متابعة وتصفية لحظية.",
        ],
        en: [
          "Responsive interface with dark/light mode support.",
          "High-speed Python FastAPI backend with auto-generated OpenAPI docs.",
          "Structured task tracking with real-time status filters.",
        ],
      },
      tags: ["Python", "FastAPI", "JavaScript", "SQLite"],
      demoUrl: "https://ahmed-geek.github.io",
      repoUrl: "https://github.com/Ahmed-Geek",
    },
    {
      id: "py-auto-suite",
      category: "python",
      symbol: "py.auto()",
      image: "",
      status: { ar: "نموذج قابل للتعديل", en: "Customizable Template" },
      title: {
        ar: "حزمة أتمتة البيانات والتقارير ببايثون",
        en: "PyAuto — Data & Report Automation CLI",
      },
      summary: {
        ar: "أداة سطر أوامر ببايثون لجمع البيانات وتنظيفها وتوليد تقارير منظمة تلقائياً بصيغ CSV وJSON وHTML.",
        en: "Python CLI utility that collects, cleans, and exports structured CSV, JSON, and HTML summary reports automatically.",
      },
      highlights: {
        ar: [
          "جدولة المهام الدورية ومعالجة الملفات الكبيرة بكفاءة.",
          "التحقق التلقائي من الأخطاء وتسجيل العمليات (Logging).",
          "تصدير تقارير جاهزة للمشاركة بضغطة واحدة.",
        ],
        en: [
          "Batch processing for large datasets with clean error handling.",
          "Structured execution logs and automated validation checks.",
          "One-command export to CSV, JSON, and shareable HTML.",
        ],
      },
      tags: ["Python 3", "CLI", "Automation", "Pandas"],
      demoUrl: "",
      repoUrl: "https://github.com/Ahmed-Geek",
    },
    {
      id: "devlanding-kit",
      category: "web",
      symbol: "<UI />",
      image: "",
      status: { ar: "نموذج قابل للتعديل", en: "Customizable Template" },
      title: {
        ar: "صفحة هبوط احترافية للمنتجات التقنية",
        en: "Modern Tech Product Landing Page",
      },
      summary: {
        ar: "موقع تعريفي سريع وعالي الأداء مصمم بـ HTML وCSS وJavaScript بدون مكتبات ثقيلة مع دعم كامل للغة العربية RTL.",
        en: "Lightweight, high-Lighthouse-score landing page built with vanilla HTML/CSS/JS and full RTL/LTR support.",
      },
      highlights: {
        ar: [
          "أداء تحميل فائق السرعة وتوافق كامل مع الجوال.",
          "تهيئة كاملة لمحركات البحث (SEO) ووسوم المشاركة.",
          "حركات تفاعلية ناعمة وتحسينات وصول (Accessibility).",
        ],
        en: [
          "Zero-dependency fast loading with mobile-first responsiveness.",
          "Built-in SEO metadata and social sharing tags.",
          "Accessible keyboard navigation and smooth micro-interactions.",
        ],
      },
      tags: ["HTML5", "CSS3", "JavaScript", "SEO"],
      demoUrl: "https://ahmed-geek.github.io",
      repoUrl: "https://github.com/Ahmed-Geek",
    },
    {
      id: "url-monitor-bot",
      category: "python",
      symbol: "200 OK",
      image: "",
      status: { ar: "نموذج قابل للتعديل", en: "Customizable Template" },
      title: {
        ar: "مراقب توفر المواقع وتنبيهات الحالة",
        en: "SitePulse — Uptime & Status Monitor",
      },
      summary: {
        ar: "سكربت بايثون خفيف يفحص حالة المواقع وزمن الاستجابة بشكل دوري ويرسل تنبيهات فورية عند حدوث أي انقطاع.",
        en: "Lightweight Python health-checker that monitors endpoints, tracks response latency, and triggers instant alerts on downtime.",
      },
      highlights: {
        ar: [
          "فحص متزامن لعدة روابط مع قياس زمن الاستجابة.",
          "تنبيهات فورية عبر البريد أو Webhook عند تغير الحالة.",
          "سجل تاريخي بسيط لحالة التشغيل.",
        ],
        en: [
          "Concurrent endpoint checks with response-time tracking.",
          "Instant alert hooks via email or webhook on status changes.",
          "Compact uptime history logging.",
        ],
      },
      tags: ["Python", "AsyncIO", "HTTP", "Monitoring"],
      demoUrl: "",
      repoUrl: "https://github.com/Ahmed-Geek",
    },
  ],
};

/* ============================================================================
   2) Bilingual Dictionary (AR / EN)
   ============================================================================ */
const I18N = {
  ar: {
    "nav.about": "نبذة عني",
    "nav.skills": "المهارات",
    "nav.projects": "المشاريع",
    "nav.contact": "تواصل معي",
    "hero.badge": "متاح للمشاريع البرمجية والتعاون التقني",
    "hero.greeting": "مرحباً، أنا",
    "hero.role": "مطور مواقع إلكترونية ومبرمج بايثون",
    "hero.description":
      "أبني تطبيقات ويب سريعة ومتجاوبة، وأطوّر حلول بايثون وأدوات أتمتة عملية تركّز على الأداء، النظافة البرمجية، وتجربة المستخدم.",
    "hero.ctaProjects": "استعرض المشاريع",
    "hero.ctaContact": "تواصل معي",
    "hero.copySnippet": "نسخ",
    "about.kicker": "من أنا",
    "about.title": "نبذة مختصرة",
    "about.p1":
      "أنا مطور مواقع إلكترونية ومبرمج بايثون شغوف بتحويل الأفكار إلى منتجات رقمية عملية وموثوقة. أجمع بين تصميم الواجهات الأمامية النظيفة وبناء الأنظمة الخلفية والأدوات البرمجية بلغة Python.",
    "about.p2":
      "أحرص في كل مشروع على بساطة الكود وقابليته للتطوير، سرعة التحميل، ودعم تجربة استخدام مريحة على مختلف الأجهزة.",
    "about.pillar1Title": "تطوير الويب الحديث",
    "about.pillar1Desc": "تصميم صفحات وتطبيقات متجاوبة، سريعة، ومهيأة لمحركات البحث.",
    "about.pillar2Title": "برمجة بايثون والأتمتة",
    "about.pillar2Desc": "بناء واجهات APIs، سكربتات أتمتة، وأدوات معالجة بيانات فعالة.",
    "about.pillar3Title": "كود نظيف ومفتوح",
    "about.pillar3Desc": "توثيق واضح، هيكلة منظمة، وإدارة احترافية للإصدارات عبر Git.",
    "skills.kicker": "التقنيات",
    "skills.title": "المهارات والأدوات",
    "projects.kicker": "معرض الأعمال",
    "projects.title": "أبرز المشاريع",
    "projects.subtitle":
      "مجموعة مختارة من مشاريع الويب وبايثون. يمكنك تعديلها أو إضافة مشاريعك بسهولة من ملف app.js.",
    "projects.filterAll": "الكل",
    "projects.filterWeb": "تطوير الويب",
    "projects.filterPython": "بايثون",
    "projects.filterFullstack": "متكامل",
    "projects.demo": "معاينة",
    "projects.code": "الكود",
    "projects.details": "التفاصيل",
    "projects.empty": "لا توجد مشاريع ضمن هذا التصنيف حالياً.",
    "contact.kicker": "لنبدأ العمل معاً",
    "contact.title": "تواصل معي",
    "contact.desc":
      "هل لديك فكرة موقع، أداة بايثون، أو فرصة تعاون؟ يسعدني تواصلك عبر البريد الإلكتروني أو حساباتي البرمجية.",
    "contact.copyEmail": "نسخ البريد الإلكتروني",
    "contact.emailBtn": "إرسال بريد",
    "footer.backTop": "العودة للأعلى ↑",
    "footer.copy": "© 2026 Ahmed-Geek — مطور مواقع ومبرمج بايثون.",
    "toast.emailCopied": "تم نسخ البريد الإلكتروني!",
    "toast.codeCopied": "تم نسخ الكود!",
    "cat.web": "تطوير ويب",
    "cat.python": "بايثون",
    "cat.fullstack": "تطبيق متكامل",
  },
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "hero.badge": "Available for web projects & technical collaborations",
    "hero.greeting": "Hi, I'm",
    "hero.role": "Web Developer & Python Programmer",
    "hero.description":
      "I build fast, responsive web applications and practical Python automation & backend tools focused on clean code, performance, and great user experience.",
    "hero.ctaProjects": "View Projects",
    "hero.ctaContact": "Contact Me",
    "hero.copySnippet": "Copy",
    "about.kicker": "About Me",
    "about.title": "Who I Am",
    "about.p1":
      "I am a web developer and Python programmer passionate about turning ideas into reliable, practical digital products. I combine clean frontend interfaces with solid Python backends and automation scripts.",
    "about.p2":
      "In every project, I focus on maintainable code architecture, fast load times, and an effortless experience across desktop and mobile devices.",
    "about.pillar1Title": "Modern Web Development",
    "about.pillar1Desc": "Responsive, fast-loading websites and web apps built with SEO in mind.",
    "about.pillar2Title": "Python & Automation",
    "about.pillar2Desc": "APIs, workflow automation scripts, and efficient data-processing tools.",
    "about.pillar3Title": "Clean & Maintainable Code",
    "about.pillar3Desc": "Clear documentation, organized structure, and clean Git workflows.",
    "skills.kicker": "Tech Stack",
    "skills.title": "Skills & Tools",
    "projects.kicker": "Portfolio",
    "projects.title": "Featured Projects",
    "projects.subtitle":
      "A curated showcase of web and Python projects. Easily customize or add your own inside app.js.",
    "projects.filterAll": "All",
    "projects.filterWeb": "Web",
    "projects.filterPython": "Python",
    "projects.filterFullstack": "Full Stack",
    "projects.demo": "Live Demo",
    "projects.code": "Source Code",
    "projects.details": "Details",
    "projects.empty": "No projects found in this category yet.",
    "contact.kicker": "Let's Build Together",
    "contact.title": "Get in Touch",
    "contact.desc":
      "Have a website idea, Python tool, or collaboration opportunity? Feel free to reach out via email or GitHub.",
    "contact.copyEmail": "Copy Email",
    "contact.emailBtn": "Send Email",
    "footer.backTop": "Back to Top ↑",
    "footer.copy": "© 2026 Ahmed-Geek — Web Developer & Python Programmer.",
    "toast.emailCopied": "Email copied to clipboard!",
    "toast.codeCopied": "Snippet copied!",
    "cat.web": "Web Dev",
    "cat.python": "Python",
    "cat.fullstack": "Full Stack",
  },
};

/* ============================================================================
   3) App State & Initialization
   ============================================================================ */
const state = {
  lang: localStorage.getItem("ag_lang") || "ar",
  theme:
    localStorage.getItem("ag_theme") ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"),
  filter: "all",
};

const els = {
  html: document.documentElement,
  langToggle: document.getElementById("lang-toggle"),
  langLabel: document.getElementById("lang-label"),
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  mobileMenu: document.getElementById("mobile-menu"),
  skillsGrid: document.getElementById("skills-grid"),
  projectsGrid: document.getElementById("projects-grid"),
  filterBar: document.getElementById("project-filters"),
  contactLinks: document.getElementById("contact-links"),
  footerCopy: document.getElementById("footer-copy"),
  copyCodeBtn: document.getElementById("copy-code-btn"),
  heroCodeContent: document.getElementById("hero-code-content"),
  modal: document.getElementById("project-modal"),
  modalClose: document.getElementById("modal-close"),
  modalCategory: document.getElementById("modal-category"),
  modalTitle: document.getElementById("modal-title"),
  modalSummary: document.getElementById("modal-summary"),
  modalHighlights: document.getElementById("modal-highlights"),
  modalTags: document.getElementById("modal-tags"),
  modalLinks: document.getElementById("modal-links"),
  toast: document.getElementById("toast"),
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || key;
}

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function applyTheme(theme) {
  state.theme = theme;
  els.html.setAttribute("data-theme", theme);
  localStorage.setItem("ag_theme", theme);
}

function applyLanguage(lang) {
  state.lang = lang;
  els.html.setAttribute("lang", lang);
  els.html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  els.langLabel.textContent = lang === "ar" ? "EN" : "AR";
  localStorage.setItem("ag_lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    node.textContent = t(key);
  });

  els.footerCopy.textContent = t("footer.copy");
  renderSkills();
  renderFilterCounts();
  renderProjects();
  renderContact();
}

/* ============================================================================
   4) Dynamic Rendering
   ============================================================================ */
function renderSkills() {
  els.skillsGrid.innerHTML = "";
  PORTFOLIO_CONFIG.skills.forEach((group) => {
    const card = document.createElement("article");
    card.className = "card skill-card";

    const heading = document.createElement("h3");
    heading.textContent = group.title[state.lang];

    const chips = document.createElement("div");
    chips.className = "skill-chips";
    group.items.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "skill-chip";
      chip.textContent = item;
      chips.appendChild(chip);
    });

    card.appendChild(heading);
    card.appendChild(chips);
    els.skillsGrid.appendChild(card);
  });
}

function renderFilterCounts() {
  const counts = {
    all: PORTFOLIO_CONFIG.projects.length,
    web: 0,
    python: 0,
    fullstack: 0,
  };
  PORTFOLIO_CONFIG.projects.forEach((p) => {
    if (counts[p.category] !== undefined) counts[p.category] += 1;
  });

  document.querySelectorAll(".filter-count").forEach((el) => {
    const key = el.getAttribute("data-count");
    el.textContent = counts[key] ?? 0;
  });
}

function createLinkIcon(kind) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(svgNS, "path");
  if (kind === "demo") {
    path.setAttribute("d", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3");
  } else if (kind === "code") {
    path.setAttribute("d", "m16 18 6-6-6-6M8 6l-6 6 6 6");
  } else {
    path.setAttribute("d", "M12 16v-4M12 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z");
  }
  svg.appendChild(path);
  return svg;
}

function renderProjects() {
  els.projectsGrid.innerHTML = "";
  const filtered =
    state.filter === "all"
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((p) => p.category === state.filter);

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-subtitle";
    empty.textContent = t("projects.empty");
    els.projectsGrid.appendChild(empty);
    return;
  }

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card project-card";

    // Banner
    const banner = document.createElement("div");
    banner.className = project.image ? "project-banner has-image" : "project-banner";

    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.title[state.lang];
      img.loading = "lazy";
      banner.appendChild(img);
    }

    const overlay = document.createElement("div");
    overlay.className = "project-banner-overlay";

    const catBadge = document.createElement("span");
    catBadge.className = "project-category-badge";
    catBadge.textContent = t(`cat.${project.category}`);
    overlay.appendChild(catBadge);

    if (project.status && project.status[state.lang]) {
      const statusBadge = document.createElement("span");
      statusBadge.className = "project-status-badge";
      statusBadge.textContent = project.status[state.lang];
      overlay.appendChild(statusBadge);
    }
    banner.appendChild(overlay);

    if (!project.image) {
      const sym = document.createElement("span");
      sym.className = "project-symbol";
      sym.dir = "ltr";
      sym.textContent = project.symbol || "</>";
      banner.appendChild(sym);
    }

    // Body
    const body = document.createElement("div");
    body.className = "project-body";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = project.title[state.lang];

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.summary[state.lang];

    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.tags.forEach((tagText) => {
      const tag = document.createElement("span");
      tag.className = "project-tag";
      tag.textContent = tagText;
      tags.appendChild(tag);
    });

    const actions = document.createElement("div");
    actions.className = "project-actions";

    if (project.demoUrl) {
      const demoLink = document.createElement("a");
      demoLink.className = "project-link primary";
      demoLink.href = project.demoUrl;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.appendChild(createLinkIcon("demo"));
      demoLink.appendChild(document.createTextNode(t("projects.demo")));
      actions.appendChild(demoLink);
    }

    if (project.repoUrl) {
      const codeLink = document.createElement("a");
      codeLink.className = "project-link";
      codeLink.href = project.repoUrl;
      codeLink.target = "_blank";
      codeLink.rel = "noopener noreferrer";
      codeLink.appendChild(createLinkIcon("code"));
      codeLink.appendChild(document.createTextNode(t("projects.code")));
      actions.appendChild(codeLink);
    }

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "project-link";
    detailsBtn.appendChild(createLinkIcon("details"));
    detailsBtn.appendChild(document.createTextNode(t("projects.details")));
    detailsBtn.addEventListener("click", () => openProjectModal(project));
    actions.appendChild(detailsBtn);

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(tags);
    body.appendChild(actions);

    card.appendChild(banner);
    card.appendChild(body);
    els.projectsGrid.appendChild(card);
  });
}

function openProjectModal(project) {
  els.modalCategory.textContent = t(`cat.${project.category}`);
  els.modalTitle.textContent = project.title[state.lang];
  els.modalSummary.textContent = project.summary[state.lang];

  els.modalHighlights.innerHTML = "";
  const list = document.createElement("ul");
  (project.highlights[state.lang] || []).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  els.modalHighlights.appendChild(list);

  els.modalTags.innerHTML = "";
  project.tags.forEach((tagText) => {
    const tag = document.createElement("span");
    tag.className = "project-tag";
    tag.textContent = tagText;
    els.modalTags.appendChild(tag);
  });

  els.modalLinks.innerHTML = "";
  if (project.demoUrl) {
    const demo = document.createElement("a");
    demo.className = "btn btn-primary";
    demo.href = project.demoUrl;
    demo.target = "_blank";
    demo.rel = "noopener noreferrer";
    demo.textContent = t("projects.demo");
    els.modalLinks.appendChild(demo);
  }
  if (project.repoUrl) {
    const repo = document.createElement("a");
    repo.className = "btn btn-secondary";
    repo.href = project.repoUrl;
    repo.target = "_blank";
    repo.rel = "noopener noreferrer";
    repo.textContent = t("projects.code");
    els.modalLinks.appendChild(repo);
  }

  els.modal.hidden = false;
  els.modalClose.focus();
}

function closeProjectModal() {
  els.modal.hidden = true;
}

function renderContact() {
  const { email, githubUrl, linkedinUrl, xUrl } = PORTFOLIO_CONFIG.profile;
  els.contactLinks.innerHTML = "";

  if (email) {
    const mailBtn = document.createElement("a");
    mailBtn.className = "btn btn-primary";
    mailBtn.href = `mailto:${email}`;
    mailBtn.textContent = t("contact.emailBtn");
    els.contactLinks.appendChild(mailBtn);

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-secondary";
    copyBtn.textContent = t("contact.copyEmail");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast(t("toast.emailCopied"));
      } catch {
        showToast(email);
      }
    });
    els.contactLinks.appendChild(copyBtn);
  }

  const socials = [
    { label: "GitHub", url: githubUrl },
    { label: "LinkedIn", url: linkedinUrl },
    { label: "X / Twitter", url: xUrl },
  ];

  socials.forEach(({ label, url }) => {
    if (!url) return;
    const a = document.createElement("a");
    a.className = "btn btn-secondary";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = label;
    els.contactLinks.appendChild(a);
  });
}

/* ============================================================================
   5) Event Listeners
   ============================================================================ */
els.langToggle.addEventListener("click", () => {
  applyLanguage(state.lang === "ar" ? "en" : "ar");
});

els.themeToggle.addEventListener("click", () => {
  applyTheme(state.theme === "dark" ? "light" : "dark");
});

els.menuToggle.addEventListener("click", () => {
  const isOpen = !els.mobileMenu.hidden;
  els.mobileMenu.hidden = isOpen;
  els.menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

els.mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    els.mobileMenu.hidden = true;
    els.menuToggle.setAttribute("aria-expanded", "false");
  });
});

els.filterBar.addEventListener("click", (event) => {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;
  const filter = btn.getAttribute("data-filter");
  state.filter = filter;

  els.filterBar.querySelectorAll(".filter-btn").forEach((b) => {
    const active = b === btn;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });

  renderProjects();
});

els.copyCodeBtn.addEventListener("click", async () => {
  const text = els.heroCodeContent.innerText;
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("toast.codeCopied"));
  } catch {
    showToast(t("toast.codeCopied"));
  }
});

els.modalClose.addEventListener("click", closeProjectModal);
els.modal.addEventListener("click", (event) => {
  if (event.target === els.modal) closeProjectModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !els.modal.hidden) {
    closeProjectModal();
  }
});

/* Boot */
applyTheme(state.theme);
applyLanguage(state.lang);
