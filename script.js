/* ========================================
   JANISH S - PORTFOLIO SCRIPTS
   ======================================== */

// === CIRCUIT CANVAS BACKGROUND ===
class CircuitBackground {
    constructor() {
        this.canvas = document.getElementById('circuitCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.nodes = [];
        this.connections = [];
        this.pulses = [];
        this.resize();
        this.init();
        this.animate();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        const nodeCount = Math.floor((this.canvas.width * this.canvas.height) / 25000);
        this.nodes = [];
        this.connections = [];

        for (let i = 0; i < nodeCount; i++) {
            this.nodes.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.1,
                pulse: Math.random() * Math.PI * 2
            });
        }

        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                const dx = this.nodes[i].x - this.nodes[j].x;
                const dy = this.nodes[i].y - this.nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 200 && Math.random() > 0.7) {
                    this.connections.push({ a: i, b: j, opacity: 0.1 });
                }
            }
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw connections
        this.connections.forEach(conn => {
            const a = this.nodes[conn.a];
            const b = this.nodes[conn.b];
            this.ctx.beginPath();
            this.ctx.strokeStyle = `rgba(0, 212, 255, ${conn.opacity})`;
            this.ctx.lineWidth = 0.5;

            // Draw right-angle connections (circuit style)
            const midX = (a.x + b.x) / 2;
            this.ctx.moveTo(a.x, a.y);
            this.ctx.lineTo(midX, a.y);
            this.ctx.lineTo(midX, b.y);
            this.ctx.lineTo(b.x, b.y);
            this.ctx.stroke();
        });

        // Draw nodes
        this.nodes.forEach(node => {
            node.pulse += 0.02;
            const glowOpacity = node.opacity + Math.sin(node.pulse) * 0.1;

            this.ctx.beginPath();
            this.ctx.fillStyle = `rgba(0, 212, 255, ${glowOpacity})`;
            this.ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
            this.ctx.fill();

            // Small square at nodes (like circuit junctions)
            this.ctx.fillStyle = `rgba(0, 212, 255, ${glowOpacity * 0.5})`;
            this.ctx.fillRect(node.x - 1.5, node.y - 1.5, 3, 3);
        });

        requestAnimationFrame(() => this.animate());
    }
}

// === TYPING EFFECT ===
class TypeWriter {
    constructor(element, texts, speed = 80, pause = 2000) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.pause = pause;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.isDeleting ? this.speed / 2 : this.speed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = this.pause;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// === NAVBAR SCROLL ===
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('.section, .hero');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// === SCROLL REVEAL ===
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

// === SKILL BARS ANIMATION ===
function initSkillBars() {
    const skillFills = document.querySelectorAll('.skill-fill');
    const cgpaFill = document.querySelector('.cgpa-fill');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillFills.forEach(fill => observer.observe(fill));
    if (cgpaFill) observer.observe(cgpaFill);
}

// === COUNTER ANIMATION ===
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseFloat(target.getAttribute('data-count'));
                const isDecimal = target.getAttribute('data-decimal') === 'true';
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Ease out cubic
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const current = count * easeOut;

                    target.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.textContent = isDecimal ? count.toFixed(2) : count;
                    }
                }

                requestAnimationFrame(updateCounter);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// === SMOOTH SCROLL ===
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

// === PARALLAX EFFECT ON HERO ===
function initParallax() {
    const heroVisual = document.querySelector('.hero-visual');
    if (!heroVisual) return;

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        heroVisual.style.transform = `translate(${x}px, ${y}px)`;
    });
}

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    // Circuit background
    new CircuitBackground();

    // Typing effect
    const typedElement = document.getElementById('typedText');
    if (typedElement) {
        new TypeWriter(typedElement, [
            'ECE Student',
            'Aspiring VLSI Engineer',
            'RF & Antenna Enthusiast',
            'Digital Hardware Designer',
            'Embedded Systems Explorer'
        ], 70, 2000);
    }

    // Init modules
    initNavbar();
    initReveal();
    initSkillBars();
    initCounters();
    initSmoothScroll();
    initParallax();
});
