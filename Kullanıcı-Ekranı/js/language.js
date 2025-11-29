// ==================== //
// LANGUAGE MODULE      //
// ==================== //

const LanguageModule = {
    storageKey: 'uniconnect-language',
    supportedLanguages: ['tr', 'en', 'de'],
    
    init() {
        this.loadSavedLanguage();
        this.bindEvents();
    },
    
    loadSavedLanguage() {
        const savedLang = localStorage.getItem(this.storageKey) || 'tr';
        this.setLanguage(savedLang);
    },
    
    bindEvents() {
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.language-selector')) {
                this.closeDropdown();
            }
        });
    },
    
    toggleDropdown() {
        const dropdown = document.getElementById('languageDropdown');
        if (dropdown) {
            dropdown.classList.toggle('show');
        }
    },
    
    closeDropdown() {
        const dropdown = document.getElementById('languageDropdown');
        if (dropdown) {
            dropdown.classList.remove('show');
        }
    },
    
    setLanguage(lang) {
        if (!this.supportedLanguages.includes(lang)) {
            console.warn(`Language '${lang}' not supported`);
            return;
        }
        
        // HTML'e data attribute ekle
        document.documentElement.setAttribute('data-language', lang);
        
        // Dropdown'daki active state'i güncelle
        this.updateActiveState(lang);
        
        // LocalStorage'a kaydet
        localStorage.setItem(this.storageKey, lang);
        
        console.log('Language changed to:', lang); // Debug için
    },
    
    updateActiveState(lang) {
        document.querySelectorAll('.language-option').forEach(option => {
            option.classList.remove('active');
        });
        
        const activeOption = document.querySelector(`.language-option[data-lang="${lang}"]`);
        if (activeOption) {
            activeOption.classList.add('active');
        }
    },
    
    getLanguage() {
        return document.documentElement.getAttribute('data-language');
    }
};

// Global fonksiyonlar (HTML onclick için)
function toggleLanguageDropdown() {
    LanguageModule.toggleDropdown();
}

function changeLanguage(lang) {
    LanguageModule.setLanguage(lang);
    LanguageModule.closeDropdown();
}

// Sayfa yüklenince çalıştır
function initLanguage() {
    LanguageModule.init();
}

// Export
window.LanguageModule = LanguageModule;