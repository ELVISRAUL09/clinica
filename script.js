// ====================================
// SCROLL SUAVE ENTRE SECCIONES
// ====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ====================================
// NAVBAR ACTIVO AL HACER SCROLL
// ====================================
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ====================================
// CARRUSEL DE TESTIMONIOS
// ====================================
class TestimonialsCarousel {
    constructor() {
        this.track = document.getElementById('testimonialsTrack');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentIndex = 0;
        this.cardsPerView = this.getCardsPerView();
        this.totalCards = document.querySelectorAll('.testimonial-card').length;
        
        this.init();
        this.setupResponsive();
    }
    
    getCardsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 992) return 2;
        if (window.innerWidth <= 1200) return 3;
        return 4;
    }
    
    init() {
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        this.updateCarousel();
    }
    
    setupResponsive() {
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                this.cardsPerView = this.getCardsPerView();
                this.currentIndex = 0;
                this.updateCarousel();
            }, 250);
        });
    }
    
    updateCarousel() {
        const cardWidth = this.track.querySelector('.testimonial-card').offsetWidth;
        const gap = 24; // 1.5rem en píxeles
        const offset = -(this.currentIndex * (cardWidth + gap));
        this.track.style.transform = `translateX(${offset}px)`;
        
        // Deshabilitar botones si es necesario
        this.prevBtn.disabled = this.currentIndex === 0;
        this.nextBtn.disabled = this.currentIndex >= this.totalCards - this.cardsPerView;
        
        // Cambiar opacidad de botones deshabilitados
        this.prevBtn.style.opacity = this.prevBtn.disabled ? '0.5' : '1';
        this.nextBtn.style.opacity = this.nextBtn.disabled ? '0.5' : '1';
        this.prevBtn.style.cursor = this.prevBtn.disabled ? 'not-allowed' : 'pointer';
        this.nextBtn.style.cursor = this.nextBtn.disabled ? 'not-allowed' : 'pointer';
    }
    
    next() {
        if (this.currentIndex < this.totalCards - this.cardsPerView) {
            this.currentIndex++;
            this.updateCarousel();
        }
    }
    
    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateCarousel();
        }
    }
}

// Inicializar carrusel cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialsCarousel();
});

// ====================================
// VALIDACIÓN DEL FORMULARIO DE CONTACTO
// ====================================
const contactForm = document.getElementById('contactForm');
const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));

// Validar email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Manejar envío del formulario
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Remover clases de validación previas
    this.classList.remove('was-validated');
    
    // Validar campos
    let isValid = true;
    
    if (name === '') {
        document.getElementById('name').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('name').classList.remove('is-invalid');
        document.getElementById('name').classList.add('is-valid');
    }
    
    if (email === '' || !validateEmail(email)) {
        document.getElementById('email').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('email').classList.remove('is-invalid');
        document.getElementById('email').classList.add('is-valid');
    }
    
    if (message === '') {
        document.getElementById('message').classList.add('is-invalid');
        isValid = false;
    } else {
        document.getElementById('message').classList.remove('is-invalid');
        document.getElementById('message').classList.add('is-valid');
    }
    
    // Si el formulario es válido, enviar por email
    if (isValid) {
        // Crear el enlace mailto
        const subject = encodeURIComponent('Consulta desde la Web - Clínica Veterinaria');
        const body = encodeURIComponent(
            `Nombre: ${name}\n\n` +
            `Email: ${email}\n\n` +
            `Mensaje:\n${message}`
        );
        
        const mailtoLink = `mailto:contacto@clinicaveterinaria.com?subject=${subject}&body=${body}`;
        
        // Abrir cliente de correo
        window.location.href = mailtoLink;
        
        // Detectar cuando se abre el cliente de correo y mostrar modal
        setTimeout(() => {
            confirmModal.show();
            
            // Limpiar formulario
            contactForm.reset();
            document.querySelectorAll('.form-control').forEach(input => {
                input.classList.remove('is-valid');
                input.classList.remove('is-invalid');
            });
        }, 500);
    } else {
        // Agregar clase de validación de Bootstrap
        this.classList.add('was-validated');
    }
});

// Limpiar validación al escribir
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', function() {
        this.classList.remove('is-invalid');
        this.classList.remove('is-valid');
    });
});

// ====================================
// EFECTO DE PARALLAX EN HERO
// ====================================
window.addEventListener('scroll', () => {
    const heroImage = document.querySelector('.hero-image img');
    if (heroImage) {
        const scrolled = window.pageYOffset;
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ====================================
// LAZY LOADING DE IMÁGENES
// ====================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ====================================
// ANIMACIÓN DE ENTRADA DE ELEMENTOS
// ====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .team-card, .contact-card, .contact-form-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// ====================================
// PREVENIR ZOOM EN DISPOSITIVOS MÓVILES
// ====================================
document.addEventListener('gesturestart', function(e) {
    e.preventDefault();
});

// ====================================
// CERRAR MENÚ MÓVIL AL HACER CLIC EN ENLACE
// ====================================
const navLinks = document.querySelectorAll('.nav-link');
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
            navbarCollapse.classList.remove('show');
        }
    });
});

// ====================================
// CONTADOR DE VISITAS (LocalStorage)
// ====================================
function updateVisitCounter() {
    let visits = localStorage.getItem('visitCount');
    if (visits === null) {
        visits = 0;
    }
    visits = parseInt(visits) + 1;
    localStorage.setItem('visitCount', visits);
    console.log(`Número de visitas: ${visits}`);
}

updateVisitCounter();

// ====================================
// DETECCIÓN DE NAVEGADOR
// ====================================
function detectBrowser() {
    const userAgent = navigator.userAgent;
    let browserName = 'Desconocido';
    
    if (userAgent.indexOf('Firefox') > -1) {
        browserName = 'Mozilla Firefox';
    } else if (userAgent.indexOf('SamsungBrowser') > -1) {
        browserName = 'Samsung Internet';
    } else if (userAgent.indexOf('Opera') > -1 || userAgent.indexOf('OPR') > -1) {
        browserName = 'Opera';
    } else if (userAgent.indexOf('Trident') > -1) {
        browserName = 'Microsoft Internet Explorer';
    } else if (userAgent.indexOf('Edge') > -1) {
        browserName = 'Microsoft Edge';
    } else if (userAgent.indexOf('Chrome') > -1) {
        browserName = 'Google Chrome';
    } else if (userAgent.indexOf('Safari') > -1) {
        browserName = 'Apple Safari';
    }
    
    console.log(`Navegador detectado: ${browserName}`);
    return browserName;
}

detectBrowser();

// ====================================
// MODO OSCURO (OPCIONAL)
// ====================================
function setupDarkMode() {
    const darkModePreference = localStorage.getItem('darkMode');
    if (darkModePreference === 'enabled') {
        document.body.classList.add('dark-mode');
    }
}

setupDarkMode();

// ====================================
// EFECTO HOVER EN TELÉFONO
// ====================================
const phoneNumber = document.querySelector('.phone-number');
if (phoneNumber) {
    phoneNumber.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    phoneNumber.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// ====================================
// PRELOADER (OPCIONAL)
// ====================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ====================================
// SCROLL TO TOP BUTTON (OPCIONAL)
// ====================================
function createScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: var(--secondary-color);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 20px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.backgroundColor = 'var(--accent-color)';
    });
    
    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.backgroundColor = 'var(--secondary-color)';
    });
}

createScrollToTop();

// ====================================
// ANALYTICS SIMULADO
// ====================================
function trackPageView() {
    const pageData = {
        url: window.location.href,
        title: document.title,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        screenResolution: `${window.screen.width}x${window.screen.height}`,
        language: navigator.language
    };
    
    console.log('Página vista:', pageData);
    
    // Aquí se puede integrar Google Analytics o similar
    // gtag('config', 'GA_MEASUREMENT_ID');
}

trackPageView();

// ====================================
// MANEJO DE ERRORES DE IMÁGENES
// ====================================
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/400x300?text=Imagen+No+Disponible';
        this.alt = 'Imagen no disponible';
    });
});

// ====================================
// DETECCIÓN DE ONLINE/OFFLINE
// ====================================
window.addEventListener('online', () => {
    console.log('Conexión a Internet restaurada');
});

window.addEventListener('offline', () => {
    console.log('Conexión a Internet perdida');
    alert('⚠️ Se ha perdido la conexión a Internet. Algunas funciones pueden no estar disponibles.');
});

// ====================================
// SERVICE WORKER PARA PWA (OPCIONAL)
// ====================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registrado exitosamente:', registration.scope);
            })
            .catch(error => {
                console.log('Error al registrar Service Worker:', error);
            });
    });
}

// ====================================
// COPIAR INFORMACIÓN AL PORTAPAPELES
// ====================================
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text)
            .then(() => {
                console.log('Texto copiado al portapapeles');
            })
            .catch(err => {
                console.error('Error al copiar texto:', err);
            });
    }
}

// ====================================
// PROTECCIÓN CONTRA SPAM EN FORMULARIO
// ====================================
let formSubmissionCount = 0;
const maxSubmissions = 3;

contactForm.addEventListener('submit', function(e) {
    formSubmissionCount++;
    
    if (formSubmissionCount > maxSubmissions) {
        e.preventDefault();
        alert('⚠️ Has alcanzado el límite de envíos. Por favor, contáctanos por teléfono.');
        return false;
    }
});

// ====================================
// METADATA PARA SEO
// ====================================
function updateMetaTags() {
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        console.log('Meta Description:', metaDescription.content);
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
        console.log('Meta Keywords:', metaKeywords.content);
    }
}

updateMetaTags();

// ====================================
// TIEMPO DE CARGA DE LA PÁGINA
// ====================================
window.addEventListener('load', () => {
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`Tiempo de carga de la página: ${loadTime}ms`);
    
    // Optimización: Si la carga es muy lenta, mostrar mensaje
    if (loadTime > 3000) {
        console.warn('⚠️ La página tardó más de 3 segundos en cargar. Considera optimizar recursos.');
    }
});

// ====================================
// MANEJO DE FOCUS PARA ACCESIBILIDAD
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--secondary-color)';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

// ====================================
// DETECCIÓN DE TAMAÑO DE PANTALLA
// ====================================
function detectScreenSize() {
    const width = window.innerWidth;
    let deviceType = '';
    
    if (width < 576) {
        deviceType = 'Móvil pequeño';
    } else if (width < 768) {
        deviceType = 'Móvil';
    } else if (width < 992) {
        deviceType = 'Tablet';
    } else if (width < 1200) {
        deviceType = 'Escritorio pequeño';
    } else {
        deviceType = 'Escritorio grande';
    }
    
    console.log(`Tipo de dispositivo: ${deviceType} (${width}px)`);
    return deviceType;
}

detectScreenSize();

window.addEventListener('resize', detectScreenSize);

// ====================================
// PREVENIR SUBMIT CON ENTER EN CAMPOS
// ====================================
document.querySelectorAll('input').forEach(input => {
    if (input.type !== 'submit') {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.type !== 'textarea') {
                e.preventDefault();
            }
        });
    }
});

// ====================================
// CONSOLE LOG INFORMATIVO
// ====================================
console.log('%c🐾 Clínica Veterinaria - Sistema Web v1.0 🐾', 'color: #18BC9C; font-size: 20px; font-weight: bold;');
console.log('%cDesarrollado con HTML5, CSS3, Bootstrap 5 y JavaScript', 'color: #2C3E50; font-size: 14px;');
console.log('%c© 2025 - Todos los derechos reservados', 'color: #F39C12; font-size: 12px;');

// ====================================
// FIN DEL SCRIPT
// ====================================