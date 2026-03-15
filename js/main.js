/*
  main.js
  ─────────────────────────────────────────────────────────────
  JavaScript del sitio. Contiene 3 funcionalidades:

  1. Nav scroll  → la barra se vuelve sólida al hacer scroll
  2. Mobile nav  → el botón hamburguesa abre/cierra el menú
  3. Scroll reveal → los elementos aparecen al entrar al viewport
*/


/* ─────────────────────────────────────────────────────────────
   1. NAV: se vuelve sólida al hacer scroll hacia abajo
───────────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  // Añade la clase .scrolled si el usuario bajó más de 60px
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});


/* ─────────────────────────────────────────────────────────────
   2. MOBILE NAV: abrir/cerrar con el botón hamburguesa
───────────────────────────────────────────────────────────── */
const burger   = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

// Alternar el menú al hacer clic en la hamburguesa
burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Cerrar el menú al hacer clic en cualquier link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


/* ─────────────────────────────────────────────────────────────
   3. SCROLL REVEAL: los elementos con clase .reveal aparecen
      cuando entran al viewport (zona visible de la pantalla)
───────────────────────────────────────────────────────────── */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Añadir .visible activa la transición CSS
        entry.target.classList.add('visible');
        // Dejar de observar el elemento (ya no lo necesitamos)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,         // Se activa cuando el 10% del elemento es visible
    rootMargin: '0px 0px -50px 0px'  // Un poco antes de llegar al borde inferior
  }
);

// Registrar cada elemento para ser observado
revealElements.forEach(el => revealObserver.observe(el));
