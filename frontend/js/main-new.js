/* ==================== PREMIUM PORTFOLIO - MAIN APPLICATION ==================== */
/* Professional, elegant, adaptive interface */

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

async function initializeApp() {
    // Hide loading screen
    await new Promise(resolve => setTimeout(resolve, 600));
    hideLoadingScreen();
    
    // Setup navbar with adaptive features
    setupAdaptiveNavbar();
    setupNavigation();
    setupThemeToggle();
    setupHamburgerMenu();
    setupSmoothScroll();
    
    // Initialize animations
    initializeScrollAnimations();
}

/* ==================== LOADING SCREEN ==================== */

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 600);
    }
}

/* ==================== ADAPTIVE NAVBAR SYSTEM ==================== */

function setupAdaptiveNavbar() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[data-color-bg]');
    
    function updateNavbarForSection() {
        let currentBg = '#F5F6F7';
        let currentAccent = '#2F2F33';
        let currentSection = 'hero';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 100) {
                currentBg = section.getAttribute('data-color-bg') || '#F5F6F7';
                currentAccent = section.getAttribute('data-color-accent') || '#2F2F33';
                currentSection = section.id;
            }
        });
        
        // Update navbar background with adaptive color
        updateNavbarColors(navbar, currentBg, currentAccent);
    }
    
    window.addEventListener('scroll', updateNavbarForSection);
    updateNavbarForSection(); // Initial call
}

function updateNavbarColors(navbar, bgColor, accentColor) {
    // Parse the background color to determine if it's light or dark
    const isLightBg = isLightColor(bgColor);
    
    // Set CSS variables for navbar
    const rgbaColor = hexToRgba(bgColor, 0.5); // Semi-transparent
    
    navbar.style.setProperty('--navbar-bg', `${rgbaColor}`);
    
    // Determine text color based on background brightness
    if (isLightBg) {
        navbar.classList.remove('navbar-light-text');
        navbar.classList.add('navbar-dark-text');
        navbar.style.setProperty('--text-color', '#2f2f33');
        navbar.style.setProperty('--navbar-border', 'rgba(0, 0, 0, 0.08)');
    } else {
        navbar.classList.remove('navbar-dark-text');
        navbar.classList.add('navbar-light-text');
        navbar.style.setProperty('--text-color', '#f5f6f7');
        navbar.style.setProperty('--navbar-border', 'rgba(255, 255, 255, 0.1)');
    }
    
    navbar.classList.add('adaptive-bg');
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function isLightColor(hex) {
    // Convert hex to RGB and calculate perceived brightness
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    
    // Calculate luminance using standard formula
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    // Light if luminance > 0.5
    return luminance > 0.5;
}

/* ==================== NAVIGATION ==================== */

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop - 100) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==================== HAMBURGER MENU ==================== */

function setupHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!hamburger) return;
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

/* ==================== SMOOTH SCROLL ==================== */

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}

/* ==================== THEME TOGGLE ==================== */

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    // Set initial theme
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        themeToggle.innerHTML = isLight ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
    });
}

/* ==================== SCROLL ANIMATIONS ==================== */

function initializeScrollAnimations() {
    if (window.initGSAPAnimations) {
        window.initGSAPAnimations();
    }
}

/* ==================== HOVER EFFECTS ==================== */

document.addEventListener('DOMContentLoaded', function() {
    setupCardHoverEffects();
});

function setupCardHoverEffects() {
    // Story cards
    document.querySelectorAll('.story-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (gsap) {
                gsap.to(card, {
                    y: -8,
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08)',
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
        });
        card.addEventListener('mouseleave', () => {
            if (gsap) {
                gsap.to(card, {
                    y: 0,
                    boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
        });
    });
    
    // Quality cards
    document.querySelectorAll('.quality-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (gsap) {
                gsap.to(card, {
                    y: -8,
                    boxShadow: '0 20px 40px rgba(39, 24, 126, 0.1)',
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
        });
        card.addEventListener('mouseleave', () => {
            if (gsap) {
                gsap.to(card, {
                    y: 0,
                    boxShadow: '0 0 0 rgba(0, 0, 0, 0)',
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
        });
    });
}
