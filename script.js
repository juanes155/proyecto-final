// Función para mostrar/ocultar secciones (usa clases Bootstrap d-none/d-block)
function showSection(sectionId, event) {
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remover clase active de todos los links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    // Mostrar la sección seleccionada
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.classList.add('active');
    }

    // Agregar clase active al link clickeado (si viene el evento)
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    } else if (event && event.target) {
        event.target.classList.add('active');
    }

    // Scroll top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inicializar - mostrar la sección de inicio por defecto
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar sección inicio
    const inicioSection = document.getElementById('inicio');
    if (inicioSection) {
        inicioSection.classList.add('active');
    }

    // Marcar el primer nav-link como activo
    const navLinks = document.querySelectorAll('.nav-link');
    if (navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }

    // Agregar event listeners a los nav-links (para activar visualmente)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href) {
                const sectionId = href.substring(1); // Remover el #
                showSection(sectionId, e);
            }
            // collapse navbar on mobile
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });

    // Efecto smooth scroll para los links del documento
    addSmoothScroll();

    // Animación de entrada
    animateOnLoad();
});

// Agregar smooth scroll
function addSmoothScroll() {
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Animación al cargar la página
function animateOnLoad() {
    const elements = document.querySelectorAll('.info-card, .user-card, .gallery img');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.animation = `fadeIn 0.5s ease-in-out ${index * 0.1}s forwards`;
    });
}

// Función para obtener el año actual (para el footer si lo necesitas actualizar)
function updateYear() {
    const year = new Date().getFullYear();
    const footerText = document.querySelector('.footer-content p:first-child');
    if (footerText) {
        footerText.textContent = `© ${year} Blog de Comunicación. Creado por José Miguel y Juan Esteban`;
    }
}

// Llamar updateYear cuando la página cargue
document.addEventListener('DOMContentLoaded', updateYear);

// Efecto hover en las tarjetas
const cards = document.querySelectorAll('.info-card, .user-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Theme toggle (light/dark)
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const current = localStorage.getItem('theme') || 'light';
    setTheme(current);
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const next = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
            setTheme(next);
        });
    }
});

function setTheme(name) {
    if (name === 'dark') {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
        const btn = document.getElementById('themeToggle'); if (btn) btn.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
        const btn = document.getElementById('themeToggle'); if (btn) btn.textContent = '🌙';
    }
}

// Función para manejar cambios de tamaño de ventana
window.addEventListener('resize', function() {
    // Ajustar estilos si es necesario
    if (window.innerWidth < 768) {
        // Hacer ajustes para dispositivos móviles
    }
});

// Logger simple (opcional, para debugging)
console.log('Blog de Comunicación cargado exitosamente');
console.log('Autores: José Miguel y Juan Esteban');
