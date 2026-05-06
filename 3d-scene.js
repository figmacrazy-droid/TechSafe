// مشهد 3D باستخدام Three.js
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];
let sphere = {
    x: 0,
    y: 0,
    radius: 100,
    color: '#4f46e5',
    rotation: 0
};

// تهيئة Canvas
function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    sphere.x = width * 0.7;
    sphere.y = height * 0.4;
    
    initParticles();
}

// إنشاء جسيمات (نجوم)
function initParticles() {
    particles = [];
    const count = Math.min(100, Math.floor((width * height) / 15000));
    
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.8 + 0.2,
            pulse: Math.random() * Math.PI * 2
        });
    }
}

// رسم الكرة المتموجة
function drawSphere() {
    sphere.rotation += 0.01;
    
    const gradient = ctx.createRadialGradient(
        sphere.x, sphere.y, 0,
        sphere.x, sphere.y, sphere.radius
    );
    
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.8)');
    gradient.addColorStop(0.5, 'rgba(79, 70, 229, 0.6)');
    gradient.addColorStop(1, 'rgba(79, 70, 229, 0.1)');
    
    ctx.beginPath();
    ctx.arc(sphere.x, sphere.y, sphere.radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // رسم خطوط التموج
    for (let i = 0; i < 5; i++) {
        const offset = Math.sin(sphere.rotation + i * 0.5) * 20;
        ctx.beginPath();
        ctx.ellipse(
            sphere.x,
            sphere.y,
            sphere.radius + offset,
            sphere.radius * 0.8,
            sphere.rotation + i * 0.3,
            0,
            Math.PI * 2
        );
        ctx.strokeStyle = `rgba(139, 92, 246, ${0.3 - i * 0.05})`;
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}

// رسم الجسيمات
function drawParticles() {
    particles.forEach(p => {
        // تحديث الموقع
        p.x += p.speedX;
        p.y += p.speedY;
        
        // إعادة الضبط عند الخروج من الشاشة
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        
        // تأثير النبض
        p.pulse += 0.02;
        const pulseOpacity = p.opacity * (0.8 + Math.sin(p.pulse) * 0.2);
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${pulseOpacity})`;
        ctx.fill();
    });
}

// رسم خطوط الربط بين الجسيمات القريبة
function drawConnections() {
    const maxDistance = 100;
    
    for (let i = 0; i < particles.length; i++) {
        let connections = 0;
        
        for (let j = i + 1; j < particles.length && connections < 3; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < maxDistance) {
                const opacity = (1 - distance / maxDistance) * 0.2;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
                ctx.lineWidth = 1;
                ctx.stroke();
                connections++;
            }
        }
    }
}

// حلقة الرسم الرئيسية
function animate() {
    // مسح Canvas مع تأثير trail
    ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
    ctx.fillRect(0, 0, width, height);
    
    // رسم المكونات
    drawConnections();
    drawParticles();
    drawSphere();
    
    requestAnimationFrame(animate);
}

// التعامل مع تغيير حجم النافذة
window.addEventListener('resize', resize);

// التعامل مع حركة الماوس
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // تحريك الكرة باتجاه الماوس ببطء
    const targetX = mouseX;
    const targetY = mouseY;
    
    sphere.x += (targetX - sphere.x) * 0.001;
    sphere.y += (targetY - sphere.y) * 0.001;
});

// التهيئة
resize();
animate();

// تصدير الوظائف للاستخدام الخارجي
window.scene3D = {
    resize,
    initParticles
};
