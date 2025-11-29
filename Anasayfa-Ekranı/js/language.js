// Language Management
class LanguageManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupLanguageDropdown();
        this.applySavedLanguage();
    }
    
    setupLanguageDropdown() {
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.language-selector')) {
                this.closeLanguageDropdown();
            }
        });
    }
    
    changeLanguage(lang) {
        document.documentElement.setAttribute('data-language', lang);
        localStorage.setItem('uniconnect-language', lang);
        
        // Update active option in dropdown
        document.querySelectorAll('.language-option').forEach(option => {
            option.classList.remove('active');
        });
        
        const activeOption = document.querySelector(`.language-option[onclick*="${lang}"]`);
        if (activeOption) {
            activeOption.classList.add('active');
        }
        
        // Update language button text
        const btn = document.querySelector('.language-btn');
        if (btn) {
            const flag = lang === 'tr' ? '🇹🇷' : lang === 'en' ? '🇺🇸' : '🇩🇪';
            const text = lang === 'tr' ? 'Türkçe' : lang === 'en' ? 'English' : 'Deutsch';
            btn.innerHTML = `${flag} ${text} <i class="fas fa-chevron-down"></i>`;
        }
        
        this.closeLanguageDropdown();
    }
    
    toggleLanguageDropdown() {
        const dropdown = document.getElementById('languageDropdown');
        if (dropdown) {
            dropdown.classList.toggle('show');
        }
    }
    
    closeLanguageDropdown() {
        const dropdown = document.getElementById('languageDropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
    }
    
    applySavedLanguage() {
        const savedLang = localStorage.getItem('uniconnect-language') || 'tr';
        this.changeLanguage(savedLang);
    }
}

// Global functions for HTML onclick
function toggleLanguageDropdown() {
    if (window.languageManager) {
        window.languageManager.toggleLanguageDropdown();
    }
}

function changeLanguage(lang) {
    if (window.languageManager) {
        window.languageManager.changeLanguage(lang);
    }
}

// Initialize Language Manager
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
});