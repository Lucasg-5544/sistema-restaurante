
document.querySelectorAll('[data-role-nav]').forEach(el => {
  const current = location.pathname.split('/').pop();
  if (el.getAttribute('href') === current) el.classList.add('active');
});
