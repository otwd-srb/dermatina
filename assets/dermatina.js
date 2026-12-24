// Leather rail on touch screens: the first tap opens a strip, the second follows its link.
document.addEventListener('click', (event) => {
  const strip = event.target.closest('[data-dm-rail] .dm-rail__strip');
  if (!strip || strip.classList.contains('dm-rail__strip--open')) return;
  if (!window.matchMedia('(hover: none)').matches) return;
  event.preventDefault();
  strip.parentElement.querySelector('.dm-rail__strip--open')?.classList.remove('dm-rail__strip--open');
  strip.classList.add('dm-rail__strip--open');
});
