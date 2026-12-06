// ---------- Mobile menu ----------
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

// Close the menu after choosing a link
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Close the menu with the Escape key
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

// ---------- Highlight the menu link of the section being viewed ----------
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.removeAttribute('aria-current'));
    const active = document.querySelector(`.nav a[href="#${entry.target.id}"]`);
    if (active) active.setAttribute('aria-current', 'true');
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((section) => observer.observe(section));

// ---------- Copy email to the clipboard ----------
const copyBtn = document.getElementById('copyEmail');
const copyMsg = document.getElementById('copyMsg');

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('nicolejohnmorales10@gmail.com');
    copyMsg.textContent = 'Email copied.';
  } catch {
    copyMsg.textContent = 'Could not copy. Please copy it manually.';
  }
  setTimeout(() => { copyMsg.textContent = ''; }, 3000);
});