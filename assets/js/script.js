// ===== Portfolio - JavaScript =====

// ===== 1. Efecto typing en el hero =====
const roles = [
    "Backend Developer",
    "Data Analyst",
    "Python & PHP Developer",
    "API Builder"
];
const typingEl = document.getElementById('typing');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
    if (!typingEl) return;
    const current = roles[roleIndex];
    typingEl.textContent = current.substring(0, charIndex);

    if (!deleting && charIndex < current.length) {
        charIndex++;
        setTimeout(typeEffect, 90);
    } else if (deleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 45);
    } else {
        if (!deleting) {
            deleting = true;
            setTimeout(typeEffect, 1600); // pausa antes de borrar
        } else {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeEffect, 400);
        }
    }
}
typeEffect();

// ===== 2. Contadores animados (Sobre mí) =====
const counters = document.querySelectorAll('.counter');
const observerOptions = { threshold: 0.5 };

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = +el.dataset.target;
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 50));
            const timer = setInterval(() => {
                current += step;
                if (current >= target) { current = target; clearInterval(timer); }
                el.textContent = current;
            }, 30);
            counterObserver.unobserve(el);
        }
    });
}, observerOptions);
counters.forEach(c => counterObserver.observe(c));

// ===== 3. Proyectos renderizados dinámicamente =====
// ===== 3. Proyectos renderizados dinámicamente =====
const proyectos = [
    {
        imagen: "/assets/img/gamastore.png",
        titulo: "Gamastore",
        descripcion: "Sistema de gestión para local de calzados que ayuda a automatizar e integrar los procesos operativos de una tienda de calzados mediante la implementación de un software de gestión que incluya el control de inventario, la gestión de la venta, la generación de reportes, la gestión de clientes y la administración de promociones, con el fin de mejorar la eficiencia interna, optimizar la experiencia del cliente y apoyar la toma de decisiones estratégicas.",
        tags: ["PHP", "JavaScript", "CSS", "HTML", "Bootstrap"],
        repo: "https://github.com/hectorvillalba12/GAMASTORE"
    }
];

const grid = document.getElementById('projects-grid');
if (grid) {
    grid.innerHTML = proyectos.map(p => `
        <div class="col-md-10 col-lg-7">
            <div class="project-card">
                <div class="project-image">
                    <img src="${p.imagen}" alt="Captura de ${p.titulo}" loading="lazy">
                </div>
                <div class="card-body">
                    <h5>${p.titulo}</h5>
                    <div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
                    <p>${p.descripcion}</p>
                    <div class="project-links">
                        <a href="${p.repo}" target="_blank" rel="noopener"><i class="bi bi-github"></i> Ver código en GitHub</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}
// ===== 4. Validación del formulario de contacto (Bootstrap) =====
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', (e) => {
        if (!form.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        }
        form.classList.add('was-validated');
    });
}

// ===== 5. Navbar: cerrar menú móvil al hacer click =====
const navLinks = document.querySelectorAll('.navbar .nav-link');
const navCollapse = document.getElementById('navMenu');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
            bootstrap.Collapse.getInstance(navCollapse).hide();
        }
    });
});

// ===== 6. Sombra en navbar al hacer scroll =====
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.style.boxShadow = window.scrollY > 50
        ? '0 4px 20px rgba(0,0,0,.4)'
        : 'none';
});
