/**
 * back-to-top.js — Cuộn mượt về đầu trang và cập nhật năm hiện tại ở chân trang.
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (!backToTopBtn) return;

  backToTopBtn.addEventListener('click', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  });
}
