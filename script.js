// ============================================
// Portfolio interactions — vanilla JS only
// ============================================

// ---- elements ----
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const scrollTopBtn = document.getElementById('scroll-top');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

// ---- mobile menu toggle ----
navToggle.addEventListener('click', () => {
  const open = mobileMenu.hasAttribute('hidden');
  if (open) {
    mobileMenu.hidden = false;
    navToggle.classList.add('open');
  } else {
    mobileMenu.hidden = true;
    navToggle.classList.remove('open');
  }
});

// close mobile menu when a link is tapped
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.hidden = true;
    navToggle.classList.remove('open');
  });
});

// ---- scroll handler: navbar shrink + scroll-to-top visibility + active link ----
function onScroll() {
  const y = window.scrollY;

  // shrink navbar after a little scroll
  if (y > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // show scroll-to-top button further down the page
  if (y > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  // highlight the nav link for the section currently in view
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (y >= top) current = sec.id;
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll(); // run once on load

// ---- scroll to top ----
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- contact form (frontend only) ----
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // basic validation
  if (!name || !email || !message) {
    showStatus('Please fill out all fields.', true);
    return;
  }

  // simple email check — good enough for a static site
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showStatus('Please enter a valid email address.', true);
    return;
  }

  // fake success (no backend)
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sent ✓';
  submitBtn.disabled = true;
  showStatus('Thanks ' + name + '! Your message has been recorded (demo only).', false);

  setTimeout(() => {
    form.reset();
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    status.hidden = true;
  }, 3000);
});

function showStatus(msg, isError) {
  status.textContent = msg;
  status.classList.toggle('error', isError);
  status.hidden = false;
}
