(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Reveal on scroll for a "nice scrolling animation" feel.
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        }
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav highlighting based on the section closest to top.
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function setActive() {
    const y = window.scrollY + 130; // header offset
    let activeId = null;
    for (const sec of sections) {
      if (sec.offsetTop <= y) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      const href = a.getAttribute('href');
      a.classList.toggle('is-active', href === `#${activeId}`);
    });
  }
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  // FAQ accordion
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  for (const item of faqItems) {
    const q = item.querySelector('.faq-q');
    if (!q) continue;
    q.addEventListener('click', () => {
      const open = item.getAttribute('data-open') === 'true';
      item.setAttribute('data-open', open ? 'false' : 'true');
    });
  }
})();

