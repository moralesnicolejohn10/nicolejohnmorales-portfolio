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

// ---------- Certificate modal ----------
const certModal = document.getElementById('certModal');
const certBackdrop = document.getElementById('certBackdrop');
const certCloseBtn = document.getElementById('certCloseBtn');
const certModalTitle = document.getElementById('certModalTitle');
const certModalBody = document.getElementById('certModalBody');
const certTriggers = document.querySelectorAll('.cert-trigger');

let lastCertTrigger = null;

function openCertModal(fileUrl, title, triggerEl) {
  if (!certModal || !certModalBody || !certModalTitle) return;
  lastCertTrigger = triggerEl || null;
  certModalTitle.textContent = title || 'Certificate Preview';

  const isImage = /\.(png|jpe?g|webp|gif)$/i.test(fileUrl);
  certModalBody.innerHTML = '';

  if (isImage) {
    const img = document.createElement('img');
    img.src = fileUrl;
    img.alt = `${title || 'Certificate'} preview`;
    img.className = 'cert-preview-img';
    certModalBody.appendChild(img);
  } else {
    const frame = document.createElement('iframe');
    frame.src = fileUrl;
    frame.title = `${title || 'Certificate'} PDF preview`;
    frame.className = 'cert-preview-frame';
    certModalBody.appendChild(frame);
  }

  certModal.hidden = false;
  certModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (certCloseBtn) certCloseBtn.focus();
}

function closeCertModal() {
  if (!certModal || certModal.hidden) return;
  certModal.hidden = true;
  certModal.setAttribute('aria-hidden', 'true');
  if (certModalBody) certModalBody.innerHTML = '';
  document.body.style.overflow = '';
  if (lastCertTrigger) {
    lastCertTrigger.focus();
    lastCertTrigger = null;
  }
}

certTriggers.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const url = link.dataset.cert || link.getAttribute('href');
    const title = link.dataset.title || 'Certificate Preview';
    openCertModal(url, title, link);
  });
});

if (certCloseBtn) certCloseBtn.addEventListener('click', closeCertModal);
if (certBackdrop) certBackdrop.addEventListener('click', closeCertModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && certModal && !certModal.hidden) {
    closeCertModal();
  }
});