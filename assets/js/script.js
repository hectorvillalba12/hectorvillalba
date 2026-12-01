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
const proyectos = [
    {
        imagen: "/assets/img/gamastore.png",
        titulo: "Gamastore",
        descripcion: "Sistema web de gestión integral para zapaterías que centraliza la operación diaria del local: inventario, ventas, caja, clientes, proveedores y promociones. Incluye reportes con gráficos y un panel con roles y permisos por perfil para apoyar la toma de decisiones.",
        funciones: [
            "Inventario con alertas de stock",
            "Ventas con pagos combinados",
            "Control de caja y arqueo",
            "Promociones por % o monto fijo",
            "Clientes y proveedores",
            "Reportes exportables a PDF y Excel",
            "Roles y permisos por perfil",
            "Auditoría de acciones"
        ],
        tags: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "Bootstrap"],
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
                    <ul class="project-features">
                        ${p.funciones.map(f => `<li><i class="bi bi-check2-circle"></i> ${f}</li>`).join('')}
                    </ul>
                    <div class="project-links">
                        <a href="${p.repo}" target="_blank" rel="noopener"><i class="bi bi-github"></i> Ver código en GitHub</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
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
