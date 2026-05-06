// Basic Three.js Cyber Network Background
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Create Particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 300; // number of nodes
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    // Spread particles over a large area
    posArray[i] = (Math.random() - 0.5) * 15;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0x00ff88, // Neon Green
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Add lines connecting close particles (simulating network)
const material = new THREE.LineBasicMaterial({
    color: 0x00eeff, // Neon Cyan
    transparent: true,
    opacity: 0.15
});

const linesMesh = new THREE.LineSegments(new THREE.BufferGeometry(), material);
scene.add(linesMesh);

camera.position.z = 5;

// Mouse Interaction
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) - 0.5;
    mouseY = (event.clientY / window.innerHeight) - 0.5;
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Rotate the whole network slowly
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = elapsedTime * 0.02;

    // React to mouse movement (parallax effect)
    particlesMesh.position.x += (mouseX * 2 - particlesMesh.position.x) * 0.05;
    particlesMesh.position.y += (-mouseY * 2 - particlesMesh.position.y) * 0.05;

    linesMesh.rotation.y = particlesMesh.rotation.y;
    linesMesh.rotation.x = particlesMesh.rotation.x;
    linesMesh.position.x = particlesMesh.position.x;
    linesMesh.position.y = particlesMesh.position.y;

    // Update lines geometry to connect nearby points
    // To keep it performant, we only update lines occasionally or use a simplified approach
    // For this simple bg, we'll just draw some lines statically based on initial pos
    if (linesMesh.geometry.attributes.position === undefined) {
        const positions = particlesGeometry.attributes.position.array;
        const linePositions = [];
        for (let i = 0; i < particlesCount; i++) {
            for (let j = i + 1; j < particlesCount; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const distSq = dx * dx + dy * dy + dz * dz;
                
                if (distSq < 2.5) { // connect if close
                    linePositions.push(
                        positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
                        positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
                    );
                }
            }
        }
        linesMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    }

    renderer.render(scene, camera);
}

animate();

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
