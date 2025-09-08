// Fortune 10 Level Particle Effects System
class QuantumParticleSystem {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.mouse = { x: 0, y: 0 };
        this.init();
    }

    init() {
        this.createCanvas();
        this.setupEventListeners();
        this.createParticles();
        this.animate();
    }

    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1';
        this.canvas.style.opacity = '0.6';
        
        document.body.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setupEventListeners() {
        window.addEventListener('resize', () => this.resizeCanvas());
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    createParticles() {
        const particleCount = Math.min(150, window.innerWidth / 10);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new QuantumParticle(
                Math.random() * this.canvas.width,
                Math.random() * this.canvas.height
            ));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach(particle => {
            particle.update(this.mouse);
            particle.draw(this.ctx);
        });

        // Draw connections
        this.drawConnections();
        
        requestAnimationFrame(() => this.animate());
    }

    drawConnections() {
        this.particles.forEach((particle, i) => {
            this.particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = (120 - distance) / 120 * 0.5;
                    
                    this.ctx.strokeStyle = `rgba(102, 126, 234, ${opacity})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.stroke();
                }
            });
        });
    }
}

class QuantumParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 3 + 1;
        this.color = this.getRandomColor();
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.originalSize = this.size;
    }

    getRandomColor() {
        const colors = [
            'rgba(102, 126, 234, 0.8)',
            'rgba(118, 75, 162, 0.8)',
            'rgba(240, 147, 251, 0.8)',
            'rgba(67, 233, 123, 0.8)',
            'rgba(79, 172, 254, 0.8)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update(mouse) {
        // Mouse interaction
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            const force = (100 - distance) / 100;
            this.vx -= (dx / distance) * force * 0.01;
            this.vy -= (dy / distance) * force * 0.01;
        }

        // Movement
        this.x += this.vx;
        this.y += this.vy;

        // Boundary collision
        if (this.x < 0 || this.x > window.innerWidth) this.vx *= -1;
        if (this.y < 0 || this.y > window.innerHeight) this.vy *= -1;

        // Keep within bounds
        this.x = Math.max(0, Math.min(window.innerWidth, this.x));
        this.y = Math.max(0, Math.min(window.innerHeight, this.y));

        // Pulsing effect
        this.pulsePhase += 0.02;
        this.size = this.originalSize + Math.sin(this.pulsePhase) * 0.5;
    }

    draw(ctx) {
        ctx.save();
        
        // Glow effect
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 20;
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

// Neural Network Visualization
class NeuralNetworkBackground {
    constructor() {
        this.nodes = [];
        this.connections = [];
        this.init();
    }

    init() {
        this.createNodes();
        this.createConnections();
        this.animate();
    }

    createNodes() {
        const layers = [8, 12, 16, 12, 8];
        let nodeId = 0;
        
        layers.forEach((nodeCount, layerIndex) => {
            const layerX = (window.innerWidth / (layers.length - 1)) * layerIndex;
            
            for (let i = 0; i < nodeCount; i++) {
                const nodeY = (window.innerHeight / (nodeCount + 1)) * (i + 1);
                
                this.nodes.push({
                    id: nodeId++,
                    x: layerX,
                    y: nodeY,
                    layer: layerIndex,
                    activation: Math.random(),
                    pulsePhase: Math.random() * Math.PI * 2
                });
            }
        });
    }

    createConnections() {
        this.nodes.forEach(node => {
            const nextLayerNodes = this.nodes.filter(n => n.layer === node.layer + 1);
            
            nextLayerNodes.forEach(nextNode => {
                this.connections.push({
                    from: node,
                    to: nextNode,
                    weight: Math.random(),
                    activity: 0
                });
            });
        });
    }

    animate() {
        this.updateNetwork();
        requestAnimationFrame(() => this.animate());
    }

    updateNetwork() {
        // Update node activations
        this.nodes.forEach(node => {
            node.pulsePhase += 0.01;
            node.activation = (Math.sin(node.pulsePhase) + 1) / 2;
        });

        // Update connection activities
        this.connections.forEach(connection => {
            connection.activity = connection.from.activation * connection.weight;
        });
    }
}

// Holographic Text Effect
class HolographicTextEffect {
    constructor(element) {
        this.element = element;
        this.init();
    }

    init() {
        this.element.style.position = 'relative';
        this.createLayers();
        this.animate();
    }

    createLayers() {
        const colors = ['#ff0080', '#00d4ff', '#39ff14', '#ff6600'];
        
        colors.forEach((color, index) => {
            const layer = document.createElement('span');
            layer.textContent = this.element.textContent;
            layer.style.position = 'absolute';
            layer.style.top = '0';
            layer.style.left = '0';
            layer.style.color = color;
            layer.style.opacity = '0.3';
            layer.style.mixBlendMode = 'screen';
            layer.style.animation = `holographicShift${index} 2s ease-in-out infinite`;
            
            this.element.appendChild(layer);
        });
    }

    animate() {
        // Add dynamic CSS animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes holographicShift0 {
                0%, 100% { transform: translate(0, 0); }
                25% { transform: translate(-1px, -1px); }
                50% { transform: translate(1px, 1px); }
                75% { transform: translate(-1px, 1px); }
            }
            @keyframes holographicShift1 {
                0%, 100% { transform: translate(0, 0); }
                25% { transform: translate(1px, -1px); }
                50% { transform: translate(-1px, 1px); }
                75% { transform: translate(1px, 1px); }
            }
            @keyframes holographicShift2 {
                0%, 100% { transform: translate(0, 0); }
                25% { transform: translate(-1px, 1px); }
                50% { transform: translate(1px, -1px); }
                75% { transform: translate(-1px, -1px); }
            }
            @keyframes holographicShift3 {
                0%, 100% { transform: translate(0, 0); }
                25% { transform: translate(1px, 1px); }
                50% { transform: translate(-1px, -1px); }
                75% { transform: translate(1px, -1px); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Quantum Wave Animation
class QuantumWaveEffect {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.waves = [];
        this.init();
    }

    init() {
        this.setupCanvas();
        this.createWaves();
        this.animate();
    }

    setupCanvas() {
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.opacity = '0.1';
        
        document.body.appendChild(this.canvas);
        
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createWaves() {
        for (let i = 0; i < 5; i++) {
            this.waves.push({
                amplitude: Math.random() * 50 + 30,
                frequency: Math.random() * 0.02 + 0.01,
                phase: Math.random() * Math.PI * 2,
                speed: Math.random() * 0.02 + 0.01,
                color: `hsl(${Math.random() * 60 + 240}, 70%, 50%)`
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.waves.forEach(wave => {
            wave.phase += wave.speed;
            
            this.ctx.strokeStyle = wave.color;
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            
            for (let x = 0; x <= this.canvas.width; x += 5) {
                const y = this.canvas.height / 2 + 
                         Math.sin(x * wave.frequency + wave.phase) * wave.amplitude;
                
                if (x === 0) {
                    this.ctx.moveTo(x, y);
                } else {
                    this.ctx.lineTo(x, y);
                }
            }
            
            this.ctx.stroke();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    new QuantumParticleSystem();
    
    // Initialize quantum wave effect
    new QuantumWaveEffect();
    
    // Apply holographic effect to gradient text
    const gradientTexts = document.querySelectorAll('.gradient-text');
    gradientTexts.forEach(text => {
        new HolographicTextEffect(text);
    });
    
    // Add neural network background to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        new NeuralNetworkBackground();
    }
});

// Advanced Cursor Trail Effect
class QuantumCursorTrail {
    constructor() {
        this.trail = [];
        this.maxTrailLength = 20;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.addTrailPoint(e.clientX, e.clientY);
            this.updateTrail();
        });
    }

    addTrailPoint(x, y) {
        this.trail.push({
            x: x,
            y: y,
            time: Date.now(),
            opacity: 1
        });

        if (this.trail.length > this.maxTrailLength) {
            this.trail.shift();
        }
    }

    updateTrail() {
        const now = Date.now();
        
        this.trail.forEach((point, index) => {
            const age = now - point.time;
            point.opacity = Math.max(0, 1 - age / 1000);
            
            // Create trail element
            const trailElement = document.createElement('div');
            trailElement.style.position = 'fixed';
            trailElement.style.left = point.x + 'px';
            trailElement.style.top = point.y + 'px';
            trailElement.style.width = '6px';
            trailElement.style.height = '6px';
            trailElement.style.borderRadius = '50%';
            trailElement.style.background = `rgba(102, 126, 234, ${point.opacity})`;
            trailElement.style.pointerEvents = 'none';
            trailElement.style.zIndex = '9999';
            trailElement.style.transform = 'translate(-50%, -50%)';
            
            document.body.appendChild(trailElement);
            
            // Remove after animation
            setTimeout(() => {
                if (trailElement.parentNode) {
                    trailElement.parentNode.removeChild(trailElement);
                }
            }, 100);
        });
    }
}

// Initialize cursor trail
new QuantumCursorTrail(); 