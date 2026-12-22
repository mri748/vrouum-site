// Vrouum, site vitrine : quelques touches de mouvement, rien de lourd.

// Seul endroit à modifier pour l'adresse de contact (laisser vide tant qu'elle n'existe pas).
const CONTACT = "unetdev748@gmail.com";

document.querySelectorAll("[data-contact]").forEach((el) => {
  if (CONTACT) {
    if (el.tagName === "A") el.href = "mailto:" + CONTACT;
    if (el.hasAttribute("data-contact-text")) el.textContent = CONTACT;
  } else if (el.hasAttribute("data-contact-text")) {
    el.textContent = "adresse de contact à venir";
  }
});

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Barre de navigation et barre de progression
// Le manifeste est découpé en mots ; les mots en <em> s'allument en cyan
document.querySelectorAll("[data-split]").forEach((p) => {
  const out = [];
  p.childNodes.forEach((n) => {
    const hl = n.nodeType === 1;
    n.textContent.split(/(\s+)/).forEach((t) => {
      if (!t) return;
      if (/^\s+$/.test(t)) out.push(t);
      else out.push(`<span class="w${hl ? " hl" : ""}">${t}</span>`);
    });
  });
  p.innerHTML = out.join("");
});

const nav = document.querySelector(".nav");
const bar = document.querySelector(".progress span");
const manifesto = document.querySelector(".manifesto p");
const words = manifesto ? [...manifesto.querySelectorAll(".w")] : [];

function onScroll() {
  const y = scrollY;
  nav && nav.classList.toggle("scrolled", y > 20);
  if (bar) {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  }
  // Le manifeste s'allume mot après mot, au rythme du défilement
  if (words.length && !calm) {
    const r = manifesto.getBoundingClientRect();
    const start = innerHeight * 0.85, end = innerHeight * 0.3;
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  }
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Apparitions : une fois visibles, les éléments restent en place
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      if (!e.target.hasAttribute("data-loop")) io.unobserve(e.target);
    } else if (e.target.hasAttribute("data-loop")) {
      e.target.classList.remove("in");
    }
  });
}, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".reveal, .bump, .arcade, .phone.tall").forEach((el) => io.observe(el));

// Captures longues : le défilement interne s'arrête pile en bas de l'image
document.querySelectorAll(".phone.tall .screen").forEach((s) => {
  const set = () => s.querySelector("img").style.setProperty("--h", s.clientHeight + "px");
  s.querySelector("img").complete ? set() : s.querySelector("img").addEventListener("load", set);
  addEventListener("resize", set);
});

// Accroche : le tracé néon se dessine doucement
const trail = document.querySelector(".road .trail");
const glow = document.querySelector(".road .glow");
if (trail && !calm) {
  const len = trail.getTotalLength();
  [trail, glow].forEach((p) => {
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = len;
    p.getBoundingClientRect();
    p.style.transition = "stroke-dashoffset 3.6s cubic-bezier(.65,0,.35,1) .3s";
    p.style.strokeDashoffset = 0;
  });
}

// Accroche : les téléphones suivent légèrement la souris (ordinateur seulement)
const hero = document.querySelector(".hero-phones");
if (hero && !calm && matchMedia("(pointer: fine)").matches) {
  const p1 = hero.querySelector(".p1"), p2 = hero.querySelector(".p2");
  let raf = 0;
  addEventListener("mousemove", (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      p1.style.transform = `rotateY(${x * -10}deg) rotateX(${y * 8}deg) translate3d(${x * 14}px,${y * 10}px,0)`;
      p2.style.transform = `rotate(-7deg) scale(.86) translate3d(${x * -22}px,${y * -14}px,0)`;
    });
  });
}

// Arcade : quelques traits de vitesse
const lines = document.querySelector(".arcade .speedlines");
if (lines && !calm) {
  for (let i = 0; i < 14; i++) {
    const l = document.createElement("i");
    l.style.top = (48 + Math.random() * 48) + "%";
    l.style.animationDuration = (0.9 + Math.random() * 1.6) + "s";
    l.style.animationDelay = (Math.random() * 2) + "s";
    l.style.width = (12 + Math.random() * 26) + "vw";
    lines.appendChild(l);
  }
}
