/* ============================================================
   Mohamed Aflan - Portfolio Scripts
   ============================================================ */
"use strict";

/* ---------- Data ---------- */
const PROJECTS = [
  {
    id: 1,
    name: "E-Mail Address Generator",
    category: "Frontend",
    image: "E-mail.png",
    alt: "Screenshot of the e-mail address generator web app",
    tech: ["HTML", "CSS", "JavaScript", "React"],
    demo: "https://genmail-address.netlify.app/",
    github: null,
    short: "Generate temporary e-mail addresses in seconds - originally HTML/CSS/JS, rebuilt as a React web app.",
    overview: "A quick tool for generating temporary e-mail addresses, converted into a React web app.",
    problem: "Handling disposable and temporary e-mail addresses across sign-ups and trials was slow and repetitive.",
    solution: "Built a lightweight generator with a clean, responsive interface that produces a new address instantly, then rebuilt it with React for better structure and maintainability.",
    features: [
      "One-click temporary address generation",
      "Clean, responsive user interface",
      "Rebuilt as a React web application"
    ]
  },
  {
    id: 2,
    name: "Social Media Content Maker",
    category: "Frontend",
    image: "react1.png",
    alt: "Screenshot of the social media content maker canvas app",
    tech: ["React", "Fabric.js", "Tailwind CSS"],
    demo: null,
    github: null,
    short: "Browser-based canvas for designing social media posts, built with React, Fabric.js and Tailwind CSS.",
    overview: "A content creation canvas for making and exporting social media posts.",
    problem: "Designing social media content usually required switching between multiple separate tools.",
    solution: "Created a single in-browser canvas app with Fabric.js where users can compose, arrange and export posts directly.",
    features: [
      "Interactive drag-and-drop canvas",
      "Layer and editing tools",
      "Built with React and Tailwind CSS"
    ]
  },
  {
    id: 3,
    name: "E-Commerce Website",
    category: "Full Stack",
    image: "AhamedStore.png",
    alt: "Screenshot of the e-commerce website product page",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    demo: "http://ahamedstorestr.onlinewebshop.net/",
    github: null,
    short: "Full e-commerce website with an HTML/CSS/JS frontend and a PHP + MySQL backend.",
    overview: "A complete online store with product browsing and a PHP/MySQL powered backend.",
    problem: "Small businesses need an online store but often lack a way to manage products and orders simply.",
    solution: "Built a shop frontend with a PHP + MySQL backend for managing products, keeping the admin flow straightforward.",
    features: [
      "Product catalog and details",
      "Cart and checkout flow",
      "Product management backend"
    ]
  },
  {
    id: 4,
    name: "App UI/UX Design",
    category: "UI/UX",
    image: "uiux.png",
    alt: "Mobile app UI/UX design screens",
    tech: ["Figma", "Photoshop"],
    demo: null,
    github: null,
    short: "Mobile app UI/UX design crafted with Figma and Photoshop.",
    overview: "Screens and flows for a mobile application, designed in Figma and refined in Photoshop.",
    problem: "The app concept needed a consistent, modern look that users would find intuitive.",
    solution: "Designed the complete interface - layout, colors, typography and flow - in Figma and polished the assets in Photoshop.",
    features: [
      "Complete screen designs",
      "User flows and states",
      "Design produced in Figma + Photoshop"
    ]
  },
  {
    id: 5,
    name: "Curtains Shop Website",
    category: "Frontend",
    image: "afala.png",
    alt: "Screenshot of the curtains shop website",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://aflalcurtainlk.netlify.app/",
    github: null,
    short: "Responsive curtains shop website built with HTML, CSS and JavaScript.",
    overview: "A responsive showcase website for a curtains shop.",
    problem: "The shop needed an online presence to present products attractively to local customers.",
    solution: "Built a clean, responsive site with a product showcase and smooth interactions using HTML, CSS and JavaScript.",
    features: [
      "Product showcase gallery",
      "Fully responsive layout",
      "Lightweight, fast-loading"
    ]
  },
  {
    id: 6,
    name: "Tech-Company Website",
    category: "Frontend",
    image: "alma.png",
    alt: "Screenshot of the tech-company website",
    tech: ["HTML", "CSS", "JavaScript", "WhatsApp API"],
    demo: "https://almaspark.netlify.app/",
    github: null,
    short: "Tech-company website with WhatsApp API integration for direct customer contact.",
    overview: "A company website for a tech brand, integrated with the WhatsApp API for instant client contact.",
    problem: "Visitors wanted to reach the company quickly without filling long forms.",
    solution: "Integrated the WhatsApp API so users can start a chat directly from the site, alongside a clean marketing layout.",
    features: [
      "WhatsApp API chat integration",
      "Service and company pages",
      "Responsive modern design"
    ]
  },
  {
    id: 7,
    name: "Blood Bank Management System",
    category: "Other",
    image: "python.png",
    alt: "Screenshot of the blood bank management desktop application",
    tech: ["Python", "Tkinter", "PyQt", "MySQL"],
    demo: null,
    github: null,
    short: "Desktop blood bank management system built with Python (Tkinter/PyQt) and MySQL.",
    overview: "A desktop application for managing blood bank donors and stock.",
    problem: "Blood banks needed a simple way to track donors and blood stock without paper records.",
    solution: "Developed a Python desktop app with a GUI, backed by a MySQL database for donor and stock records.",
    features: [
      "Donor record management",
      "Blood stock tracking",
      "Desktop GUI built with Tkinter / PyQt"
    ]
  },
  {
    id: 8,
    name: "Saloon Fullstack Website",
    category: "Full Stack",
    image: "saloon.png",
    alt: "Screenshot of the salon booking website",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    demo: "http://coiffeurbeautyseloo.onlinewebshop.net/",
    github: null,
    short: "Full salon website: Bootstrap + JS frontend with a PHP + MySQL backend.",
    overview: "A complete website for a salon and beauty business with a booking-friendly structure.",
    problem: "The salon needed a professional site that could present services and manage content easily.",
    solution: "Built a Bootstrap-based responsive frontend with a PHP + MySQL backend for content and management.",
    features: [
      "Responsive Bootstrap UI",
      "Service presentation pages",
      "PHP + MySQL backend"
    ]
  },
  {
    id: 9,
    name: "E-Complaint Portal for Students",
    category: "Full Stack",
    image: "complaint.png",
    alt: "Screenshot of the student e-complaint portal",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    demo: null,
    github: null,
    short: "Portal where students can submit and track complaints, with a PHP + MySQL backend.",
    overview: "A digital portal for students to submit, track and manage complaints.",
    problem: "Handling student complaints on paper was slow and hard to follow up on.",
    solution: "Built a web portal where students submit complaints and admins review them, powered by PHP and MySQL.",
    features: [
      "Online complaint submission",
      "Status tracking",
      "Admin review panel"
    ]
  }
];

/* ---------- Helpers ---------- */
const $ = (sel, ctx) => (ctx || document).querySelector(sel);
const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

function showToast(message, type) {
  const region = $("#toastRegion");
  if (!region) return;
  const el = document.createElement("div");
  el.className = "toast toast--" + (type || "info");
  const icon = type === "success" ? "fa-circle-check"
    : type === "error" ? "fa-circle-exclamation"
    : "fa-circle-info";
  el.innerHTML = '<i class="fa-solid ' + icon + '" aria-hidden="true"></i><span></span>';
  el.querySelector("span").textContent = message;
  region.appendChild(el);
  setTimeout(() => {
    el.classList.add("toast--out");
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }, 3200);
}
/* ---------- Theme ---------- */
const themeToggle = $("#themeToggle");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
    showToast(current === "dark" ? "Light mode enabled" : "Dark mode enabled");
  });
}

/* ---------- Sticky header + progress + back to top ---------- */
const header = $("#siteHeader");
const progressBar = $("#progressBar");
const backToTop = $("#backToTop");

function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle("is-scrolled", y > 12);
  if (backToTop) backToTop.classList.toggle("is-visible", y > 420);

  if (progressBar) {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (total > 0 ? (y / total) * 100 : 0) + "%";
  }

  updateActiveLink();
}

window.addEventListener("scroll", onScroll, { passive: true });

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Mobile nav ---------- */
const navToggle = $("#navToggle");
const navList = $("#navList");

function closeMenu() {
  if (!navList) return;
  navList.classList.remove("is-open");
  if (navToggle) {
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }
  document.body.classList.remove("no-scroll");
}

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const open = navList.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("no-scroll", open);
  });

  $$(".nav__link", navList).forEach((link) => link.addEventListener("click", closeMenu));
}

/* ---------- Skill bar levels ---------- */
$$("[data-level]").forEach((fill) => {
  fill.style.setProperty("--w", fill.dataset.level + "%");
});

/* ---------- Active nav link + sliding indicator ---------- */
const navLinks = $$(".nav__link");
const sections = $$("section[id]");
const navWrap = $("#navListWrap");
const navIndicator = $(".nav__indicator", navWrap || document);

function updateNavIndicator() {
  if (!navWrap || !navIndicator) return;
  const active = $(".nav__link.is-active", navWrap);
  if (!active) return;

  const wrapRect = navWrap.getBoundingClientRect();
  const linkRect = active.getBoundingClientRect();
  navWrap.style.setProperty("--nav-x", Math.round(linkRect.left - wrapRect.left) + "px");
  navWrap.style.setProperty("--nav-y", Math.round(linkRect.top - wrapRect.top) + "px");
  navWrap.style.setProperty("--nav-w", Math.round(linkRect.width) + "px");
  navWrap.style.setProperty("--nav-h", Math.round(linkRect.height) + "px");
  navIndicator.classList.add("is-ready");
}

function updateActiveLink() {
  const pos = window.scrollY + 110;
  let currentId = sections[0] ? sections[0].id : "";
  sections.forEach((sec) => {
    if (pos >= sec.offsetTop) currentId = sec.id;
  });
  navLinks.forEach((link) => {
    const match = link.getAttribute("href") === "#" + currentId;
    link.classList.toggle("is-active", match);
  });
  updateNavIndicator();
}

window.addEventListener("resize", updateNavIndicator, { passive: true });
window.addEventListener("load", updateNavIndicator);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(updateNavIndicator).catch(() => {});
}

/* ---------- Typing animation ---------- */
const typedEl = $("#typedText");
if (typedEl) {
  const roles = ["Frontend Developer", "Web Developer", "UI/UX Designer", "IT Support"];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const word = roles[roleIndex];
    if (!deleting) {
      typedEl.textContent = word.slice(0, ++charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
      setTimeout(typeLoop, 70);
    } else {
      typedEl.textContent = word.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeLoop, 350);
        return;
      }
      setTimeout(typeLoop, 35);
    }
  }
  setTimeout(typeLoop, 400);
}

/* ---------- Scroll reveal + counters ---------- */
function initRevealAnimation() {
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          $$("[data-counter]", entry.target).forEach(animateCounter);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    $$("[data-reveal]").forEach((el) => revealObserver.observe(el));
  } else {
    // No IntersectionObserver support - reveal everything so content
    // is never left invisible on older mobile browsers.
    $$("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
    $$("[data-counter]").forEach(animateCounter);
  }
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute("data-counter"), 10) || 0;
  if (el.dataset.done) return;
  el.dataset.done = "1";
  const duration = 1200;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------- Render projects ---------- */
const projectsGrid = $("#projectsGrid");

function projectCard(p) {
  const techChips = p.tech.map((t) => '<span class="chip">' + t + "</span>").join("");
  const actions = [];
  actions.push('<button type="button" class="btn btn--ghost btn--sm" data-details="' + p.id + '">View Details <i class="fa-solid fa-eye" aria-hidden="true"></i></button>');
  if (p.demo) actions.push('<a class="btn btn--outline btn--sm" href="' + p.demo + '" target="_blank" rel="noopener noreferrer">Live Demo <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>');
  if (p.github) actions.push('<a class="btn btn--outline btn--sm" href="' + p.github + '" target="_blank" rel="noopener noreferrer">GitHub <i class="fa-brands fa-github" aria-hidden="true"></i></a>');

  return (
    '<article class="card project-card" data-category="' + p.category + '" data-search="' + (p.name + " " + p.tech.join(" ") + " " + p.category).toLowerCase() + '">' +
      '<div class="project-card__media">' +
        '<img src="' + p.image + '" alt="' + p.alt + '" loading="lazy" width="1200" height="630">' +
        '<span class="badge">' + p.category + "</span>" +
      "</div>" +
      '<div class="project-card__body">' +
        "<h3>" + p.name + "</h3>" +
        "<p>" + p.short + "</p>" +
        '<div class="chips">' + techChips + "</div>" +
        '<div class="project-card__actions">' + actions.join("") + "</div>" +
      "</div>" +
    "</article>"
  );
}

if (projectsGrid) {
  projectsGrid.innerHTML = PROJECTS.map(projectCard).join("");

  /* ---------- Filter + search ---------- */
  const filterTabs = $$(".filter-tab");
  const searchInput = $("#projectSearch");
  let activeFilter = "all";
  const timers = {};

  function applyFilter() {
    const q = (searchInput ? searchInput.value.trim() : "").toLowerCase();
    let visible = 0;
    $$(".project-card", projectsGrid).forEach((card) => {
      const matchCat = activeFilter === "all" || card.dataset.category === activeFilter;
      const matchQ = !q || card.dataset.search.includes(q);
      const show = matchCat && matchQ;
      clearTimeout(timers[card.dataset.id]);
      if (show) {
        card.hidden = false;
        card.classList.remove("is-out");
        visible++;
      } else {
        card.classList.add("is-out");
        timers[card.dataset.id] = setTimeout(() => { card.hidden = true; }, 260);
      }
    });

    let empty = $(".projects__empty", projectsGrid);
    if (visible === 0 && !empty) {
      empty = document.createElement("div");
      empty.className = "projects__empty";
      empty.textContent = "No projects match your search.";
      projectsGrid.appendChild(empty);
    } else if (visible > 0 && empty) {
      empty.remove();
    }
  }

  // give each card an id for timers
  $$(".project-card", projectsGrid).forEach((card, i) => { card.dataset.id = i; });

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      activeFilter = tab.dataset.filter;
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }
}

/* ---------- Project modal ---------- */
const modal = $("#projectModal");
let lastFocused = null;

function fillModal(p) {
  $("#modalImage").src = p.image;
  $("#modalImage").alt = p.alt;
  $("#modalBadge").textContent = p.category;
  $("#modalTitle").textContent = p.name;
  $("#modalOverview").textContent = p.overview;
  $("#modalProblem").textContent = p.problem;
  $("#modalSolution").textContent = p.solution;

  const feats = $("#modalFeatures");
  feats.innerHTML = "";
  p.features.forEach((f) => {
    const li = document.createElement("li");
    li.textContent = f;
    feats.appendChild(li);
  });

  $("#modalTech").innerHTML = p.tech.map((t) => '<span class="chip">' + t + "</span>").join("");

  const demo = $("#modalDemo");
  const gh = $("#modalGithub");
  if (p.demo) { demo.href = p.demo; demo.hidden = false; } else { demo.hidden = true; }
  if (p.github) { gh.href = p.github; gh.hidden = false; } else { gh.hidden = true; }
}

function openModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p || !modal) return;
  lastFocused = document.activeElement;
  fillModal(p);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  modal.removeAttribute("inert");
  modal.inert = false;
  document.body.classList.add("no-scroll");
  const closeBtn = $(".modal__close", modal);
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modal.setAttribute("inert", "");
  modal.inert = true;
  document.body.classList.remove("no-scroll");
  if (lastFocused) lastFocused.focus();
}

if (modal) {
  $$("[data-modal-close]", modal).forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    if (e.key === "Escape" && navList && navList.classList.contains("is-open")) closeMenu();
  });
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-details]");
  if (btn) openModal(parseInt(btn.dataset.details, 10));
});

/* ---------- Contact form ---------- */
const contactForm = $("#contactForm");

function validateEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function markInvalid(input, bad) {
  input.classList.toggle("is-invalid", bad);
  if (bad) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

if (contactForm) {
  const errorEl = $("#formError");
  const submitBtn = $("#formSubmit");
  const label = $(".form-submit-label", submitBtn);
  const loading = $(".form-submit-loading", submitBtn);

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cf-name");
    const email = $("#cf-email");
    const subject = $("#cf-subject");
    const message = $("#cf-message");
    let valid = true;
    let firstBad = null;

    errorEl.textContent = "";

    [name, email, subject, message].forEach((f) => {
      f.classList.remove("is-invalid");
      f.removeAttribute("aria-invalid");
    });

    const bad = (field, msg) => {
      markInvalid(field, true);
      if (!errorEl.textContent) errorEl.textContent = msg;
      if (!firstBad) firstBad = field;
      valid = false;
    };

    if (!name.value.trim()) bad(name, "Please enter your name.");
    if (!validateEmail(email.value.trim())) bad(email, "Please enter a valid email address.");
    if (!subject.value.trim()) bad(subject, "Please enter a subject.");
    if (message.value.trim().length < 10) bad(message, "Your message should be at least 10 characters.");

    if (!valid) {
      if (firstBad) firstBad.focus();
      return;
    }

    submitBtn.disabled = true;
    label.hidden = true;
    loading.hidden = false;

    const mailto =
      "mailto:mohamedaflan968@gmail.com" +
      "?subject=" + encodeURIComponent(subject.value.trim()) +
      "&body=" + encodeURIComponent(
        "Hi Aflan,\n\n" + message.value.trim() + "\n\nName: " + name.value.trim() +
        "\nEmail: " + email.value.trim()
      );

    setTimeout(() => {
      window.location.href = mailto;
      submitBtn.disabled = false;
      label.hidden = false;
      loading.hidden = true;
      contactForm.reset();
      showToast("Thanks! Your message is ready in your email app.", "success");
    }, 800);
  });
}

/* ---------- Copy email ---------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  const value = btn.getAttribute("data-copy");
  const done = () => {
    const old = btn.innerHTML;
    btn.innerHTML = "Copied <i class='fa-solid fa-check' aria-hidden='true'></i>";
    setTimeout(() => { btn.innerHTML = old; }, 2000);
    showToast("Email copied to clipboard", "success");
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(done, () => fallbackCopy(value, done));
  } else {
    fallbackCopy(value, done);
  }
});

function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); done(); } catch (e) {}
  ta.remove();
}

/* ---------- Footer year ---------- */
const yearEl = $("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------- Seamless marquee ---------- */
const marqueeTrack = $("#techMarquee");
if (marqueeTrack && !marqueeTrack.dataset.duplicated) {
  marqueeTrack.dataset.duplicated = "1";
  marqueeTrack.innerHTML += marqueeTrack.innerHTML;
}

/* ---------- Intro / boot animation ---------- */
const intro = $("#intro");

function finishIntro() {
  if (!intro) return;
  intro.classList.add("is-done");
  intro.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  initRevealAnimation();
  setTimeout(() => intro.remove(), 750);
}

function runIntro() {
  const typeEl = $("#introType");
  const bar = $("#introProgressBar");
  const status = $("#introStatus");
  if (!typeEl || !bar) { finishIntro(); return; }

  document.body.classList.add("no-scroll");

  const lines = [
    "> System boot ............. OK",
    "> Diagnosing hardware ..... OK",
    "> Repairing drivers ....... DONE",
    "> Hardwiring the portfolio ..",
    "> Ready - welcome to my world!"
  ];

  let li = 0;
  let ci = 0;
  let done = false;
  let reduced = false;
  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  function complete() {
    if (done) return;
    done = true;
    if (status) status.textContent = "Ready - welcome";
    bar.style.width = "100%";
    setTimeout(finishIntro, 500);
  }

  function skip() {
    finishIntro();
  }

  function type() {
    if (done) return;
    const line = lines[li];
    if (ci <= line.length) {
      typeEl.textContent = line.slice(0, ci);
      bar.style.width = Math.round(((li + ci / line.length) / lines.length) * 100) + "%";
      ci += 1;
      setTimeout(type, 22);
    } else {
      ci = 0;
      li += 1;
      if (li >= lines.length) { complete(); return; }
      typeEl.textContent = "";
      setTimeout(type, 260);
    }
  }

  if (intro) {
    intro.addEventListener("click", skip);
    const skipBtn = $("#introSkip");
    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => { e.stopPropagation(); skip(); });
    }
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") skip(); });
  }

  if (reduced) {
    typeEl.textContent = lines.join("\n");
    setTimeout(finishIntro, 900);
  } else {
    setTimeout(type, 350);
  }

  // Safety net: never trap the user on the intro screen.
  setTimeout(() => { if (!done) complete(); }, 9000);
}

/* ---------- Init ---------- */
onScroll();

if (intro && $("#introType")) {
  runIntro();
} else {
  initRevealAnimation();
}

