// ---------------------------------------------------------
// Tahun otomatis di footer
// ---------------------------------------------------------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------------------------------------------------------
// Toggle menu mobile
// ---------------------------------------------------------
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Styling minimal untuk mobile nav saat dibuka (disuntik lewat JS agar CSS tetap ringkas)
const mobileNavStyle = document.createElement('style');
mobileNavStyle.textContent = `
  @media (max-width: 960px){
    .main-nav.is-open{
      display:flex;
      flex-direction:column;
      gap:0;
      position:absolute;
      top:76px; left:0; right:0;
      background:var(--surface);
      border-bottom:1px solid var(--line);
      padding: 12px 32px 20px;
    }
    .main-nav.is-open a{ padding:12px 0; border-bottom:1px solid var(--line); }
    .main-nav.is-open a:last-child{ border-bottom:none; }
  }
`;
document.head.appendChild(mobileNavStyle);

// ---------------------------------------------------------
// Scroll reveal menggunakan IntersectionObserver (native)
// ---------------------------------------------------------
const revealTargets = document.querySelectorAll(
  '.section-head, .about-lead, .about-body, .skill-card, .project-card, .contact-card, .hero-stats'
);

revealTargets.forEach((el) => el.setAttribute('data-reveal', ''));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach((el) => observer.observe(el));

// Stagger kecil untuk kartu skill & proyek dalam grup yang sama
document.querySelectorAll('.skill-grid, .project-list, .contact-grid').forEach((group) => {
  Array.from(group.children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 60}ms`;
  });
});

// ---------------------------------------------------------
// One-Click Salin Email & Toast Notification
// ---------------------------------------------------------
const toastEl = document.getElementById('toast');
const toastMsg = document.getElementById('toast-message');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  if (toastMsg) toastMsg.textContent = message;

  toastEl.classList.add('is-visible');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2600);
}

function copyEmailToClipboard() {
  const email = 'fata.rmdhn@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(email)
      .then(() => {
        showToast('Email berhasil disalin ke clipboard!');
      })
      .catch(() => {
        fallbackCopyText(email);
      });
  } else {
    fallbackCopyText(email);
  }
}

function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    showToast('Email berhasil disalin ke clipboard!');
  } catch (err) {
    showToast('Gagal menyalin email');
  }
  document.body.removeChild(textArea);
}

const heroCopyBtn = document.getElementById('heroCopyEmailBtn');
if (heroCopyBtn) {
  heroCopyBtn.addEventListener('click', copyEmailToClipboard);
}

const contactCopyBtn = document.getElementById('contactCopyEmailBtn');
if (contactCopyBtn) {
  contactCopyBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    copyEmailToClipboard();
  });
}
