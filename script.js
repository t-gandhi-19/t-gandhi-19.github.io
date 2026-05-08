(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Typewriter ----------
  const phrases = [
    "AI Engineer",
    "MS @ Boston University",
    "ex-NatWest · ex-IIITD Research",
    "building at the edge of LLMs and systems",
  ];

  const target = document.getElementById("typewriter");
  if (target) {
    if (reduceMotion) {
      target.textContent = phrases[0];
    } else {
      let pi = 0;
      let ci = 0;
      let deleting = false;
      const typeDelay = 55;
      const eraseDelay = 28;
      const holdDelay = 1500;
      const betweenDelay = 380;

      const tick = () => {
        const phrase = phrases[pi];
        if (!deleting) {
          ci++;
          target.textContent = phrase.slice(0, ci);
          if (ci === phrase.length) {
            deleting = true;
            return setTimeout(tick, holdDelay);
          }
          return setTimeout(tick, typeDelay);
        } else {
          ci--;
          target.textContent = phrase.slice(0, ci);
          if (ci === 0) {
            deleting = false;
            pi = (pi + 1) % phrases.length;
            return setTimeout(tick, betweenDelay);
          }
          return setTimeout(tick, eraseDelay);
        }
      };
      setTimeout(tick, 600);
    }
  }

  // ---------- Reveal on scroll ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // ---------- Active nav link ----------
  const navLinks = document.querySelectorAll(".topnav nav a");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach((a) => {
        const match = a.getAttribute("href") === `#${id}`;
        a.style.color = match ? "var(--gold-bright)" : "";
      });
    };
    const navIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => navIO.observe(s));
  }
})();
