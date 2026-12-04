(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- starry sky ---------- */
  const sky = document.querySelector(".hero__sky");
  if (sky) {
    const count = window.innerWidth < 700 ? 70 : 140;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      const size = Math.random() < 0.85 ? 1 + Math.random() * 1.4 : 2.4 + Math.random() * 1.2;
      s.className = "star";
      s.style.cssText =
        `left:${Math.random() * 100}%;top:${Math.random() * 100}%;` +
        `width:${size}px;height:${size}px;` +
        `--o:${(0.25 + Math.random() * 0.6).toFixed(2)};` +
        `--t:${(2.5 + Math.random() * 4).toFixed(1)}s;--d:${(Math.random() * 4).toFixed(1)}s`;
      frag.appendChild(s);
    }
    sky.appendChild(frag);
  }

  /* ---------- nav ---------- */
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  /* ---------- the ram snores when clicked ---------- */
  const ram = document.getElementById("ram");
  if (ram) {
    ram.addEventListener("click", () => {
      ram.classList.remove("is-snoring");
      void ram.offsetWidth; // restart the animation
      ram.classList.add("is-snoring");
      if (reduceMotion) return;
      const z = document.createElement("span");
      z.className = "ram__z ram__z--puff";
      z.setAttribute("aria-hidden", "true");
      z.textContent = "Z";
      ram.appendChild(z);
      z.addEventListener("animationend", () => z.remove());
    });
  }

  /* ---------- contact form: opens the visitor's email app ---------- */
  const form = document.getElementById("contactForm");
  if (form) {
    const fields = [
      { el: form.elements.name, err: document.getElementById("f-name-error"), ok: (v) => v.trim().length > 0 },
      { el: form.elements.email, err: document.getElementById("f-email-error"), ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
      { el: form.elements.message, err: document.getElementById("f-dream-error"), ok: (v) => v.trim().length > 0 },
    ];
    const check = (f) => {
      const valid = f.ok(f.el.value);
      f.err.hidden = valid;
      if (valid) { f.el.removeAttribute("aria-invalid"); f.el.removeAttribute("aria-describedby"); }
      else { f.el.setAttribute("aria-invalid", "true"); f.el.setAttribute("aria-describedby", f.err.id); }
      return valid;
    };
    fields.forEach((f) => f.el.addEventListener("blur", () => { if (f.el.value) check(f); }));
    fields.forEach((f) => f.el.addEventListener("input", () => { if (f.el.getAttribute("aria-invalid")) check(f); }));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const results = fields.map(check);
      const firstBad = fields[results.indexOf(false)];
      if (firstBad) { firstBad.el.focus(); return; }

      const type = form.elements.type.value;
      const name = form.elements.name.value.trim();
      const subject = `New project: ${type} (from ${name})`;
      const body =
        `Hi Dreamlike,\n\n${form.elements.message.value.trim()}\n\n` +
        `What I need: ${type}\nName: ${name}\nEmail: ${form.elements.email.value.trim()}\n`;
      window.location.href =
        `mailto:contato@studiodreamlike.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
