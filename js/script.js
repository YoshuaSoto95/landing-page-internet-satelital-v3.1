// Script para generar las esferas flotantes
document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('orb-container');
    const orbCount = 10; // Número total de orbes (mitad rojos, mitad azules)

    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement('div');
        const size = Math.random() * 200 + 100; // Tamaño entre 100px y 300px

        // Asignar clase y posición inicial aleatoria
        if (i % 2 === 0) {
            orb.classList.add('orb', 'red-orb');
        } else {
            orb.classList.add('orb', 'blue-orb');
        }

        // Establecer tamaño
        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;

        // Posición inicial aleatoria
        orb.style.left = `${Math.random() * 80}vw`;
        orb.style.top = `${Math.random() * 80}vh`;

        // Animación única para cada orb
        orb.style.animationDuration = `${15 + Math.random() * 20}s`;
        orb.style.animationDelay = `-${Math.random() * 20}s`;

        container.appendChild(orb);
    }

    // Smooth scroll para los enlaces de navegación
    document.querySelectorAll('nav a, .footer-column a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// Smooth scroll para botones con href que inician con #
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', function (e) {
        e.preventDefault(); // Evita que Brave haga el salto inmediato
        const destino = document.querySelector(this.getAttribute('href'));
        if (destino) {
            destino.scrollIntoView({
                behavior: 'smooth',
                block: 'start' // asegura que el inicio del elemento quede visible
            });
        }
    });
});

// Animación de fade-in al hacer scroll
document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Deja de observar después de animar
            }
        });
    }, { threshold: 0.2 }); // 20% visible para activar

    elements.forEach(el => observer.observe(el));
});