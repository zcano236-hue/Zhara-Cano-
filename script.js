/*
  Simple interactivity for the Zhara Cano portfolio site.
  Handles mobile navigation toggling and inserts the current year
  into the footer.
*/

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  const yearEl = document.getElementById('year');

  // Toggle navigation on small screens
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', (!expanded).toString());
    navList.classList.toggle('open');
  });

  // Close navigation when clicking a link (use event delegation)
  navList.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && navList.classList.contains('open')) {
      navList.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Insert the current year into the footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
});