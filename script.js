/**
 * ROMANTIC ENGINE 4.0 (Final Version)
 * Anniversary: 06 Juli 2025
 */

// 1. DATA CONFIGURATION
const config = {
    message: "Andina Dwi Arfira... You are the most beautiful chapter in my story. Since we started this journey on July 6, 2025, my world has felt so much brighter. Thank you for letting me be a part of your life. Happy Valentine's Day, Beautiful. I promise to take care of you today, tomorrow, and forever.",
    typingSpeed: 50,
    anniversaryDate: new Date(2025, 6, 6) // Ingat: Januari = 0, Juli = 6
};

// 2. TYPING EFFECT
function startTyping() {
    let i = 0;
    const target = document.getElementById("typing-text");
    target.innerHTML = "";

    function type() {
        if (i < config.message.length) {
            target.innerHTML += config.message.charAt(i);
            i++;
            setTimeout(type, config.typingSpeed);
        }
    }
    type();
}

// 3. RELATIONSHIP TIMER
function initTimer() {
    setInterval(() => {
        const now = new Date();
        const diff = now - config.anniversaryDate;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);

        document.getElementById("days").innerText = d.toString().padStart(2, '0');
        document.getElementById("hours").innerText = h.toString().padStart(2, '0');
        document.getElementById("mins").innerText = m.toString().padStart(2, '0');
        document.getElementById("secs").innerText = s.toString().padStart(2, '0');
    }, 1000);
}

// 4. PARTICLE HEART SYSTEM (CANVAS)
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class HeartParticle {
    constructor(x, y, customSpeed = false) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || -20;
        this.size = Math.random() * 5 + 2;
        this.speedY = customSpeed ? (Math.random() * 6 - 3) : (Math.random() * 2 + 1);
        this.speedX = customSpeed ? (Math.random() * 6 - 3) : (Math.random() * 1 - 0.5);
        this.opacity = 1;
        this.color = `rgba(255, ${Math.floor(Math.random()*100 + 150)}, ${Math.floor(Math.random()*100 + 150)},`;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.opacity -= 0.01;
    }
    draw() {
        ctx.fillStyle = this.color + this.opacity + ')';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (particles.length < 60) particles.push(new HeartParticle());
    
    particles.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.opacity <= 0) particles.splice(i, 1);
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// 5. INTERACTION HANDLER
function startExperience() {
    const overlay = document.getElementById("overlay");
    overlay.style.opacity = "0";
    overlay.style.transform = "translateY(-100%)";
    
    setTimeout(() => {
        overlay.style.display = "none";
        document.getElementById("main-content").classList.remove("content-hidden");
        initTimer();
        startTyping();
    }, 1000);
}

// CLICK EXPLOSION EFFECT
window.addEventListener('mousedown', (e) => {
    for(let i=0; i<15; i++) {
        particles.push(new HeartParticle(e.clientX, e.clientY, true));
    }
}); 