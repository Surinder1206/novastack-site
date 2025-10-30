
document.querySelector('.mobile-toggle')?.addEventListener('click', () => {
  const nav = document.querySelector('.nav');
  if(!nav) return;
  nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
});
