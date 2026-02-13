// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Close menu when link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary)';
        }
    });
});

// Scroll Animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card, .service-card, .portfolio-item, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Progress bar animation on scroll
const skillBars = document.querySelectorAll('.skill-progress');

window.addEventListener('scroll', () => {
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const width = bar.style.width;
            bar.style.animation = `progress 2s ease forwards`;
        }
    });
});

// Contact button functionality
document.querySelectorAll('.btn-primary, .btn-large').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.textContent.includes('Aloqa') || this.textContent.includes('Hozir')) {
            alert('Salom! Bizga murojaat qilganingiz uchun rahmat. Tez orada biz siz bilan bog\'lanamiz.');
            // You can replace this with a modal or contact form
        } else if (this.textContent.includes('CV')) {
            alert('CV ni yuklab olish. Tez orada biz ushbu xizmatni qo\'shmiz.');
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navMenu.style.display = 'none';
    }
});

// Dark mode toggle (optional)
const darkModeToggle = document.createElement('button');
darkModeToggle.innerHTML = '🌙';
darkModeToggle.style.position = 'fixed';
darkModeToggle.style.bottom = '30px';
darkModeToggle.style.right = '30px';
darkModeToggle.style.width = '50px';
darkModeToggle.style.height = '50px';
darkModeToggle.style.borderRadius = '50%';
darkModeToggle.style.background = 'var(--primary)';
darkModeToggle.style.color = 'white';
darkModeToggle.style.border = 'none';
darkModeToggle.style.cursor = 'pointer';
darkModeToggle.style.zIndex = '999';
darkModeToggle.style.fontSize = '1.5rem';
darkModeToggle.style.transition = 'all 0.3s ease';
darkModeToggle.style.boxShadow = '0 5px 20px rgba(102, 126, 234, 0.4)';

darkModeToggle.addEventListener('mouseover', () => {
    darkModeToggle.style.transform = 'scale(1.1)';
    darkModeToggle.style.boxShadow = '0 8px 30px rgba(102, 126, 234, 0.6)';
});

darkModeToggle.addEventListener('mouseout', () => {
    darkModeToggle.style.transform = 'scale(1)';
    darkModeToggle.style.boxShadow = '0 5px 20px rgba(102, 126, 234, 0.4)';
});

// Dark mode functionality
let isDarkMode = localStorage.getItem('darkMode') === 'true';

const toggleDarkMode = () => {
    isDarkMode = !isDarkMode;
    localStorage.setItem('darkMode', isDarkMode);
    
    if (isDarkMode) {
        document.documentElement.style.setProperty('--dark', '#f7fafc');
        document.documentElement.style.setProperty('--light', '#1a202c');
        document.documentElement.style.setProperty('--text', '#f7fafc');
        document.body.style.background = '#1a202c';
        document.body.style.color = '#f7fafc';
        darkModeToggle.innerHTML = '☀️';
        
        // Update all section backgrounds
        document.querySelectorAll('.about, .portfolio, .services').forEach(section => {
            if (section.style.background === 'rgb(249, 250, 251)') {
                section.style.background = '#2d3748';
            }
        });
        
        document.querySelectorAll('.skills, .hero').forEach(section => {
            if (section.style.background === 'rgb(255, 255, 255)') {
                section.style.background = '#2d3748';
            }
        });
    } else {
        document.documentElement.style.setProperty('--dark', '#1a202c');
        document.documentElement.style.setProperty('--light', '#f7fafc');
        document.documentElement.style.setProperty('--text', '#2d3748');
        document.body.style.background = '#fff';
        document.body.style.color = '#2d3748';
        darkModeToggle.innerHTML = '🌙';
        
        // Reset section backgrounds
        document.querySelectorAll('.about, .portfolio').forEach(section => {
            section.style.background = '#f9fafb';
        });
        
        document.querySelectorAll('.skills, .hero, .services, .cta').forEach(section => {
            section.style.background = '';
        });
    }
};

darkModeToggle.addEventListener('click', toggleDarkMode);
document.body.appendChild(darkModeToggle);

// Initialize dark mode if it was previously enabled
if (isDarkMode) {
    toggleDarkMode();
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Add animation to skill progress bars
const style = document.createElement('style');
style.textContent = `
    @keyframes progress {
        from {
            width: 0 !important;
        }
        to {
            width: inherit !important;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect (optional)
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollPosition = window.pageYOffset;
    hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
});

// Form submission
const newsletter = document.querySelector('.newsletter');
if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = newsletter.querySelector('input');
        if (input.value) {
            alert(`Rahmat! ${input.value} manziliga yangiliklar yuboriladi.`);
            input.value = '';
        }
    });
}

// Add click animation to buttons
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.borderRadius = '50%';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Log loaded message
console.log('Portfolio website loaded successfully! 🚀');
