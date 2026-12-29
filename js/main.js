document.addEventListener('DOMContentLoaded', function () {

    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    const birthDate = new Date(2006, 3, 18); 
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    
    if (today.getMonth() < birthDate.getMonth() || 
        (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    const ageEl = document.getElementById('age');
    if (ageEl) {
        ageEl.textContent = age;
    }

    // Accesibilidad: respetar la preferencia de movimiento reducido del sistema
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        // En móviles se reducen drásticamente las partículas para no saturar CPU/GPU
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        const particleCount = isMobile ? 150 : 1500;

        particlesJS('particles-js', {
        "particles": {
            "number": {
            "value": particleCount,
            "density": {
                "enable": true,
                "value_area": 2000
            }
            },
            "color": {
            "value": "#00c2ff"
            },
            "shape": {
            "type": "circle",
            },
            "opacity": {
            "value": 0.5,
            "random": true,
            },
            "size": {
            "value": 2,
            "random": true,
            },
            "line_linked": {
            "enable": false,
            "distance": 10,
            "color": "#a900ff",
            "opacity": 1,
            "width": 1
            },
            "move": {
            "enable": true,
            "speed": 3,
            "direction": "bottom-left",
            "out_mode": "out",
            }
        },
        "interactivity": {
            "detect_on": "window",
            "events": {
            "onhover": {
                "enable": true,
                "mode": "repulse"
            },
            "onclick": {
                "enable": true,
                "mode": "bubble"
            },
            "resize": true
            },
            "modes": {
            "bubble": {
                "distance": 100,
                "size": 10,
                "duration": 0.08,
                "opacity": 1,
                "speed": 3
            },
            "repulse": {
                "distance": 100,
                "duration": 0.4
            },
            }
        }
    });
    } // fin del bloque de partículas (se omite con movimiento reducido)

    // Smooth scroll for "Scroll to Discover" button
    const scrollToDiscoverBtn = document.getElementById('scroll-to-discover-btn');
    if (scrollToDiscoverBtn) {
        scrollToDiscoverBtn.addEventListener('click', function() {
            const experienceSection = document.getElementById('experience');
            if (experienceSection) {
                experienceSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        });
    }

    // Smooth scroll for "Contáctame" button
    const contactBtn = document.getElementById('contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function() {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        });
    }

    const hiddenSections = document.querySelectorAll('.hidden-section');
    let observer = null;

    const revealSection = (section) => {
        section.classList.add('visible-section');
        section.classList.remove('hidden-section');
        if (observer) {
            observer.unobserve(section);
        }
    };

    if (prefersReducedMotion) {
        // Sin animaciones: mostrar todas las secciones de inmediato
        hiddenSections.forEach(section => {
            section.classList.add('visible-section');
            section.classList.remove('hidden-section');
        });
    } else {
        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px',
            // Umbral mínimo: secciones muy altas (p. ej. Proyectos en móvil)
            // nunca alcanzan un porcentaje alto de visibilidad y quedarían ocultas
            threshold: 0.01
        };

        observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    revealSection(entry.target);
                    obs.unobserve(entry.target); // Stop observing once visible
                }
            });
        }, observerOptions);

        hiddenSections.forEach(section => {
            observer.observe(section);
        });

        // Red de seguridad: revelar cualquier sección ya visible en el viewport
        // (carga inicial, scroll táctil o saltos por ancla)
        const revealVisibleSections = () => {
            const pending = document.querySelectorAll('.hidden-section');
            if (!pending.length) {
                window.removeEventListener('scroll', revealVisibleSections);
                return;
            }
            pending.forEach(section => {
                const rect = section.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    revealSection(section);
                }
            });
        };

        revealVisibleSections();
        window.addEventListener('scroll', revealVisibleSections, { passive: true });
    }

    const favicon = document.getElementById('favicon');
    if (favicon && !prefersReducedMotion) {
        let isBlack = true; // Starts with black favicon
        // Ruta base según la página (index/ usa img/, las de detalle usan ../img/)
        const faviconHref = favicon.getAttribute('href');
        const faviconDir = faviconHref.includes('/')
            ? faviconHref.slice(0, faviconHref.lastIndexOf('/') + 1)
            : '';
        const toggleFavicon = () => {
            favicon.href = faviconDir + (isBlack ? 'Cuervo black.png' : 'Cuervo.png');
            isBlack = !isBlack; // Alterna el estado
        };
        // Los primeros 10 s se mantiene fijo en negro (es lo que ven los
        // rastreadores como Google); después titila cada 2 s
        setTimeout(() => {
            setInterval(toggleFavicon, 2000);
        }, 10000);
    }


    const crowImage = document.getElementById('crow-overlay');
    if (crowImage) {
        const openGithub = () => {
            window.open('https://github.com/S-mazo', '_blank', 'noopener,noreferrer');
        };
        crowImage.addEventListener('click', openGithub);
        // Accesible por teclado: Enter o espacio
        crowImage.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openGithub();
            }
        });
    }

});
