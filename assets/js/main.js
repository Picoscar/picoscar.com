// Casa Virtual de Picóscar

// Imágenes de la puerta (se cambian al hacer clic). Para agregar una, súbela
// a assets/images/door/ y añade su nombre a esta lista.
const DOOR_IMAGES = [
    '01-1985.jpg', '02-2009.jpg', '03-2011.jpg', '04-2013.jpg',
    '05-2016.jpg', '06-2018.jpg', '07-2025.jpg'
].map(name => `assets/images/door/${name}`);

// MENÚ
const hamburger = document.getElementById('hamburger');
const overlay = document.getElementById('modalOverlay');

function setMenu(open) {
    hamburger.classList.toggle('active', open);
    overlay.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
}

hamburger.addEventListener('click', () => setMenu(!overlay.classList.contains('active')));
overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.closest('a[href^="#"]')) setMenu(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// PUERTA: clic para cambiar de imagen
const door = document.getElementById('doorImage');
const doorBox = document.getElementById('doorContainer');
const hero = document.querySelector('.hero');
let current = 0;

DOOR_IMAGES.forEach(src => { new Image().src = src; }); // precarga

doorBox.addEventListener('click', () => {
    current = (current + 1) % DOOR_IMAGES.length;
    door.src = DOOR_IMAGES[current];
    door.style.opacity = '0.5';
    setTimeout(() => { door.style.opacity = '1'; }, 100);
});

// PUERTA: parallax suave con el mouse
window.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.02;
    const y = (e.clientY - r.top - r.height / 2) * 0.02;
    door.style.transform = `translate(${x}px, ${y}px) scale(1.02)`;
});
hero.addEventListener('mouseleave', () => {
    door.style.transform = 'translate(0, 0) scale(1)';
});
