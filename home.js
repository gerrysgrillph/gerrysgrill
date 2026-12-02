const menu = document.getElementById('menu-toggle');
const header = document.getElementById('site-header');
function setMenu(open) {
  header.dataset.menuOpen = String(open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
setMenu(false);
menu.addEventListener('click', () => setMenu(header.dataset.menuOpen !== 'true'));
for (const link of document.querySelectorAll('.site-nav a')) link.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.dataset.menuOpen === 'true') {
    setMenu(false);
    menu.focus();
  }
});
// Content remains visible without JavaScript, IntersectionObserver, or motion support.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.remove('reveal-pending');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  for (const section of document.querySelectorAll('[data-reveal]')) {
    section.classList.add('reveal-pending');
    observer.observe(section);
  }
}
