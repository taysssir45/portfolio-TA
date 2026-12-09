const header = document.querySelector('[data-header]');
const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const menuLabel = document.querySelector('.menu-label');
const printButton = document.querySelector('#print-cv');

const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 16);
};

const setMenu = (open) => {
  if (!menuButton || !mobileMenu) return;
  menuButton.setAttribute('aria-expanded', String(open));
  mobileMenu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
  header?.classList.toggle('is-menu-open', open);
  if (menuLabel) menuLabel.textContent = open ? 'Fermer' : 'Menu';
};

menuButton?.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) setMenu(false);
});

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

printButton?.addEventListener('click', () => window.print());

const observedSections = [...document.querySelectorAll('#profil, #passions, #projet, #parcours, #idees')];
const desktopLinks = [...document.querySelectorAll('.desktop-nav a')];

const updateActiveNavigation = () => {
  const readingLine = window.innerHeight * 0.35;
  let currentSection = null;

  observedSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= readingLine) currentSection = section;
  });

  desktopLinks.forEach((link) => {
    const isCurrent = currentSection && link.getAttribute('href') === `#${currentSection.id}`;
    if (isCurrent) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
};

let navigationTicking = false;
const requestNavigationUpdate = () => {
  if (navigationTicking) return;
  navigationTicking = true;
  window.requestAnimationFrame(() => {
    updateActiveNavigation();
    navigationTicking = false;
  });
};

window.addEventListener('scroll', requestNavigationUpdate, { passive: true });
window.addEventListener('resize', requestNavigationUpdate);
updateActiveNavigation();

document.documentElement.classList.add('js');
requestAnimationFrame(() => document.body.classList.add('is-loaded'));

const revealTargets = [
  ...document.querySelectorAll(`
    .section-label,
    .profile-grid > *,
    .passions-grid > *,
    .project-heading,
    .project-visual,
    .project-gallery,
    .project-details > *,
    .cv-heading,
    .cv-grid > *,
    .certifications > *,
    .certifications li > *,
    .additional-experience > *,
    .languages,
    .ideas-heading,
    .idea,
    .contact-section h2,
    .email-link,
    .social-links
  `)
];

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

  revealTargets.forEach((target, index) => {
    target.classList.add('reveal');
    target.style.setProperty('--reveal-order', String(index % 5));
    revealObserver.observe(target);
  });
} else {
  revealTargets.forEach((target) => target.classList.add('is-visible'));
}
