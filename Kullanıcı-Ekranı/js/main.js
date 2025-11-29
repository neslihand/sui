// ==================== //
// MAIN APPLICATION     //
// ==================== //

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // Initialize all modules
    initLoadingScreen();
    initParticles();
    initTheme();
    initLanguage();
    initAnimations();
    initSearch();
    initNavigation();
    loadComponents();
}

// Loading Screen
function initLoadingScreen() {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loadingScreen');
            if (loadingScreen) {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }
        }, 2500);
    });
}

// Animations
function initAnimations() {
    const cards = document.querySelectorAll('.stat-card, .event-card, .club-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Search
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    
    if (searchInput) {
        searchInput.addEventListener('input', debounce((e) => {
            const query = e.target.value;
            if (query.length > 2) {
                performSearch(query);
            }
        }, 300));
    }
}

function performSearch(query) {
    console.log('Searching for:', query);
    // API call would go here
}

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active from all
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active to clicked
            this.classList.add('active');
        });
        
        // Hover effects
        item.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateX(8px)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateX(0)';
            }
        });
    });
}

// Load Components (for modular HTML)
async function loadComponents() {
    const components = [
        { id: 'sidebar-container', path: 'components/sidebar.html' },
        { id: 'header-container', path: 'components/header.html' },
        { id: 'welcome-banner', path: 'components/sections/welcome-banner.html' },
        { id: 'stats-grid', path: 'components/sections/stats-grid.html' },
        { id: 'quick-actions', path: 'components/sections/quick-actions.html' },
        { id: 'events-section', path: 'components/sections/events-section.html' },
        { id: 'clubs-section', path: 'components/sections/clubs-section.html' }
    ];
    
    for (const component of components) {
        const element = document.getElementById(component.id);
        if (element) {
            try {
                const response = await fetch(component.path);
                if (response.ok) {
                    element.innerHTML = await response.text();
                }
            } catch (error) {
                console.warn(`Component not found: ${component.path}`);
            }
        }
    }
    
    // Re-init after components loaded
    initAnimations();
    initNavigation();
}

// Utility: Debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });// Mobile Menu Toggle
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}
}