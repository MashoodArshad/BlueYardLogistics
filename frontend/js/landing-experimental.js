/* =========================================================================
   BLUE YARD LOGISTICS — Experimental Hologram Landing Engine
   ========================================================================= */

// ================================================
// 1. HOLOGRAM CANVAS — Particle Grid Behind Hero
// ================================================
function initHologramCanvas() {
    const canvas = document.getElementById('hologram-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Create a grid of glowing particles
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 100;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

        const intensity = Math.random();
        colors[i * 3] = 0;
        colors[i * 3 + 1] = 0.85 * intensity;
        colors[i * 3 + 2] = 1.0 * intensity;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.3,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    function animate() {
        requestAnimationFrame(animate);
        particles.rotation.y += 0.0008;
        particles.rotation.x += 0.0003;
        
        camera.position.x += (mouseX * 5 - camera.position.x) * 0.03;
        camera.position.y += (mouseY * 5 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    });
}

// ================================================
// 2. SKILLS GALAXY — Orbiting Tech Nodes
// ================================================
function initGalaxy() {
    const canvas = document.getElementById('galaxy-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 40;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Technology nodes with labels
    const techNodes = [
        { label: "C#", color: 0x9B5BE5, size: 2.5 },
        { label: "Python", color: 0x4A90D4, size: 2.5 },
        { label: ".NET", color: 0x8B5CF6, size: 2.0 },
        { label: "FastAPI", color: 0x00D9A3, size: 2.0 },
        { label: "SQL Server", color: 0xDC2626, size: 2.2 },
        { label: "Three.js", color: 0xFFFFFF, size: 2.0 },
        { label: "Pandas", color: 0x4A90D4, size: 1.8 },
        { label: "NumPy", color: 0x1E7FE8, size: 1.8 },
        { label: "Dijkstra", color: 0x00D9FF, size: 2.3 },
        { label: "Heap", color: 0xFFC107, size: 1.8 },
        { label: "Scikit-Learn", color: 0xF59E0B, size: 2.0 },
        { label: "EF Core", color: 0x7C3AED, size: 1.8 },
        { label: "VLAN", color: 0x10B981, size: 1.8 },
        { label: "Cisco", color: 0x0084D1, size: 1.8 },
        { label: "Git", color: 0xF05032, size: 2.0 },
        { label: "REST API", color: 0x00D9FF, size: 1.8 }
    ];

    const nodeGroup = new THREE.Group();
    const nodeObjects = [];

    techNodes.forEach((tech, i) => {
        const phi = Math.acos(-1 + (2 * i) / techNodes.length);
        const theta = Math.sqrt(techNodes.length * Math.PI) * phi;
        const radius = 20;

        const x = radius * Math.cos(theta) * Math.sin(phi);
        const y = radius * Math.sin(theta) * Math.sin(phi);
        const z = radius * Math.cos(phi);

        // Glow sphere
        const sphereGeo = new THREE.SphereGeometry(tech.size * 0.4, 32, 32);
        const sphereMat = new THREE.MeshBasicMaterial({
            color: tech.color,
            transparent: true,
            opacity: 0.85
        });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        sphere.position.set(x, y, z);
        nodeGroup.add(sphere);

        // Outer glow halo
        const glowGeo = new THREE.SphereGeometry(tech.size * 0.9, 16, 16);
        const glowMat = new THREE.MeshBasicMaterial({
            color: tech.color,
            transparent: true,
            opacity: 0.15,
            blending: THREE.AdditiveBlending
        });
        const glow = new THREE.Mesh(glowGeo, glowMat);
        glow.position.set(x, y, z);
        nodeGroup.add(glow);

        // Text label as sprite
        const canvasText = document.createElement('canvas');
        canvasText.width = 256; canvasText.height = 64;
        const ctx = canvasText.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px Space Grotesk, Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tech.label, 128, 32);

        const texture = new THREE.CanvasTexture(canvasText);
        const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.position.set(x, y - tech.size * 1.2, z);
        sprite.scale.set(5, 1.2, 1);
        nodeGroup.add(sprite);

        nodeObjects.push({ sphere, glow, baseScale: tech.size, phase: Math.random() * Math.PI * 2 });
    });

    scene.add(nodeGroup);

    // Connection lines (subtle web)
    const lineMat = new THREE.LineBasicMaterial({ color: 0x00D9FF, transparent: true, opacity: 0.08 });
    for (let i = 0; i < techNodes.length; i++) {
        for (let j = i + 1; j < techNodes.length; j++) {
            if (Math.random() > 0.75) {
                const geo = new THREE.BufferGeometry().setFromPoints([
                    nodeObjects[i].sphere.position,
                    nodeObjects[j].sphere.position
                ]);
                const line = new THREE.Line(geo, lineMat);
                nodeGroup.add(line);
            }
        }
    }

    // Background stars
    const starsGeo = new THREE.BufferGeometry();
    const starsPos = [];
    for (let i = 0; i < 500; i++) {
        starsPos.push(
            (Math.random() - 0.5) * 200,
            (Math.random() - 0.5) * 200,
            (Math.random() - 0.5) * 200
        );
    }
    starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starsPos, 3));
    const starsMat = new THREE.PointsMaterial({ color: 0xFFFFFF, size: 0.1, transparent: true, opacity: 0.6 });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    let scrollRotation = 0;
    window.addEventListener('scroll', () => {
        scrollRotation = window.scrollY * 0.002;
    });

    function animate() {
        requestAnimationFrame(animate);
        nodeGroup.rotation.y += 0.002;
        nodeGroup.rotation.x = scrollRotation;
        stars.rotation.y += 0.0003;

        // Pulse each node
        const time = Date.now() * 0.001;
        nodeObjects.forEach(node => {
            const pulse = 1 + Math.sin(time * 2 + node.phase) * 0.1;
            node.sphere.scale.setScalar(pulse);
            node.glow.scale.setScalar(pulse);
        });

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    });
}

// ================================================
// 3. SCROLL-TRIGGERED CARD REVEALS
// ================================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.cap-card').forEach(card => observer.observe(card));
}

// ================================================
// 4. METRICS COUNTER
// ================================================
function initCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                let current = 0;
                const increment = target / 50;
                const interval = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(interval);
                    }
                    el.textContent = Math.floor(current);
                }, 30);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.metric-number').forEach(el => observer.observe(el));
}

// ================================================
// 5. SECTION NAV DOT TRACKING
// ================================================
function initSectionNav() {
    const sections = document.querySelectorAll('[data-section]');
    const dots = document.querySelectorAll('.sec-dot');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target.dataset.section;
                dots.forEach(d => d.classList.remove('active'));
                const activeDot = document.querySelector(`.sec-dot[data-target="${section}"]`);
                if (activeDot) activeDot.classList.add('active');
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(s => observer.observe(s));

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const target = dot.dataset.target;
            const targetSection = document.querySelector(`[data-section="${target}"]`);
            if (targetSection) targetSection.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ================================================
// INITIALIZE EVERYTHING
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    initHologramCanvas();
    initGalaxy();
    initScrollReveal();
    initCounters();
    initSectionNav();
});