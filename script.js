// ---------- Helpers ----------
const qs = (s, el = document) => el.querySelector(s);
const qsa = (s, el = document) => [...el.querySelectorAll(s)];

// ---------- Year ----------
const yearEl = qs("#year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// ---------- Smooth scroll (native) ----------
document.documentElement.style.scrollBehavior = "smooth";

// ---------- Navbar solid on scroll ----------
const nav = qs(".nav");
const setNavState = () => {
  const solid = window.scrollY > 12;
  nav?.classList.toggle("is-solid", solid);
};
setNavState();
window.addEventListener("scroll", setNavState, { passive: true });

// ---------- Mobile menu ----------
const burger = qs("#burger");
const mobile = qs("#mobile");

function closeMobile() {
  if (!burger || !mobile) return;
  burger.setAttribute("aria-expanded", "false");
  mobile.setAttribute("aria-hidden", "true");
}
function openMobile() {
  if (!burger || !mobile) return;
  burger.setAttribute("aria-expanded", "true");
  mobile.setAttribute("aria-hidden", "false");
}
burger?.addEventListener("click", () => {
  const expanded = burger.getAttribute("aria-expanded") === "true";
  expanded ? closeMobile() : openMobile();
});
qsa(".mobile__link, .mobile__cta a").forEach((a) => {
  a.addEventListener("click", closeMobile);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMobile();
});

// ---------- Hero stagger (business-critical "premium" feel) ----------
function heroStagger() {
  const items = qsa(".stagger");
  items.forEach((el, i) => {
    const delay = 120 * i; // 0,120,240...
    el.animate(
      [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ],
      {
        duration: 560,
        easing: "cubic-bezier(.2,.8,.2,1)",
        delay,
        fill: "forwards",
      }
    );
  });
}
heroStagger();

// ---------- Scroll reveal (engagement / dwell time) ----------
const revealEls = qsa(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target); // one-time for performance
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

// ---------- Subtle parallax on hero media (premium depth) ----------
const parallaxEl = qs("[data-parallax]");
let raf = null;

function onScrollParallax() {
  if (!parallaxEl) return;
  if (raf) cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    // Limit movement: 5–15px
    const max = 14;
    const y = Math.min(max, window.scrollY * 0.06);
    parallaxEl.style.transform = `translate3d(0, ${y}px, 0)`;
  });
}
window.addEventListener("scroll", onScrollParallax, { passive: true });
onScrollParallax();