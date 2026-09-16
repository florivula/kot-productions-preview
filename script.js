const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

function setMenu(open, restoreFocus = true) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.classList.toggle('is-open', open);
  mobileMenu.inert = !open;
  document.body.classList.toggle('menu-open', open);
  if (open) mobileMenu.querySelector('a').focus();
  else if (restoreFocus) menuButton.focus();
}

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false, false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false);
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 760 && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false);
});

const revealItems = document.querySelectorAll('[data-reveal]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px 40px 0px' });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Let the still move by less than a frame's edge as the about section passes by.
const still = document.querySelector('.manifesto-image');
const stillSection = document.querySelector('.manifesto');
if (still && stillSection && !reducedMotion.matches) {
  let scheduled = false;
  const updateStill = () => {
    const bounds = stillSection.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)));
    still.style.setProperty('--still-shift', `${Math.round((progress - 0.5) * 32)}px`);
    scheduled = false;
  };
  const scheduleStill = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateStill);
  };
  addEventListener('scroll', scheduleStill, { passive: true });
  addEventListener('resize', scheduleStill);
  scheduleStill();
}

document.querySelector('#year').textContent = new Date().getFullYear();
