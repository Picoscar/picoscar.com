// Casa Virtual de Picóscar
// Este archivo arma el encabezado, el menú y el pie de TODAS las páginas.
// Para cambiar el menú o las redes, edita solo las listas de abajo.

// ───────── MENÚ ─────────
// ready: true  → la página existe y el enlace funciona.
// ready: false → se muestra apagado ("próximamente"). Al crear la página, cámbialo a true.
const NAV = [
    { label: 'Picóscar',     href: '/picoscar/',     ready: true,  newTab: false   },
    { label: 'SUA',          href: 'https://linktr.ee/suaclubartes',          ready: true, newTab: true },
   // { label: 'SUA',          href: '/sua/',          ready: false },
   // { label: 'Cinelibertad', href: '/cinelibertad/', ready: false },
   // { label: 'Audiovisual',  href: '/audiovisual/',  ready: false },
   // { label: 'Textual',      href: '/textual/',      ready: false }
];

// ───────── REDES ─────────
const SOCIAL = [
    { icon: 'instagram', title: 'Instagram', href: 'https://instagram.com/picoscar' },
    { icon: 'facebook',  title: 'Facebook',  href: 'https://facebook.com/picoscar' },
    //{ icon: 'github',    title: 'GitHub',    href: 'https://github.com/picoscar' },
    { icon: 'linkedin',  title: 'LinkedIn',  href: 'https://linkedin.com/in/picoscar' },
    { icon: 'youtube',   title: 'YouTube',   href: 'https://youtube.com/@picoscar' },
    { icon: 'email',     title: 'Email',     href: 'mailto:email@picoscar.com' }
];

const ICONS = {
    instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z',
    facebook: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
    github: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
    linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.437-.103.249-.129.597-.129.946v5.422h-3.554s.05-8.8 0-9.714h3.554v1.375c.427-.659 1.191-1.6 2.896-1.6 2.114 0 3.699 1.383 3.699 4.36v5.579zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.955.766-1.718 1.959-1.718 1.188 0 1.914.763 1.939 1.718 0 .953-.751 1.715-1.983 1.715zm1.946 11.597H3.392V9.738h3.891v10.714zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z',
    youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    email: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z'
};

// ───────── ARMADO DE LA PÁGINA ─────────
const socialHTML = SOCIAL.map(s => {
    const ext = s.href.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
    return `<a href="${s.href}"${ext} class="social-icon" title="${s.title}"><svg viewBox="0 0 24 24"><path d="${ICONS[s.icon]}"/></svg></a>`;
}).join('');

const here = location.pathname.replace(/index\.html$/, '');
const navHTML = NAV.map(n => {
    if (!n.ready) return `<li><span class="soon" title="Próximamente">${n.label}</span></li>`;
    const current = here === n.href ? ' aria-current="page"' : '';
    const target = n.newTab ? ' target="_blank" rel="noopener"' : '';
    return `<li><a href="${n.href}"${target}${current}>${n.label}</a></li>`;
}).join('');

document.body.insertAdjacentHTML('afterbegin', `
    <header>
        <a href="/" class="logo">picoscar.com</a>
        <button class="hamburger" id="hamburger" aria-label="Abrir menú" aria-expanded="false">
            <span></span><span></span><span></span>
        </button>
    </header>
    <div class="modal-overlay" id="modalOverlay">
        <div class="modal">
            <ul>${navHTML}</ul>
            <div class="modal-divider"></div>
            <div class="social-row">${socialHTML}</div>
        </div>
    </div>`);

document.body.insertAdjacentHTML('beforeend', `
    <footer>
        <div class="social-row social-links">${socialHTML}</div>
        <p class="footer-text">© 2026 Casa Virtual de Picóscar</p>
    </footer>`);

// ───────── MENÚ: abrir y cerrar ─────────
const hamburger = document.getElementById('hamburger');
const overlay = document.getElementById('modalOverlay');

function setMenu(open) {
    hamburger.classList.toggle('active', open);
    overlay.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
}

hamburger.addEventListener('click', () => setMenu(!overlay.classList.contains('active')));
overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.closest('.modal ul a')) setMenu(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ───────── SOLO EN LA PORTADA: la puerta ─────────
const door = document.getElementById('doorImage');
if (door) {
    // Para agregar una imagen, súbela a assets/images/door/ y añade su nombre aquí.
    const DOOR_IMAGES = [
        '01-1985.jpg', '02-2009.jpg', '03-2011.jpg', '04-2013.jpg',
        '05-2016.jpg', '06-2018.jpg', '07-2025.jpg'
    ].map(name => `/assets/images/door/${name}`);

    const doorBox = document.getElementById('doorContainer');
    let current = 0;

    DOOR_IMAGES.forEach(src => { new Image().src = src; }); // precarga

    doorBox.addEventListener('click', () => {
        current = (current + 1) % DOOR_IMAGES.length;
        door.src = DOOR_IMAGES[current];
        door.style.opacity = '0.5';
        setTimeout(() => { door.style.opacity = '1'; }, 100);
    });

    // Parallax suave con el mouse
    window.addEventListener('mousemove', e => {
        const x = (e.clientX - innerWidth / 2) * 0.02;
        const y = (e.clientY - innerHeight / 2) * 0.02;
        door.style.transform = `translate(${x}px, ${y}px) scale(1.02)`;
    });
    document.addEventListener('mouseleave', () => {
        door.style.transform = 'translate(0, 0) scale(1)';
    });
}
