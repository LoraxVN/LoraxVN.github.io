/**
 * modal.js — Mở và đóng hộp thoại chi tiết dự án dùng <dialog closedby="any"> gốc.
 */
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
