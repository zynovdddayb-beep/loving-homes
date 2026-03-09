// Theme Switching
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

themeToggle?.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
});

// Scroll Effects
const header = document.querySelector('header');
const backToTop = document.getElementById('backToTop');
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    
    // Header class
    if (scrolled > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Back to top visibility
    if (scrolled > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
    
    // Scroll progress
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrolled / windowHeight) * 100;
    scrollProgress.style.width = scrollPercentage + '%';
});

backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Modal Logic
const openQuote = document.getElementById('openQuote');
const quoteModal = document.getElementById('quoteModal');
const closeModal = document.getElementById('closeModal');

openQuote?.addEventListener('click', (e) => {
    e.preventDefault();
    quoteModal.classList.add('active');
});

closeModal?.addEventListener('click', () => {
    quoteModal.classList.remove('active');
});

quoteModal?.addEventListener('click', (e) => {
    if (e.target === quoteModal) {
        quoteModal.classList.remove('active');
    }
});

// Handle Quote Form
const quoteForm = document.getElementById('quoteForm');
quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('تم استلام طلبك بنجاح! سنتواصل معك قريباً.');
    quoteModal.classList.remove('active');
});

// Stat Counters Animation
const stats = document.querySelectorAll('.stat-item h2');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const countTo = parseInt(target.textContent.replace(/\D/g, ''));
            let count = 0;
            const duration = 2000;
            const increment = countTo / (duration / 16);
            
            const updateCount = () => {
                count += increment;
                if (count < countTo) {
                    target.textContent = (target.textContent.includes('+') ? '+' : '') + Math.floor(count) + (target.textContent.includes('%') ? '%' : '');
                    requestAnimationFrame(updateCount);
                } else {
                    target.textContent = (target.textContent.includes('+') ? '+' : '') + countTo + (target.textContent.includes('%') ? '%' : '');
                }
            };
            updateCount();
            statsObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

stats.forEach(stat => statsObserver.observe(stat));

// Existing Reveal Animations on Scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .grid > div, .faq-item, .blog-card').forEach(el => {
    el.style.opacity = '0';
    el.classList.add('reveal-item');
    observer.observe(el);
});

// Add animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .reveal-item {
        transition: opacity 0.8s ease, transform 0.8s ease;
        transform: translateY(30px);
    }
    .reveal-item.animate {
        opacity: 1 !important;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);