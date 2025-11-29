// ==================== //
// PARTICLES MODULE     //
// ==================== //

const ParticlesModule = {
    container: null,
    particleCount: 15,
    
    init() {
        this.container = document.getElementById('particles');
        if (this.container) {
            this.create();
        }
    },
    
    create() {
        // Clear existing particles
        this.container.innerHTML = '';
        
        for (let i = 0; i < this.particleCount; i++) {
            const particle = this.createParticle();
            this.container.appendChild(particle);
        }
    },
    
    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 100 + 50;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.3 + 0.1;
        
        Object.assign(particle.style, {
            width: `${size}px`,
            height: `${size}px`,
            left: `${posX}%`,
            top: `${posY}%`,
            animationDelay: `${delay}s`,
            opacity: opacity
        });
        
        return particle;
    },
    
    setCount(count) {
        this.particleCount = count;
        this.create();
    },
    
    destroy() {
        if (this.container) {
            this.container.innerHTML = '';
        }
    }
};

// Initialize
function initParticles() {
    ParticlesModule.init();
}

// Export for global access
window.ParticlesModule = ParticlesModule;