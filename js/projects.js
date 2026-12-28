/**
 * projects.js — Lọc danh sách dự án theo nhóm (Tất cả / Mạng / Website).
 */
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
