// ===== CONFIGURACIÓN INICIAL =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas las funcionalidades
    initNavigation();
    initComponentTabs();
    initComponentModal();
    initContactForm();
    initNewsletter();
    initScrollAnimations();
    initBackToTop();
    initMobileMenu();
    
    // Cargar efectos visuales iniciales
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// ===== NAVEGACIÓN =====
function initNavigation() {
    // Navegación suave
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.site-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil si está abierto
                closeMobileMenu();
            }
        });
    });
}

// ===== MENÚ MÓVIL =====
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.main-nav .nav-links');
    
    if (!navToggle) return;
    
    // Crear menú móvil si no existe
    if (!document.querySelector('.mobile-menu')) {
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.innerHTML = `
            <div class="mobile-menu-header">
                <div class="brand">
                    <a href="#inicio" class="logo">
                        <span class="logo-icon"><i class="fas fa-laptop-code"></i></span>
                        <span>WebTry</span>
                    </a>
                    <span class="tagline">Soluciones Digitales</span>
                </div>
                <button class="mobile-menu-close" aria-label="Cerrar menú">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="mobile-menu-links">
                ${document.querySelector('.nav-links')?.innerHTML || ''}
            </div>
        `;
        document.body.appendChild(mobileMenu);
        
        // Estilos para el menú móvil
        const style = document.createElement('style');
        style.textContent = `
            .mobile-menu {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: white;
                z-index: 2000;
                padding: var(--space-lg);
                transform: translateX(-100%);
                transition: transform 0.3s ease;
                display: flex;
                flex-direction: column;
                overflow-y: auto;
            }
            
            .mobile-menu.active {
                transform: translateX(0);
            }
            
            .mobile-menu-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: var(--space-xl);
                padding-bottom: var(--space-lg);
                border-bottom: 1px solid var(--gray-200);
            }
            
            .mobile-menu-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: var(--gray-700);
                cursor: pointer;
                width: 48px;
                height: 48px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: var(--radius-full);
                transition: background 0.3s;
            }
            
            .mobile-menu-close:hover {
                background: var(--gray-100);
            }
            
            .mobile-menu-links {
                display: flex;
                flex-direction: column;
                gap: var(--space-sm);
            }
            
            .mobile-menu-links .nav-link {
                display: flex;
                align-items: center;
                gap: var(--space-sm);
                padding: var(--space-md);
                font-size: 1.125rem;
                color: var(--gray-800);
                border-radius: var(--radius-md);
                transition: all 0.3s;
            }
            
            .mobile-menu-links .nav-link:hover {
                background: var(--gray-100);
                color: var(--primary);
                transform: translateX(10px);
            }
            
            .mobile-menu-links .contact-btn {
                background: var(--primary);
                color: white;
                justify-content: center;
                margin-top: var(--space-md);
            }
            
            .mobile-menu-links .contact-btn:hover {
                background: var(--primary-dark);
                color: white;
            }
            
            @media (min-width: 992px) {
                .mobile-menu {
                    display: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.mobile-menu-links a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Cerrar menú al hacer clic en el botón de cerrar
    const closeBtn = document.querySelector('.mobile-menu-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMobileMenu);
    }
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu && mobileMenu.classList.contains('active') && 
            !mobileMenu.contains(e.target) && 
            e.target !== navToggle) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navToggle = document.querySelector('.nav-toggle');
    
    mobileMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

function closeMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navToggle = document.querySelector('.nav-toggle');
    
    mobileMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== PESTAÑAS DE COMPONENTES =====
function initComponentTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    const components = document.querySelectorAll('.component-card');
    
    if (!tabs.length) return;
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remover clase active de todas las pestañas
            tabs.forEach(t => t.classList.remove('active'));
            
            // Añadir clase active a la pestaña clickeada
            this.classList.add('active');
            
            const category = this.dataset.category;
            
            // Filtrar componentes
            components.forEach(component => {
                if (category === 'all' || component.dataset.category === category) {
                    component.style.display = 'block';
                    setTimeout(() => {
                        component.style.opacity = '1';
                        component.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    component.style.opacity = '0';
                    component.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        component.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===== MODAL DE COMPONENTES =====
function initComponentModal() {
    const modal = document.getElementById('componentModal');
    const componentButtons = document.querySelectorAll('.component-btn');
    const closeButtons = document.querySelectorAll('.modal-close');
    
    if (!modal) return;
    
    // Datos de ejemplo para los componentes
    const componentData = {
        'Procesador AMD Ryzen': {
            title: 'Procesadores AMD Ryzen',
            description: 'Procesadores de última generación para gaming y productividad. Incluyen refrigerador Wraith Stealth o Spire según modelo.',
            features: [
                'Arquitectura Zen 3/Zen 4',
                'Hasta 16 núcleos y 32 hilos',
                'Frecuencias base: 3.6GHz - 4.7GHz',
                'Cache L3: 32MB - 64MB',
                'Socket AM4/AM5',
                'TDP: 65W - 105W'
            ],
            price: '$180 - $550',
            warranty: '3 años',
            availability: 'Inmediata'
        },
        'Tarjeta Gráfica NVIDIA': {
            title: 'Tarjetas Gráficas NVIDIA GeForce RTX',
            description: 'Tarjetas gráficas con tecnología Ray Tracing y DLSS para una experiencia gaming inmersiva.',
            features: [
                'Arquitectura Ampere',
                'Memoria GDDR6: 8GB - 12GB',
                'RT Cores para Ray Tracing',
                'Tensor Cores para DLSS',
                'PCIe 4.0',
                'DisplayPort y HDMI'
            ],
            price: '$350 - $900',
            warranty: '2 años',
            availability: 'Consultar stock'
        },
        'Memoria RAM': {
            title: 'Memoria RAM DDR4/DDR5',
            description: 'Kits de memoria de alta velocidad para gaming y aplicaciones profesionales.',
            features: [
                'DDR4: 2400MHz - 3600MHz',
                'DDR5: 4800MHz - 7200MHz',
                'Latencia CAS: 14-18 (DDR4), 32-40 (DDR5)',
                'Kit dual/quad channel',
                'Disipadores de aluminio',
                'Compatibilidad Intel XMP/AMD EXPO'
            ],
            price: '$45 - $250',
            warranty: 'Vitalicia',
            availability: 'Inmediata'
        },
        'SSD Almacenamiento': {
            title: 'SSD NVMe y SATA',
            description: 'Unidades de estado sólido para máxima velocidad de arranque y carga de aplicaciones.',
            features: [
                'NVMe PCIe 3.0/4.0',
                'SATA III 6Gb/s',
                'Capacidades: 256GB - 2TB',
                'Velocidades: hasta 7000MB/s (NVMe)',
                'DRAM cache incluida',
                'Tecnología 3D NAND'
            ],
            price: '$35 - $200',
            warranty: '5 años',
            availability: 'Inmediata'
        }
    };
    
    // Configurar botones de componente
    componentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const componentName = this.dataset.component;
            const data = componentData[componentName];
            
            if (data) {
                openModal(data);
            }
        });
    });
    
    // Configurar botones de cerrar
    closeButtons.forEach(button => {
        button.addEventListener('click', closeModal);
    });
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar modal con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

function openModal(data) {
    const modal = document.getElementById('componentModal');
    const modalBody = modal.querySelector('.modal-body');
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h3>${data.title}</h3>
            <div class="modal-price">${data.price}</div>
        </div>
        <p class="modal-description">${data.description}</p>
        
        <div class="modal-features">
            <h4>Características principales:</h4>
            <ul>
                ${data.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
            </ul>
        </div>
        
        <div class="modal-info-grid">
            <div class="modal-info">
                <h5><i class="fas fa-shield-alt"></i> Garantía</h5>
                <p>${data.warranty}</p>
            </div>
            <div class="modal-info">
                <h5><i class="fas fa-clock"></i> Disponibilidad</h5>
                <p>${data.availability}</p>
            </div>
        </div>
        
        <div class="modal-actions">
            <button class="btn btn-primary" id="whatsappConsult">
                <i class="fab fa-whatsapp"></i> Consultar por WhatsApp
            </button>
            <button class="btn btn-outline" id="emailConsult">
                <i class="fas fa-envelope"></i> Solicitar por Email
            </button>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Configurar botones de acción del modal
    document.getElementById('whatsappConsult')?.addEventListener('click', function() {
        window.open('https://wa.me/5358329924?text=Hola%20WebTry,%20me%20interesa%20' + encodeURIComponent(data.title), '_blank');
    });
    
    document.getElementById('emailConsult')?.addEventListener('click', function() {
        window.location.href = `mailto:devwebtry@gmail.com?subject=Consulta sobre ${encodeURIComponent(data.title)}&body=Hola WebTry,%0D%0A%0D%0AMe interesa obtener más información sobre: ${encodeURIComponent(data.title)}`;
    });
}

function closeModal() {
    const modal = document.getElementById('componentModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== FORMULARIO DE CONTACTO =====
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validación básica
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const service = document.getElementById('service');
        const message = document.getElementById('message');
        
        let isValid = true;
        
        // Limpiar errores previos
        clearErrors();
        
        // Validar nombre
        if (!name.value.trim()) {
            showError(name, 'Por favor ingresa tu nombre');
            isValid = false;
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value)) {
            showError(email, 'Por favor ingresa un email válido');
            isValid = false;
        }
        
        // Validar servicio
        if (!service.value) {
            showError(service, 'Por favor selecciona un servicio');
            isValid = false;
        }
        
        // Validar mensaje
        if (!message.value.trim() || message.value.trim().length < 10) {
            showError(message, 'Por favor ingresa un mensaje de al menos 10 caracteres');
            isValid = false;
        }
        
        if (isValid) {
            // Simular envío
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simular envío a servidor
            setTimeout(() => {
                // Mostrar mensaje de éxito
                showNotification('¡Mensaje enviado con éxito! Te contactaremos en menos de 24 horas.', 'success');
                
                // Resetear formulario
                form.reset();
                
                // Restaurar botón
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Enviar email real (simulación)
                const mailtoLink = `mailto:devwebtry@gmail.com?subject=${encodeURIComponent('Nueva consulta de ' + name.value)}&body=${encodeURIComponent(
                    `Nombre: ${name.value}\nEmail: ${email.value}\nTeléfono: ${document.getElementById('phone').value || 'No proporcionado'}\nServicio: ${service.options[service.selectedIndex].text}\n\nMensaje:\n${message.value}`
                )}`;
                
                // Solo para demostración - en producción esto sería una petición AJAX
                console.log('Datos del formulario:', {
                    name: name.value,
                    email: email.value,
                    phone: document.getElementById('phone').value,
                    service: service.value,
                    message: message.value
                });
                
            }, 1500);
        }
    });
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    error.style.color = 'var(--danger)';
    error.style.fontSize = '0.875rem';
    error.style.marginTop = '0.5rem';
    
    formGroup.appendChild(error);
    input.style.borderColor = 'var(--danger)';
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(error => error.remove());
    document.querySelectorAll('input, select, textarea').forEach(input => {
        input.style.borderColor = '';
    });
}

function showNotification(message, type) {
    // Crear notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Estilos para la notificación
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-xl);
            padding: var(--space-md);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: var(--space-md);
            max-width: 400px;
            z-index: 3000;
            transform: translateX(100%);
            opacity: 0;
            transition: all 0.3s ease;
        }
        
        .notification.active {
            transform: translateX(0);
            opacity: 1;
        }
        
        .notification-success {
            border-left: 4px solid var(--success);
        }
        
        .notification-error {
            border-left: 4px solid var(--danger);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
        }
        
        .notification-content i {
            font-size: 1.25rem;
        }
        
        .notification-success .notification-content i {
            color: var(--success);
        }
        
        .notification-error .notification-content i {
            color: var(--danger);
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--gray-500);
            cursor: pointer;
            padding: 4px;
            border-radius: var(--radius-sm);
            transition: background 0.3s;
        }
        
        .notification-close:hover {
            background: var(--gray-100);
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Mostrar notificación
    setTimeout(() => {
        notification.classList.add('active');
    }, 10);
    
    // Configurar botón de cerrar
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('active');
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('active');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// ===== NEWSLETTER =====
function initNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const submitBtn = this.querySelector('button');
        
        if (!emailInput.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
            emailInput.style.borderColor = 'var(--danger)';
            return;
        }
        
        // Simular suscripción
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i>';
            emailInput.value = '';
            emailInput.placeholder = '¡Gracias por suscribirte!';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                emailInput.placeholder = 'Tu correo';
            }, 2000);
        }, 1000);
    });
}

// ===== ANIMACIONES AL SCROLL =====
function initScrollAnimations() {
    // Header con scroll
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Animación de elementos al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animar
    document.querySelectorAll('.service-card, .component-card, .feature, .info-card').forEach(el => {
        observer.observe(el);
    });
}

// ===== BOTÓN VOLVER ARRIBA =====
function initBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    
    if (!backToTop) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== FUNCIONES ADICIONALES =====
// Formatear números de teléfono
function formatPhoneNumber(phone) {
    return phone.replace(/(\d{2})(\d{4})(\d{4})/, '$1 $2 $3');
}

// Cargar componentes dinámicamente (ejemplo)
async function loadComponents(category = 'all') {
    // En una implementación real, esto haría una petición a una API
    // Por ahora solo es un ejemplo
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                // Datos de componentes...
            ]);
        }, 500);
    });
}

// Inicializar tooltips
function initTooltips() {
    const tooltips = document.querySelectorAll('[title]');
    
    tooltips.forEach(element => {
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.title;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.position = 'fixed';
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            this.tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltip) {
                this.tooltip.remove();
                this.tooltip = null;
            }
        });
    });
}

// Manejo de cookies (para newsletter)
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// ===== EVENTOS GLOBALES =====
// Cargar imágenes con lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback para navegadores antiguos
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
});

// Prevenir envío de formularios duplicados
document.addEventListener('submit', function(e) {
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    if (submitBtn && submitBtn.disabled) {
        e.preventDefault();
        return false;
    }
    
    if (submitBtn) {
        submitBtn.disabled = true;
        setTimeout(() => {
            submitBtn.disabled = false;
        }, 3000);
    }
});

// Manejar clics en el botón de WhatsApp
document.querySelector('.whatsapp-button')?.addEventListener('click', function(e) {
    if (!this.href.includes('whatsapp')) {
        e.preventDefault();
        const message = encodeURIComponent('Hola WebTry, me interesa conocer más sobre sus servicios.');
        window.open(`https://wa.me/5358329924?text=${message}`, '_blank');
    }
});

// ===== POLYFILLS PARA NAVEGADORES ANTIGUOS =====
// IntersectionObserver polyfill
if (!('IntersectionObserver' in window)) {
    const script = document.createElement('script');
    script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
    document.head.appendChild(script);
}

// Smooth scroll polyfill
if (!('scrollBehavior' in document.documentElement.style)) {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js';
    script.onload = function() {
        smoothscroll.polyfill();
    };
    document.head.appendChild(script);
}