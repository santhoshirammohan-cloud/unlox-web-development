const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navLinks.classList.toggle('hidden', !isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    if (window.innerWidth < 768) navLinks.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});
