/* ==================== PREMIUM PORTFOLIO - MAIN APPLICATION ==================== */
/* Professional, elegant, adaptive interface */

// Force scroll to top on reload to prevent animation glitches
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

const API_BASE_URL = 'http://localhost:5000';
let allSkills = [];

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

async function initializeApp() {
    // Fetch dynamic content from API
    await fetchAndRenderData();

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

/* ==================== API INTEGRATION ==================== */

async function fetchAndRenderData() {
    try {
        const [projectsRes, experienceRes, skillsRes, contentRes, aboutCardsRes, educationRes, contactRes] = await Promise.all([
            fetch(`${API_BASE_URL}/api/projects`).catch(() => null),
            fetch(`${API_BASE_URL}/api/experience`).catch(() => null),
            fetch(`${API_BASE_URL}/api/skills`).catch(() => null),
            fetch(`${API_BASE_URL}/api/content`).catch(() => null),
            fetch(`${API_BASE_URL}/api/about_cards`).catch(() => null),
            fetch(`${API_BASE_URL}/api/education`).catch(() => null),
            fetch(`${API_BASE_URL}/api/contact`).catch(() => null)
        ]);

        if (contentRes && contentRes.ok) {
            const contentData = await contentRes.json();
            applyDynamicContent(contentData);
        }
        
        if (projectsRes && projectsRes.ok) {
            const projectsData = await projectsRes.json();
            const featuredProjects = projectsData.filter(p => p.is_featured);
            renderProjects(featuredProjects);
        }
        if (experienceRes && experienceRes.ok) renderExperience(await experienceRes.json());
        if (skillsRes && skillsRes.ok) {
            const skillsData = await skillsRes.json();
            // Flatten skills into a single array for filtering
            allSkills = [];
            for (let category in skillsData) {
                skillsData[category].forEach(s => allSkills.push(s));
            }
            setupSkillFilters();
            renderSkills('All');
        }

        if (aboutCardsRes && aboutCardsRes.ok) {
            renderAbout(await aboutCardsRes.json());
        }

        if (educationRes && educationRes.ok) {
            renderEducation(await educationRes.json());
        }

        if (contactRes && contactRes.ok) {
            renderContact(await contactRes.json());
        }

    } catch (error) {
        console.error('Error fetching API data:', error);
    }
}

function renderContact(contact) {
    if (!contact) return;
    
    const contactContainer = document.querySelector('.contact-card');
    if (!contactContainer) return;
    
    contactContainer.innerHTML = `
        <div class="contact-header">
            <h2 class="contact-title">Let's Connect</h2>
            <p class="contact-tagline">${escapeHTML(contact.tagline) || 'Building digital experiences that matter.'}</p>
        </div>
        
        <div class="contact-grid">
            <div class="contact-item">
                <i class="fas fa-envelope"></i>
                <div class="contact-info">
                    <span>Email</span>
                    <a href="mailto:${escapeHTML(contact.email)}">${escapeHTML(contact.email)}</a>
                </div>
            </div>
            
            <div class="contact-item">
                <i class="fab fa-linkedin"></i>
                <div class="contact-info">
                    <span>LinkedIn</span>
                    <a href="${escapeHTML(contact.linkedin_url)}" target="_blank">View Profile</a>
                </div>
            </div>
            
            <div class="contact-item">
                <i class="fab fa-github"></i>
                <div class="contact-info">
                    <span>GitHub</span>
                    <a href="${escapeHTML(contact.github_url)}" target="_blank">View Portfolio</a>
                </div>
            </div>
            
            <div class="contact-item">
                <i class="fas fa-map-marker-alt"></i>
                <div class="contact-info">
                    <span>Location</span>
                    <p>${escapeHTML(contact.location)}</p>
                </div>
            </div>
        </div>
    `;
}

function applyDynamicContent(content) {
    if (!content) return;

    // 1. Hero Text Updates
    if (content.hero_name) {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) heroTitle.textContent = content.hero_name;
    }
    if (content.hero_role) {
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) heroSubtitle.textContent = content.hero_role;
    }
    if (content.hero_tagline) {
        const heroDesc = document.querySelector('.hero-description');
        if (heroDesc) heroDesc.textContent = content.hero_tagline;
    }

    // New: About Main Title
    if (content.about_main_title) {
        const aboutTitle = document.querySelector('.story-section .section-title');
        if (aboutTitle) aboutTitle.textContent = content.about_main_title;
    }

    // 2. Dynamic Font Injection
    if (content.logo_font_url && content.logo_font_family) {
        // Create link element
        const fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = content.logo_font_url;
        document.head.appendChild(fontLink);

        // Apply style to logo
        const logoText = document.querySelector('.logo-text');
        if (logoText) {
            logoText.style.fontFamily = content.logo_font_family;
            // Ensure font-weight is 700 if specified in previous requirements
            logoText.style.fontWeight = '700';
        }
    }

    // 3. Section Visibility Toggles
    const sections = ['about', 'experience', 'skills', 'projects', 'contact'];
    sections.forEach(sectionId => {
        const key = `show_${sectionId}`;
        const isVisible = content[key] !== 'false'; // Default to true if missing

        if (!isVisible) {
            // Hide the section
            const sectionEl = document.getElementById(sectionId);
            if (sectionEl) {
                sectionEl.style.setProperty('display', 'none', 'important');
            }

            // Hide the navbar link
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (navLink) {
                const navItem = navLink.parentElement;
                if (navItem) {
                    navItem.style.setProperty('display', 'none', 'important');
                }
            }
        }
    });

    // 4. Resume FAB Logic
    if (content.resume_file) {
        const resumeFab = document.getElementById('resume-fab');
        if (resumeFab) {
            const downloadUrl = `${API_BASE_URL}/api/resume/download?t=${new Date().getTime()}`;
            // Use the original filename the admin uploaded, fallback to generic name
            const downloadName = content.resume_original_name || 'Resume.pdf';

            // Store data for the click handler
            resumeFab.dataset.resumeUrl = downloadUrl;
            resumeFab.dataset.resumeName = downloadName;

            // Attach click handler that uses hidden anchor technique
            resumeFab.addEventListener('click', function () {
                const tempLink = document.createElement('a');
                tempLink.href = this.dataset.resumeUrl;
                tempLink.download = this.dataset.resumeName;
                tempLink.style.display = 'none';
                document.body.appendChild(tempLink);
                tempLink.click();
                document.body.removeChild(tempLink);
            });

            resumeFab.style.display = 'flex';
        }
    }
}

function renderProjects(projects) {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid || !projects.length) return;
    
    galleryGrid.innerHTML = '';
    
    projects.forEach(project => {
        const imageUrl = project.image 
            ? (project.image.startsWith('http') ? project.image : `${API_BASE_URL}${project.image}`)
            : null;
        
        const card = document.createElement('div');
        card.className = 'fancy-project-card';
        card.innerHTML = `
            ${(project.github_url || project.project_url) ? `
                <div class="card-flap top-flap">
                    ${project.github_url ? `<a href="${escapeHTML(project.github_url)}" target="_blank" class="project-link"><i class="fab fa-github"></i> Code</a>` : ''}
                    ${project.project_url ? `<a href="${escapeHTML(project.project_url)}" target="_blank" class="project-link"><i class="fas fa-external-link-alt"></i> Live</a>` : ''}
                </div>
            ` : ''}
            
            <div class="card-front">
                ${imageUrl 
                    ? `<img src="${imageUrl}" alt="${escapeHTML(project.title)}">` 
                    : `<h3 class="no-image-text">${escapeHTML(project.title) || 'Project'}</h3>`
                }
            </div>
            
            <div class="card-flap bottom-flap">
                <h4>${escapeHTML(project.title)}</h4>
                <p class="project-tech">${project.technologies ? escapeHTML(project.technologies.join(', ')) : ''}</p>
                <p class="project-desc">${escapeHTML(project.description) || 'No description available.'}</p>
            </div>
        `;

        // Mobile-only click handler: Click to toggle, no scroll triggers
        card.addEventListener('click', function(e) {
            // Don't toggle if clicking a link inside the flap
            if (e.target.closest('.project-link')) return;

            // Mobile only: toggle expanded state
            if (window.innerWidth <= 768) {
                e.preventDefault();
                e.stopPropagation();
                
                const isActive = this.classList.contains('active');
                
                // Close all other open cards first
                document.querySelectorAll('.fancy-project-card').forEach(c => {
                    if (c !== this) c.classList.remove('active');
                });

                // Toggle this card
                if (isActive) {
                    this.classList.remove('active');
                } else {
                    this.classList.add('active');
                }
            }
        });

        galleryGrid.appendChild(card);
    });
}

function renderExperience(data) {
    const timeline = document.querySelector('.moments-timeline');
    if (!timeline) return;
    
    // Work experience only
    const allExp = [...(data.work || [])].sort((a, b) => new Date(b.start_date) - new Date(a.start_date));
    
    if (!allExp.length) return;
    
    timeline.innerHTML = '';
    
    allExp.forEach(exp => {
        timeline.innerHTML += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h3 class="moment-title">${escapeHTML(exp.title)}</h3>
                    <h4 style="color: #C87740; font-size: 0.9rem; margin-bottom: 5px; font-weight: normal;">${escapeHTML(exp.company)} | ${escapeHTML(exp.start_date)} - ${escapeHTML(exp.end_date) || 'Present'}</h4>
                    <p>${escapeHTML(exp.description) || ''}</p>
                </div>
            </div>
        `;
    });
}

function renderEducation(entries) {
    const container = document.getElementById('education-inject-point');
    if (!container || !entries || !entries.length) return;

    let educationHTML = `
    <div class="education-section-wrapper">
        <h2 class="section-title" style="color: #00A19B; margin-bottom: 60px; text-align: center;">Education & Certifications</h2>
        <div class="horizontal-timeline-container">
            <div class="timeline-track">
                <div class="timeline-infinite-line"></div>
    `;

    entries.forEach((edu, index) => {
        const isTop = index % 2 === 0;
        educationHTML += `
            <div class="timeline-segment">
                <div class="segment-half top-half">
                    ${isTop ? `
                    <div class="timeline-card">
                        <p class="edu-duration" style="color: #00A19B; font-size: 0.9rem; margin-bottom: 8px;">${escapeHTML(edu.start_date)} - ${escapeHTML(edu.end_date) || 'Present'}</p>
                        <h3 class="edu-degree" style="color: #fff; margin: 0 0 8px 0; font-size: 1.25rem;">${escapeHTML(edu.degree)}</h3>
                        <p class="edu-institution" style="color: #ccc; font-size: 0.95rem;">${escapeHTML(edu.institution)}</p>
                        ${edu.description ? `<p class="edu-desc" style="color: #aaa; font-size: 0.85rem; margin-top: 15px; line-height: 1.5;">${escapeHTML(edu.description)}</p>` : ''}
                    </div>
                    <div class="timeline-stem"></div>
                    ` : ''}
                </div>

                <div class="timeline-intersection">
                    <div class="timeline-dot"></div>
                </div>

                <div class="segment-half bottom-half">
                    ${!isTop ? `
                    <div class="timeline-stem"></div>
                    <div class="timeline-card">
                        <p class="edu-duration" style="color: #00A19B; font-size: 0.9rem; margin-bottom: 8px;">${escapeHTML(edu.start_date)} - ${escapeHTML(edu.end_date) || 'Present'}</p>
                        <h3 class="edu-degree" style="color: #fff; margin: 0 0 8px 0; font-size: 1.25rem;">${escapeHTML(edu.degree)}</h3>
                        <p class="edu-institution" style="color: #ccc; font-size: 0.95rem;">${escapeHTML(edu.institution)}</p>
                        ${edu.description ? `<p class="edu-desc" style="color: #aaa; font-size: 0.85rem; margin-top: 15px; line-height: 1.5;">${escapeHTML(edu.description)}</p>` : ''}
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
    });

    educationHTML += `</div></div></div>`;
    container.innerHTML = educationHTML;
}

function setupSkillFilters() {
    const filterContainer = document.querySelector('.skill-filters');
    if (!filterContainer) return;

    // Get unique categories
    const categories = [...new Set(allSkills.map(s => s.category))];
    
    // Clear existing (except 'All')
    filterContainer.innerHTML = '<button class="skill-filter-btn active" data-filter="All">All</button>';
    
    categories.forEach(cat => {
        filterContainer.innerHTML += `<button class="skill-filter-btn" data-filter="${escapeHTML(cat)}">${escapeHTML(cat)}</button>`;
    });

    // Add click listeners
    const buttons = filterContainer.querySelectorAll('.skill-filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderSkills(btn.getAttribute('data-filter'));
        });
    });
}

function renderSkills(filter = 'All') {
    try {
        const skillsContainer = document.getElementById('skills-container');
        if (!skillsContainer) return;
        
        skillsContainer.innerHTML = '';
        
        let filteredSkills = [];
        if (filter === 'All') {
            // "All" filter shows ONLY featured skills
            filteredSkills = allSkills.filter(s => s.is_featured);
        } else {
            // Specific category filter shows ALL skills in that category
            filteredSkills = allSkills.filter(s => s.category === filter);
        }

        if (filteredSkills.length === 0) {
            skillsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; opacity: 0.5; padding: 40px;">No skills found for this selection.</p>';
            return;
        }

        filteredSkills.forEach(skill => {
            let iconHtml = '';
            if (skill.icon && (skill.icon.includes('fa-') || skill.icon.includes('fas'))) {
                iconHtml = `<i class="${skill.icon}"></i>`;
            } else {
                iconHtml = `<span class="skill-icon-display">${skill.icon || '🚀'}</span>`;
            }

            skillsContainer.innerHTML += `
                <div class="quality-card">
                    <div class="quality-icon">
                        ${iconHtml}
                    </div>
                    <h3 class="quality-title">${escapeHTML(skill.name)}</h3>
                    <div class="quality-metrics">
                        <div class="metric-item">
                            <span class="metric-label">${escapeHTML(skill.category)}</span>
                            <span class="metric-value">${escapeHTML(String(skill.proficiency))}%</span>
                            <div class="metric-bar">
                                <div class="metric-progress" style="width: ${escapeHTML(String(skill.proficiency))}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error rendering skills:', error);
    }
}

function renderAbout(cards) {
    const grid = document.querySelector('.story-grid');
    if (!grid || !cards) return;
    
    grid.innerHTML = cards.map(card => `
        <div class="story-card">
            <div class="story-card-header">${escapeHTML(card.heading)}</div>
            <p class="story-text">${escapeHTML(card.description)}</p>
        </div>
    `).join('');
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
        
        // Toggle Icon
        const icon = hamburger.querySelector('i');
        if (hamburger.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
            icon.style.transform = 'rotate(90deg)';
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
            icon.style.transform = 'rotate(0deg)';
        }
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            
            // Reset Icon
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
            icon.style.transform = 'rotate(0deg)';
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
    // Default is light (colorful)
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeToggle.innerHTML = isDark ? 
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

    // Contact form submission
    const contactForm = document.getElementById('portfolioContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.innerHTML;
            
            // Disable button and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            try {
                const response = await fetch(`${API_BASE_URL}/api/messages`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    showFrontendToast('Message sent successfully!');
                    contactForm.reset();
                } else {
                    alert(result.error || 'Failed to send message. Please try again.');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('Something went wrong. Please check your connection and try again.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        });
    }
}

function showFrontendToast(message) {
    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    // Adding a little checkmark icon using SVG
    toast.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00FFCC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> <span>${escapeHTML(message)}</span>`;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500); // Wait for slide-out animation to finish
    }, 3000);
}
