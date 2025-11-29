// ==================== //
// THEME MODULE         //
// ==================== //

const ThemeModule = {
    storageKey: 'uniconnect-theme',
    
    init() {
        this.loadSavedTheme();
        this.bindEvents();
    },
    
    loadSavedTheme() {
        const savedTheme = localStorage.getItem(this.storageKey) || 'dark';
        this.setTheme(savedTheme);
    },
    
    bindEvents() {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggle());
        }
    },
    
    toggle() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    },
    
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.updateIcon(theme);
        localStorage.setItem(this.storageKey, theme);
    },
    
    updateIcon(theme) {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
            }
        }
    },
    
    getTheme() {
        return document.documentElement.getAttribute('data-theme');
    }
};

// Initialize
function initTheme() {
    ThemeModule.init();
}

// Export for global access
window.ThemeModule = ThemeModule;