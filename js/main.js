// ============ SMOOTH SCROLLING & NAVIGATION ============
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                document.getElementById('navMenu')?.classList.remove('active');
                document.getElementById('hamburger')?.classList.remove('active');
            }
        });
    });

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu?.classList.toggle('active');
        });
    }

    // Close menu when clicking on nav link
    navMenu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    // Sticky navbar
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
        lastScrollTop = scrollTop;
    });

    // Add scrolled styles to CSS dynamically
    const navbarStyle = document.createElement('style');
    navbarStyle.textContent = `
        .navbar.scrolled {
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
        }
    `;
    document.head.appendChild(navbarStyle);
});

// ============ SCROLL ANIMATIONS ============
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

// Add animation to elements
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .featured-card, .location-card, .contact-info {
        opacity: 0;
    }
`;
document.head.appendChild(style);

// Observe elements for animation
document.querySelectorAll('.featured-card, .location-card, .contact-info, .feature').forEach(el => {
    observer.observe(el);
});

// ============ PERFORMANCE OPTIMIZATION ============
// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============ PWA SUPPORT ============
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}

// ============ ANALYTICS TRACKING ============
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // Send to analytics service
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
}

// Track booking modal opens
document.getElementById('heroBookBtn')?.addEventListener('click', () => {
    trackEvent('booking_modal_open', { source: 'hero' });
});

document.getElementById('bookingBtnNav')?.addEventListener('click', () => {
    trackEvent('booking_modal_open', { source: 'navbar' });
});

// ============ FORM INPUT HELPERS ============
// Set minimum date to today
const dateInput = document.getElementById('bookingDate');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Format phone number input
const phoneInput = document.getElementById('bookingPhone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            e.target.value = value;
        }
    });
}