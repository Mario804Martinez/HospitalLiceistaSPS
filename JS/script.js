
console.log("Hospital Liceísta SPS cargado correctamente.");

// Función para marcar el enlace activo en la navegación
document.addEventListener('DOMContentLoaded', function() {
    // Obtener la URL actual
    const currentLocation = window.location.href;
    
    // Obtener todos los enlaces de navegación
    const navLinks = document.querySelectorAll('nav a');
    
    // Recorrer los enlaces y verificar si coinciden con la URL actual
    navLinks.forEach(link => {
        if (link.href === currentLocation) {
            link.classList.add('active');
        }
    });
    
    // Inicializar contador para estadísticas
    initializeStats();
    
    // Inicializar formularios si existen
    initializeForms();
    
    // Inicializar efectos de animación para elementos con clase 'animate'
    initializeAnimations();
    
    // Inicializar carrusel si existe
    initializeCarousel();
});

// Función para inicializar estadísticas
function initializeStats() {
    const statsElements = document.querySelectorAll('.stat-number');
    
    if (statsElements.length > 0) {
        statsElements.forEach(stat => {
            const targetValue = parseInt(stat.getAttribute('data-target'));
            let currentValue = 0;
            const increment = targetValue / 100;
            const duration = 2000; // 2 segundos
            const interval = duration / 100;
            
            const counter = setInterval(() => {
                currentValue += increment;
                stat.textContent = Math.floor(currentValue);
                
                if (currentValue >= targetValue) {
                    stat.textContent = targetValue;
                    clearInterval(counter);
                }
            }, interval);
        });
    }
}

// Función para inicializar formularios
function initializeForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            // Validar formulario
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            if (isValid) {
                // Simulación de envío de formulario
                const submitButton = form.querySelector('[type="submit"]');
                const originalText = submitButton.textContent;
                
                submitButton.disabled = true;
                submitButton.textContent = 'Enviando...';
                
                setTimeout(() => {
                    // Mostrar mensaje de éxito
                    const successMessage = document.createElement('div');
                    successMessage.className = 'alert alert-success';
                    successMessage.textContent = 'Formulario enviado correctamente. Nos pondremos en contacto pronto.';
                    
                    form.reset();
                    form.parentNode.insertBefore(successMessage, form);
                    
                    submitButton.disabled = false;
                    submitButton.textContent = originalText;
                    
                    // Eliminar mensaje después de 5 segundos
                    setTimeout(() => {
                        successMessage.remove();
                    }, 5000);
                }, 1500);
            }
        });
    });
}

// Función para inicializar animaciones
function initializeAnimations() {
    const animatedElements = document.querySelectorAll('.animate');
    
    if (animatedElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }
}

// Función para inicializar carrusel
function initializeCarousel() {
    const carousel = document.querySelector('.carousel');
    
    if (carousel) {
        const carouselItems = carousel.querySelectorAll('.carousel-item');
        const totalItems = carouselItems.length;
        let currentIndex = 0;
        
        // Crear indicadores
        const indicators = document.createElement('div');
        indicators.className = 'carousel-indicators';
        
        for (let i = 0; i < totalItems; i++) {
            const indicator = document.createElement('span');
            indicator.className = i === 0 ? 'active' : '';
            indicator.addEventListener('click', () => {
                goToSlide(i);
            });
            indicators.appendChild(indicator);
        }
        
        carousel.appendChild(indicators);
        
        // Crear controles
        const prevButton = document.createElement('button');
        prevButton.className = 'carousel-control prev';
        prevButton.innerHTML = '&#10094;';
        prevButton.addEventListener('click', () => {
            goToSlide(currentIndex - 1);
        });
        
        const nextButton = document.createElement('button');
        nextButton.className = 'carousel-control next';
        nextButton.innerHTML = '&#10095;';
        nextButton.addEventListener('click', () => {
            goToSlide(currentIndex + 1);
        });
        
        carousel.appendChild(prevButton);
        carousel.appendChild(nextButton);
        
        // Función para ir a una diapositiva específica
        function goToSlide(index) {
            // Manejar índices circulares
            if (index < 0) {
                index = totalItems - 1;
            } else if (index >= totalItems) {
                index = 0;
            }
            
            // Actualizar clases
            carouselItems.forEach(item => item.classList.remove('active'));
            carouselItems[index].classList.add('active');
            
            // Actualizar indicadores
            const allIndicators = indicators.querySelectorAll('span');
            allIndicators.forEach(ind => ind.classList.remove('active'));
            allIndicators[index].classList.add('active');
            
            currentIndex = index;
        }
        
        // Iniciar rotación automática
        let interval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000);
        
        // Detener rotación al pasar el mouse
        carousel.addEventListener('mouseenter', () => {
            clearInterval(interval);
        });
        
        // Reanudar rotación al quitar el mouse
        carousel.addEventListener('mouseleave', () => {
            interval = setInterval(() => {
                goToSlide(currentIndex + 1);
            }, 5000);
        });
    }
}

// Función para mostrar/ocultar el botón de volver arriba
window.addEventListener('scroll', function() {
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    if (scrollToTopBtn) {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    }
});

// Función para volver arriba suavemente
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}