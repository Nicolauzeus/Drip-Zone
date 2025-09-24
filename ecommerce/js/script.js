/**
 * DRIP ZONE - ECOMMERCE DE MODA
 * Arquivo principal de JavaScript
 * Responsável por interatividade, animações e funcionalidades
 */

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    initDripZone();
});

/**
 * Função de inicialização principal
 * Organiza todas as inicializações de componentes
 */
function initDripZone() {
    // Inicializa componentes
    initMobileMenu();
    initProductInteractions();
    initScrollEffects();
    initAnimations();
    initNewsletterForm();
    initImageLoading();
    
    console.log('DRIP ZONE - Ecommerce inicializado com sucesso!');
}

/**
 * Menu Mobile - Toggle e funcionalidades
 */
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navOverlay = document.createElement('div');
    navOverlay.className = 'nav-overlay';
    document.body.appendChild(navOverlay);
    
    // Toggle do menu mobile
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            navOverlay.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
            
            // Anima as barras do toggle (hamburger para X)
            this.classList.toggle('active');
        });
    }
    
    // Fechar menu ao clicar no overlay
    navOverlay.addEventListener('click', function() {
        mainNav.classList.remove('active');
        this.classList.remove('active');
        document.body.classList.remove('no-scroll');
        mobileMenuToggle.classList.remove('active');
    });
    
    // Dropdowns no menu mobile
    const navItemsWithDropdown = document.querySelectorAll('.nav-item-has-dropdown');
    
    navItemsWithDropdown.forEach(item => {
        const link = item.querySelector('.nav-link');
        
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                item.classList.toggle('active');
                
                const dropdown = item.querySelector('.dropdown-menu');
                if (dropdown) {
                    dropdown.classList.toggle('active');
                }
            }
        });
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link:not(.nav-item-has-dropdown .nav-link)');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('active');
                navOverlay.classList.remove('active');
                document.body.classList.remove('no-scroll');
                mobileMenuToggle.classList.remove('active');
            }
        });
    });
}

/**
 * Interações com produtos - Favoritos, carrinho, visualização rápida
 */
function initProductInteractions() {
    // Botões de favorito
    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    
    wishlistButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            
            if (this.classList.contains('active')) {
                icon.classList.remove('far', 'fa-heart');
                icon.classList.add('fas', 'fa-heart');
                showNotification('Produto adicionado aos favoritos!', 'success');
                
                // Atualizar contador de favoritos
                updateWishlistCounter(1);
            } else {
                icon.classList.remove('fas', 'fa-heart');
                icon.classList.add('far', 'fa-heart');
                showNotification('Produto removido dos favoritos!', 'info');
                
                // Atualizar contador de favoritos
                updateWishlistCounter(-1);
            }
            
            // Efeito de animação
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
        });
    });
    
    // Botões de adicionar ao carrinho
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Efeito de animação
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 300);
            
            // Simular adição ao carrinho
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            
            showNotification(`${productTitle} adicionado ao carrinho!`, 'success');
            
            // Atualizar contador do carrinho
            updateCartCounter(1);
            
            // Animação de adição ao carrinho
            animateAddToCart(this);
        });
    });
    
    // Botões de visualização rápida
    const quickViewButtons = document.querySelectorAll('.quick-view-btn');
    
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productImage = productCard.querySelector('.product-image img').src;
            const productTitle = productCard.querySelector('.product-title').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            
            // Aqui você pode implementar um modal de visualização rápida
            showQuickViewModal(productImage, productTitle, productPrice);
        });
    });
}

/**
 * Efeitos de scroll - Header fixo, animações ao scroll
 */
function initScrollEffects() {
    const header = document.getElementById('header');
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    document.body.appendChild(scrollIndicator);
    
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Header fixo com efeito de sombra
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Esconder/mostrar header no scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scroll para baixo
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll para cima
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        
        // Indicador de progresso de scroll
        const winHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;
        scrollIndicator.style.width = scrollPercent + '%';
        
        // Animações ao scroll
        animateOnScroll();
    });
}

/**
 * Animações ao rolar a página
 */
function animateOnScroll() {
    const animatedElements = document.querySelectorAll('.category-card, .product-card, .luxury-content');
    
    animatedElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('fade-in');
        }
    });
}

/**
 * Inicializa animações na página
 */
function initAnimations() {
    // Anima elementos com atraso
    const categoryCards = document.querySelectorAll('.category-card');
    const productCards = document.querySelectorAll('.product-card');
    
    categoryCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Efeito de digitação no hero (opcional)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        typewriterEffect(heroTitle, heroTitle.textContent, 100);
    }
}

/**
 * Efeito de máquina de escrever para textos
 */
function typewriterEffect(element, text, speed) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    // Inicia o efeito quando o elemento estiver visível
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            type();
            observer.unobserve(element);
        }
    });
    
    observer.observe(element);
}

/**
 * Formulário de newsletter
 */
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (validateEmail(email)) {
                // Simular envio do formulário
                showNotification('Obrigado por se inscrever na nossa newsletter!', 'success');
                emailInput.value = '';
                
                // Aqui você faria a requisição AJAX para o backend
                // submitNewsletter(email);
            } else {
                showNotification('Por favor, insira um e-mail válido.', 'error');
                emailInput.focus();
            }
        });
    }
}

/**
 * Validação de e-mail
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Carregamento otimizado de imagens
 */
function initImageLoading() {
    // Lazy loading para imagens
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('image-loading');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback para navegadores sem suporte a IntersectionObserver
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('image-loading');
        });
    }
}

/**
 * Atualiza contador de favoritos
 */
function updateWishlistCounter(change) {
    const wishlistBadge = document.querySelector('.user-action-btn:nth-child(2) .badge');
    if (wishlistBadge) {
        let currentCount = parseInt(wishlistBadge.textContent) || 0;
        currentCount += change;
        wishlistBadge.textContent = currentCount > 0 ? currentCount : '';
        
        // Animação no badge
        wishlistBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            wishlistBadge.style.transform = 'scale(1)';
        }, 300);
    }
}

/**
 * Atualiza contador do carrinho
 */
function updateCartCounter(change) {
    const cartBadge = document.querySelector('.user-action-btn:nth-child(3) .badge');
    if (cartBadge) {
        let currentCount = parseInt(cartBadge.textContent) || 0;
        currentCount += change;
        cartBadge.textContent = currentCount > 0 ? currentCount : '';
        
        // Animação no badge
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 300);
    }
}

/**
 * Mostra notificações para o usuário
 */
function showNotification(message, type = 'info') {
    // Remove notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Cria nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#f44336' : type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Botão de fechar
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Remove automaticamente após 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

/**
 * Animação de adição ao carrinho
 */
function animateAddToCart(button) {
    const buttonRect = button.getBoundingClientRect();
    const cartIcon = document.querySelector('.user-action-btn:nth-child(3)');
    
    // Cria elemento de animação
    const animationElement = document.createElement('div');
    animationElement.style.cssText = `
        position: fixed;
        top: ${buttonRect.top}px;
        left: ${buttonRect.left}px;
        width: 20px;
        height: 20px;
        background: var(--secondary-color);
        border-radius: 50%;
        z-index: 1000;
        pointer-events: none;
    `;
    
    document.body.appendChild(animationElement);
    
    // Animação
    const cartRect = cartIcon.getBoundingClientRect();
    const animation = animationElement.animate([
        {
            top: `${buttonRect.top}px`,
            left: `${buttonRect.left}px`,
            opacity: 1,
            transform: 'scale(1)'
        },
        {
            top: `${cartRect.top}px`,
            left: `${cartRect.left}px`,
            opacity: 0,
            transform: 'scale(0.5)'
        }
    ], {
        duration: 800,
        easing: 'cubic-bezier(0.65, 0, 0.35, 1)'
    });
    
    animation.onfinish = () => {
        animationElement.remove();
    };
}

/**
 * Modal de visualização rápida (simulação)
 */
function showQuickViewModal(image, title, price) {
    // Aqui você implementaria um modal completo
    // Por enquanto, apenas uma notificação
    showNotification(`Visualização rápida: ${title} - ${price}`, 'info');
}

/**
 * Previne scroll quando o menu mobile está aberto
 */
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona classe no body quando menu mobile está aberto
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                const body = mutation.target;
                if (body.classList.contains('no-scroll')) {
                    body.style.overflow = 'hidden';
                } else {
                    body.style.overflow = '';
                }
            }
        });
    });
    
    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
    });
});

// Exporta funções para uso global (se necessário)
window.DripZone = {
    init: initDripZone,
    showNotification: showNotification,
    updateCartCounter: updateCartCounter,
    updateWishlistCounter: updateWishlistCounter
};
