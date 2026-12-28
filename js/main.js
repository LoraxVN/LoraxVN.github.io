/* 1. Chuyển đổi giao diện sáng/tối và lưu lựa chọn vào localStorage */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (!toggleBtn || !colorSchemeMeta) return;

  const STORAGE_KEY = 'color-scheme';
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const getSystemScheme = () => (darkQuery.matches ? 'dark' : 'light');

  const getStoredScheme = () => {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  };

  const applyScheme = (scheme) => {
    colorSchemeMeta.content = scheme || 'light dark';
  };

  applyScheme(getStoredScheme());

  toggleBtn.addEventListener('click', () => {
    const currentScheme = getStoredScheme() || getSystemScheme();
    const targetScheme = currentScheme === 'dark' ? 'light' : 'dark';

    if (targetScheme === getSystemScheme()) {
      localStorage.removeItem(STORAGE_KEY);
      applyScheme(null);
    } else {
      localStorage.setItem(STORAGE_KEY, targetScheme);
      applyScheme(targetScheme);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) applyScheme(getStoredScheme());
  });
}

/* 2. Menu thu gọn trên điện thoại và đánh dấu mục đang xem khi cuộn */
function initNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const nav = document.querySelector('.site-nav');
  const header = toggleBtn ? toggleBtn.closest('header') : null;
  const navLinks = document.querySelectorAll('.nav-link');
  if (!nav || !toggleBtn) return;

  function setMenuOpen(isOpen) {
    nav.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
  }

  toggleBtn.addEventListener('click', () => {
    setMenuOpen(toggleBtn.getAttribute('aria-expanded') !== 'true');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (header && toggleBtn.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeHref = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === activeHref) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* 3. Lọc danh sách dự án theo nhóm (Tất cả / Mạng / Website) */
function initProjectFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const statusRegion = document.getElementById('projects-status');
  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'all';
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn === button));
      });

      projectCards.forEach((card) => {
        const shouldShow = selected === 'all' || card.dataset.category === selected;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      if (statusRegion) {
        statusRegion.textContent = `Đang hiển thị ${visibleCount} dự án thuộc mục ${button.textContent.trim()}.`;
      }
    });
  });
}

/* 4. Mở và đóng hộp thoại chi tiết dự án (<dialog> gốc) */
function initProjectModal() {
  const dialog = document.getElementById('project-dialog');
  const openButtons = document.querySelectorAll('[data-project-open]');
  const projects = window.PORTFOLIO_PROJECTS || [];
  if (!dialog || openButtons.length === 0) return;

  const els = {
    title: document.getElementById('dialog-project-title'),
    origin: document.getElementById('dialog-origin'),
    problem: document.getElementById('dialog-problem'),
    features: document.getElementById('dialog-features'),
    contribution: document.getElementById('dialog-contribution'),
    challenges: document.getElementById('dialog-challenges'),
    outcome: document.getElementById('dialog-outcome'),
    tech: document.getElementById('dialog-tech'),
    link: document.getElementById('dialog-link')
  };

  function renderList(container, items) {
    container.textContent = '';
    items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      container.appendChild(li);
    });
  }

  openButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const project = projects.find((item) => item.id === button.dataset.projectOpen);
      if (!project) return;

      els.title.textContent = project.title;
      els.origin.textContent = project.origin;
      els.problem.textContent = project.problem;
      els.contribution.textContent = project.contribution;
      els.challenges.textContent = project.challenges;
      els.outcome.textContent = project.outcome;
      renderList(els.features, project.features);
      renderList(els.tech, project.tech);
      els.link.href = project.link;
      els.link.textContent = project.linkLabel;

      dialog.showModal();
    });
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });
}

/* 5. Kiểm tra hợp lệ biểu mẫu liên hệ (mô phỏng, không gửi backend) */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('contact-name-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập họ tên (không chỉ chứa khoảng trắng).';
        return '';
      }
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('contact-email-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập địa chỉ email.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(value)) return 'Email chưa đúng định dạng cơ bản (ví dụ: ten@domain.com).';
        return '';
      }
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('contact-subject-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập chủ đề.';
        if (value.length < 5) return 'Chủ đề cần có ít nhất 5 ký tự.';
        return '';
      }
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('contact-message-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập nội dung tin nhắn.';
        if (value.length < 20) return 'Nội dung cần có ít nhất 20 ký tự.';
        return '';
      }
    }
  };

  function validateField(field) {
    if (!field.input || !field.error) return true;
    const errorMessage = field.validate(field.input.value.trim());

    field.error.textContent = errorMessage;
    if (errorMessage) {
      field.input.setAttribute('aria-invalid', 'true');
      return false;
    }

    field.input.removeAttribute('aria-invalid');
    return true;
  }

  Object.values(fields).forEach((field) => {
    if (!field.input) return;

    field.input.addEventListener('blur', () => validateField(field));

    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
      if (statusEl.textContent) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-success');
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidInput = null;
    let isFormValid = true;

    Object.values(fields).forEach((field) => {
      if (!validateField(field)) {
        isFormValid = false;
        if (!firstInvalidInput && field.input) firstInvalidInput = field.input;
      }
    });

    if (!isFormValid) {
      statusEl.textContent = '';
      statusEl.classList.remove('is-success');
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    statusEl.textContent = 'Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.';
    statusEl.classList.add('is-success');
    form.reset();
  });
}

/* 6. Nút cuộn về đầu trang và cập nhật năm hiện tại ở chân trang */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  const yearEl = document.getElementById('current-year');

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  });
}

/* 7. Khởi chạy toàn bộ chức năng sau khi DOM sẵn sàng */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initProjectFilter();
  initProjectModal();
  initContactForm();
  initBackToTop();
});
