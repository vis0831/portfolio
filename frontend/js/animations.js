/* ==================== PREMIUM PROFESSIONAL ANIMATIONS ==================== */
/* Elegant, refined, sophisticated motion design */

gsap.registerPlugin(ScrollTrigger);

// Initialize all animations
window.initGSAPAnimations = function() {
    setupAllAnimations();
    
    // Refresh ScrollTrigger after DOM is fully populated
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 100);
};

function setupAllAnimations() {
    initHeroAnimations();
    initStoryAnimations();
    initMomentsAnimations();
    initHighlightsAnimations();
    initGalleryAnimations();
    initMessageAnimations();
    initClosingAnimations();
    initScrollParallax();
}

/* ==================== HERO ANIMATIONS ==================== */

function initHeroAnimations() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDescription = document.querySelector('.hero-description');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (!heroTitle) return;
    
    // Title fade in with subtle movement
    gsap.from(heroTitle, {
        duration: 1,
        opacity: 0,
        y: 20,
        ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    // Subtitle fade in
    gsap.from(heroSubtitle, {
        duration: 0.8,
        opacity: 0,
        y: 15,
        delay: 0.2,
        ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    // Description fade in
    gsap.from(heroDescription, {
        duration: 0.8,
        opacity: 0,
        y: 15,
        delay: 0.4,
        ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    // Scroll indicator subtle animation
    if (scrollIndicator) {
        gsap.to(scrollIndicator, {
            y: 8,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 1
        });
    }
}

/* ==================== STORY ANIMATIONS ==================== */

function initStoryAnimations() {
    const storyCards = document.querySelectorAll('.story-card');
    
    storyCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 75%',
                end: 'top 50%',
                scrub: 1,
                markers: false
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            delay: index * 0.08
        });
    });
}

/* ==================== MOMENTS TIMELINE ANIMATIONS ==================== */

function initMomentsAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                end: 'top 50%',
                scrub: 1
            },
            opacity: 0,
            x: index % 2 === 0 ? -40 : 40,
            duration: 0.8,
            ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        const dot = item.querySelector('.timeline-dot');
        if (dot) {
            gsap.from(dot, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 80%',
                    end: 'top 55%',
                    scrub: 1
                },
                scale: 0,
                duration: 0.6,
                ease: 'back.out'
            });
        }
    });
}

/* ==================== HIGHLIGHTS ANIMATIONS ==================== */

function initHighlightsAnimations() {
    const qualityCards = document.querySelectorAll('.quality-card');
    
    gsap.from(qualityCards, {
        scrollTrigger: {
            trigger: '.qualities-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.8,
        ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
}

/* ==================== GALLERY ANIMATIONS ==================== */

function initGalleryAnimations() {
    // COMPLETELY DISABLED FOR MOBILE - Project cards now use click-only interaction
    if (window.innerWidth <= 768) {
        // No scroll-based animations for project cards on mobile
        return;
    }
    
    // Desktop-only: Scroll-based animations for gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 75%',
                end: 'top 50%',
                scrub: 1
            },
            opacity: 0,
            scale: 0.95,
            duration: 0.8,
            ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            delay: index * 0.05
        });
    });
}

/* ==================== MESSAGE ANIMATIONS ==================== */

function initMessageAnimations() {
    const letterParagraphs = document.querySelectorAll('.letter-paragraph');
    
    letterParagraphs.forEach((para, index) => {
        gsap.from(para, {
            scrollTrigger: {
                trigger: '.letter-wrapper',
                start: 'top 65%',
                end: 'top 25%',
                scrub: 1
            },
            opacity: 0,
            y: 25,
            duration: 0.8,
            delay: index * 0.08,
            ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
    });
    
    // Signature animations
    const signatures = document.querySelectorAll('.signature, .signature-name');
    signatures.forEach((sig, index) => {
        gsap.from(sig, {
            scrollTrigger: {
                trigger: '.letter-wrapper',
                start: 'top 50%',
                end: 'top 20%',
                scrub: 1
            },
            opacity: 0,
            y: 15,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
    });
}

/* ==================== CLOSING ANIMATIONS ==================== */

function initClosingAnimations() {
    const closingTitle = document.querySelector('.closing-title');
    const closingSubtitle = document.querySelector('.closing-subtitle');
    
    if (closingTitle) {
        gsap.from(closingTitle, {
            scrollTrigger: {
                trigger: '.closing-section',
                start: 'top 65%',
                end: 'top 35%',
                scrub: 1
            },
            opacity: 0,
            scale: 0.95,
            y: 20,
            duration: 0.8,
            ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
    }
    
    if (closingSubtitle) {
        gsap.from(closingSubtitle, {
            scrollTrigger: {
                trigger: '.closing-section',
                start: 'top 60%',
                end: 'top 30%',
                scrub: 1
            },
            opacity: 0,
            y: 15,
            duration: 0.8,
            delay: 0.1,
            ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
    }
}

/* ==================== SUBTLE PARALLAX EFFECTS ==================== */

function initScrollParallax() {
    // Section background parallax - subtle
    gsap.to('.hero-bg', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: -40,
        opacity: 0.95,
        ease: 'none'
    });
    
    gsap.to('.story-bg', {
        scrollTrigger: {
            trigger: '.story-section',
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: 1
        },
        y: 30,
        opacity: 0.98,
        ease: 'none'
    });
    
    gsap.to('.moments-bg', {
        scrollTrigger: {
            trigger: '.moments-section',
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: 1
        },
        y: 30,
        opacity: 0.98,
        ease: 'none'
    });
    
    gsap.to('.highlights-bg', {
        scrollTrigger: {
            trigger: '.highlights-section',
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: 1
        },
        y: 30,
        opacity: 0.98,
        ease: 'none'
    });
    
    gsap.to('.gallery-bg', {
        scrollTrigger: {
            trigger: '.gallery-section',
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: 1
        },
        y: 30,
        opacity: 0.98,
        ease: 'none'
    });
    
    gsap.to('.message-bg', {
        scrollTrigger: {
            trigger: '.message-section',
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: 1
        },
        y: 30,
        opacity: 0.98,
        ease: 'none'
    });
}

/* ==================== SCROLL SECTIONS HANDLER ==================== */

// Listen for scroll and update active section
window.addEventListener('scroll', () => {
    ScrollTrigger.update();
});

/* Performance optimization */
gsap.config({ 
    autoSleep: 60, 
    force3D: true,
    nullTargetWarn: false
});

/* Re-initialize on window resize */
window.addEventListener('resize', () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.refresh());
});

/* Removed auto-initialization. Called manually from main.js after APIs load. */
