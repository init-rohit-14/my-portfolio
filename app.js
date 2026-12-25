// Portfolio app logic: theme toggle, dynamic rendering, counters

document.addEventListener('DOMContentLoaded', function () {
  initializeTheme();
  initializeNavToggle();
  initializeProjects();
  initializeCertificates();
  initializeModal();
  initializeSkills();
  initializeCounters();
  initializeTypingEffect();
  initializeContactForm();
});

// ---------- Theme (dark / light) ----------
function initializeTheme() {
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let theme = stored || (prefersDark ? 'dark' : 'light');
  if (theme !== 'dark') theme = 'light';

  applyTheme(theme);

  if (toggle) {
    toggle.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
    toggle.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('portfolio-theme', next); } catch (e) { /* ignore */ }
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

// ---------- Mobile nav toggle ----------
function initializeNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', function () {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// ---------- Projects ----------
function initializeProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid || !window.projectsData) return;

  window.projectsData.forEach(function (project) {
    const card = document.createElement('div');
    card.className = 'project-card';

    const image = document.createElement('div');
    image.className = 'project-image';
    if (project.image) {
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.title;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.objectFit = 'cover';
      image.appendChild(img);
    } else {
      image.innerHTML = '<div class="project-image-placeholder"><span>' + project.title + '</span></div>';
    }

    const content = document.createElement('div');
    content.className = 'project-content';

    const header = document.createElement('div');
    header.className = 'project-header';

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;

    header.appendChild(title);

    if (project.repo && project.repo !== '#') {
      const links = document.createElement('div');
      links.className = 'project-links';

      const repo = document.createElement('a');
      repo.href = project.repo;
      repo.className = 'project-link';
      repo.target = '_blank';
      repo.rel = 'noopener noreferrer';
      repo.setAttribute('aria-label', 'View ' + project.title + ' source code');
      repo.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 3 14 8 19 8"/><polyline points="9 21 9 15 15 15"/></svg>';
      links.appendChild(repo);

      header.appendChild(links);
    }

    const description = document.createElement('p');
    description.className = 'project-description';
    description.textContent = project.description;

    const tech = document.createElement('div');
    tech.className = 'project-tech';
    (project.tech || []).forEach(function (t) {
      const tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = t;
      tech.appendChild(tag);
    });

    content.appendChild(header);
    content.appendChild(description);
    content.appendChild(tech);

    card.appendChild(image);
    card.appendChild(content);
    grid.appendChild(card);
  });
}

// ---------- Certificates ----------
function initializeCertificates() {
  const grid = document.getElementById('certificates-grid');
  if (!grid || !window.certificatesData) return;

  const techCerts = window.certificatesData.filter(c => c.category === 'technical' || (!c.category && window.certificatesData.indexOf(c) < 3));
  const nonTechCerts = window.certificatesData.filter(c => c.category === 'non-technical' || (!c.category && window.certificatesData.indexOf(c) >= 3));

  function createCertCard(cert, isTechnical) {
    const card = document.createElement('div');
    card.className = 'certificate-card';

    const image = document.createElement('div');
    image.className = 'certificate-image';
    if (cert.image) {
      const img = document.createElement('img');
      img.src = cert.image;
      img.alt = cert.title;
      img.style.cursor = 'pointer';
      img.addEventListener('click', function() {
        openModal(cert.image);
      });
      image.appendChild(img);
    } else {
      const placeholder = document.createElement('div');
      placeholder.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:var(--color-bg-muted);color:var(--color-text-subtle);font-family:var(--font-mono);font-size:var(--text-sm);';
      placeholder.textContent = cert.title;
      image.appendChild(placeholder);
    }

    const content = document.createElement('div');
    content.className = 'certificate-content';

    const header = document.createElement('div');
    header.className = 'certificate-header';

    const date = document.createElement('span');
    date.className = 'certificate-date';
    date.textContent = cert.date || '';

    const title = document.createElement('h3');
    title.className = 'certificate-title';
    title.textContent = cert.title;

    header.appendChild(date);
    header.appendChild(title);

    const issuer = document.createElement('p');
    issuer.className = 'certificate-issuer';
    issuer.textContent = isTechnical ? ('Issued by ' + cert.issuer) : cert.issuer;

    content.appendChild(header);
    content.appendChild(issuer);

    card.appendChild(image);
    card.appendChild(content);
    return card;
  }

  // Render Technical Certificates
  techCerts.forEach(function (cert) {
    grid.appendChild(createCertCard(cert, true));
  });

  // Add "Non-Technical Certificates" heading between groups
  if (nonTechCerts.length > 0) {
    const heading = document.createElement('h3');
    heading.className = 'sub-section-title';
    heading.textContent = 'Non-Technical Certificates';
    grid.appendChild(heading);

    // Render Non-Technical Certificates
    nonTechCerts.forEach(function (cert) {
      grid.appendChild(createCertCard(cert, false));
    });
  }
}

function initializeModal() {
  const modal = document.getElementById('image-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
  });
}

function openModal(imageSrc) {
  const modal = document.getElementById('image-modal');
  const img = document.getElementById('modal-image');
  if (!modal || !img) return;
  img.src = imageSrc;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.getElementById('image-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.classList.add('closing');
  modal.setAttribute('aria-hidden', 'true');
  setTimeout(function() {
    modal.classList.remove('closing');
  }, 300);
}

// ---------- Skills tags ----------
function initializeSkills() {
  if (!window.skillsData) return;
  Object.keys(window.skillsData).forEach(function (category) {
    const container = document.querySelector('[data-category="' + category + '"]');
    if (!container) return;
    container.innerHTML = '';
    window.skillsData[category].forEach(function (skill) {
      const tag = document.createElement('span');
      tag.className = 'skill-tag';
      tag.textContent = skill;
      container.appendChild(tag);
    });
  });
}

// ---------- Counters ----------
function initializeCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animate = function (el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    const duration = 1500;
    let start = null;
    let raf = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    raf = requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (el) { observer.observe(el); });
}

// ---------- Typing effect ----------
function initializeTypingEffect() {
  const el = document.querySelector('.typing-text');
  if (!el) return;
  const phrases = ['Web Developer', 'Open Source Contributor', 'Problem Solver'];
  let index = 0;
  let char = 0;
  let deleting = false;
  let timer = null;

  function type() {
    const phrase = phrases[index % phrases.length];
    if (!deleting) {
      el.textContent = phrase.substring(0, ++char);
      if (char === phrase.length) { deleting = true; timer = setTimeout(type, 1800); return; }
      timer = setTimeout(type, 70);
    } else {
      el.textContent = phrase.substring(0, --char);
      if (char === 0) { deleting = false; index++; timer = setTimeout(type, 300); return; }
      timer = setTimeout(type, 35);
    }
  }

  timer = setTimeout(type, 500);
}

// ---------- Contact form ----------
function initializeContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const subject = form.querySelector('#subject');
    const message = form.querySelector('#message');

    if (!name.value || !email.value || !subject.value || !message.value) {
      showToast('Please fill all fields', 'error');
      return;
    }

    if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      const emailError = document.querySelector('#email + .form-error');
      if (emailError) {
        emailError.textContent = 'Please enter a valid email address';
        emailError.style.color = 'var(--color-error)';
        emailError.style.fontSize = 'var(--text-sm)';
      }
      return;
    }

    // Send the message to email through Web3Forms
    const button = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    data.append('access_key', '47f2ce41-7560-4d58-ab31-f72394005dda');
    button.disabled = true;
    button.textContent = 'Sending...';
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
    } catch (error) {
      showToast('Message not sent. Please try again.', 'error');
      return;
    } finally {
      button.disabled = false;
      button.textContent = 'Send Message';
    }

    // Show modal popup like ProProfs reference
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay open';

    const modalBox = document.createElement('div');
    modalBox.className = 'modal';
    modalBox.style.position = 'relative';
    modalBox.style.padding = 'var(--space-8)';
    modalBox.style.maxWidth = '420px';
    modalBox.style.width = '100%';
    modalBox.style.textAlign = 'center';

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.setAttribute('aria-label', 'Close modal');
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '12px';
    closeBtn.style.right = '16px';
    closeBtn.style.background = 'none';
    closeBtn.style.border = 'none';
    closeBtn.style.fontSize = '24px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.color = 'var(--color-text-subtle)';
    closeBtn.addEventListener('click', function () {
      overlay.remove();
    });

    const iconContainer = document.createElement('div');
    iconContainer.style.width = '56px';
    iconContainer.style.height = '56px';
    iconContainer.style.margin = '0 auto var(--space-4)';
    iconContainer.style.display = 'flex';
    iconContainer.style.alignItems = 'center';
    iconContainer.style.justifyContent = 'center';
    iconContainer.style.borderRadius = 'var(--radius-full)';
    iconContainer.style.background = 'rgba(16, 185, 129, 0.1)';
    iconContainer.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';

    const title = document.createElement('h3');
    title.textContent = 'Message Sent!';
    title.style.fontSize = 'var(--text-xl)';
    title.style.fontWeight = '700';
    title.style.color = 'var(--color-text)';
    title.style.marginBottom = 'var(--space-2)';

    const msg = document.createElement('p');
    msg.textContent = 'Please wait for their reply.';
    msg.style.fontSize = 'var(--text-base)';
    msg.style.color = 'var(--color-text-subtle)';
    msg.style.marginBottom = 'var(--space-6)';

    const okBtn = document.createElement('button');
    okBtn.textContent = 'Got it';
    okBtn.className = 'btn btn-primary';
    okBtn.style.width = '100%';
    okBtn.addEventListener('click', function () {
      overlay.remove();
    });

    modalBox.appendChild(closeBtn);
    modalBox.appendChild(iconContainer);
    modalBox.appendChild(title);
    modalBox.appendChild(msg);
    modalBox.appendChild(okBtn);
    overlay.appendChild(modalBox);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        overlay.remove();
      }
    });

    document.body.appendChild(overlay);
    form.reset();
  });
}

// ---------- Toast ----------
function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast ' + (type || 'info') + ' toast-' + (type || 'info');

  const icon = document.createElement('svg');
  icon.className = 'toast-icon';
  icon.setAttribute('width', '20');
  icon.setAttribute('height', '20');
  if (type === 'success') {
    icon.innerHTML = '<path d="M20 6L9 17l-5-5"/>';  // placeholder
  } else if (type === 'error') {
    icon.innerHTML = '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>';  // placeholder
  } else {
    icon.innerHTML = '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>';  // placeholder
  }

  const msg = document.createElement('div');
  msg.className = 'toast-message';
  msg.textContent = message;

  const close = document.createElement('button');
  close.className = 'toast-close';
  close.setAttribute('aria-label', 'Close notification');
  close.innerHTML = '&times;';
  close.addEventListener('click', function () { toast.remove(); });

  toast.appendChild(icon);
  toast.appendChild(msg);
  toast.appendChild(close);
  container.appendChild(toast);

  setTimeout(function () { toast.remove(); }, 5000);
}
