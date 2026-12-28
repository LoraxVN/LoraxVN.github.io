/**
 * theme.js — Chuyển đổi giao diện sáng/tối qua <meta name="color-scheme"> và lưu localStorage.
 */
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
