// Authentication Management
class AuthManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupAuthModals();
    }
    
    setupAuthModals() {
        // Close modals when clicking backdrop
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-backdrop')) {
                this.closeAuthModal();
            }
        });
        
        // Close modals with ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAuthModal();
            }
        });
    }
    
    openAuthModal(type) {
        if (type === 'login') {
            document.getElementById('loginModal').style.display = 'flex';
        } else {
            document.getElementById('registerModal').style.display = 'flex';
        }
    }
    
    closeAuthModal() {
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('registerModal').style.display = 'none';
    }
    
    switchAuthTab(tab) {
        if (tab === 'login') {
            document.getElementById('loginModal').style.display = 'flex';
            document.getElementById('registerModal').style.display = 'none';
        } else {
            document.getElementById('registerModal').style.display = 'flex';
            document.getElementById('loginModal').style.display = 'none';
        }
    }
    
    handleLogin(event) {
        event.preventDefault();
        alert('Giriş başarılı!');
        this.closeAuthModal();
    }
    
    handleRegister(event) {
        event.preventDefault();
        alert('Kayıt başarılı!');
        this.closeAuthModal();
    }
}

// Global functions for HTML onclick
function openAuthModal(type) {
    if (window.authManager) {
        window.authManager.openAuthModal(type);
    }
}

function closeAuthModal() {
    if (window.authManager) {
        window.authManager.closeAuthModal();
    }
}

function switchAuthTab(tab) {
    if (window.authManager) {
        window.authManager.switchAuthTab(tab);
    }
}

function handleLogin(event) {
    if (window.authManager) {
        window.authManager.handleLogin(event);
    }
}

function handleRegister(event) {
    if (window.authManager) {
        window.authManager.handleRegister(event);
    }
}

// Initialize Auth Manager
document.addEventListener('DOMContentLoaded', () => {
    window.authManager = new AuthManager();
});