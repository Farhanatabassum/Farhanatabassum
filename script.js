// small UI helpers: smooth scrolling, mailto form, copy email, year display, mobile menu

document.addEventListener('DOMContentLoaded', function () {
  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      const shown = navLinks.style.display === 'flex';
      navLinks.style.display = shown ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.background = 'rgba(7,17,34,0.8)';
      navLinks.style.padding = '0.75rem';
      navLinks.style.borderRadius = '8px';
      navLinks.style.position = 'absolute';
      navLinks.style.right = '1rem';
      navLinks.style.top = '3.6rem';
    });

    // click outside to close
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        if (window.innerWidth <= 900) navLinks.style.display = 'none';
      }
    });
  }
});

// Contact form: open mail client with prefilled content
function handleFormSubmit(ev) {
  ev.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const to = '22wh1a05d8@bvrithyderabad.edu.in';
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  return false;
}

function copyEmail() {
  const email = '22wh1a05d8@bvrithyderabad.edu.in';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email).then(() => {
      alert('Email copied to clipboard');
    });
  } else {
    alert('Please copy manually: ' + email);
  }
}
