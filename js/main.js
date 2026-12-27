// Menú móvil de la portada MarcheloBM.
const menuButton = document.querySelector('.menu-toggle');
const menuLinks = document.querySelector('.nav-links');

function closeMenu() {
    menuLinks.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
}

menuButton.addEventListener('click', () => {
    const opened = menuLinks.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.setAttribute('aria-label', opened ? 'Cerrar menú' : 'Abrir menú');
});

menuLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
});

document.addEventListener('click', event => {
    if (!event.target.closest('.site-nav')) closeMenu();
});

window.matchMedia('(min-width: 851px)').addEventListener('change', closeMenu);
