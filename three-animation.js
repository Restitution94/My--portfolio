(function () {
    var canvas = document.getElementById('bgCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isMobile = window.innerWidth < 768;

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 6;

    /* ---------- Glowing particle field ---------- */
    var count = isMobile ? 700 : 1600;
    var positions = new Float32Array(count * 3);
    var colors = new Float32Array(count * 3);
    var palette = [
        new THREE.Color(0x38bdf8),
        new THREE.Color(0x818cf8),
        new THREE.Color(0xa78bfa),
        new THREE.Color(0xffffff)
    ];

    for (var i = 0; i < count; i++) {
        positions[i * 3]     = (Math.random() - 0.5) * 28;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 16;

        var c = palette[Math.floor(Math.random() * palette.length)];
        colors[i * 3]     = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
    }

    var particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    var particles = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
            size: 0.05,
            vertexColors: true,
            transparent: true,
            opacity: 0.9,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        })
    );
    scene.add(particles);

    /* ---------- Floating wireframe shapes ---------- */
    var ico = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.6, 1),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.4 })
    );
    scene.add(ico);

    var knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.9, 0.28, 120, 16),
        new THREE.MeshBasicMaterial({ color: 0xa78bfa, wireframe: true, transparent: true, opacity: 0.35 })
    );
    scene.add(knot);

    var ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.2, 0.05, 12, 80),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.5 })
    );
    scene.add(ring);

    var base = {};

    /* ---------- Size and layout ---------- */
    function resize() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();

        var narrow = camera.aspect < 1;
        base.ico  = { x: narrow ? 1.5 : 4.8,  y: narrow ? 2.6 : 1.2 };
        base.knot = { x: narrow ? -1.6 : -5.2, y: narrow ? -2.8 : -2.2 };
        base.ring = { x: narrow ? -1.2 : -3.4, y: narrow ? 3.4 : 2.8 };

        ico.position.set(base.ico.x, base.ico.y, -2);
        knot.position.set(base.knot.x, base.knot.y, -3);
        ring.position.set(base.ring.x, base.ring.y, -4);
    }
    resize();
    window.addEventListener('resize', resize);

    /* ---------- Mouse parallax and scroll depth ---------- */
    var mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', function (e) {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    /* ---------- Animation loop ---------- */
    var clock = new THREE.Clock();

    function render() {
        var t = clock.getElapsedTime();
        var scrollShift = Math.min(window.scrollY * 0.0008, 2);

        particles.rotation.y = t * 0.03 + window.scrollY * 0.0004;
        particles.rotation.x = t * 0.012;

        ico.rotation.x = t * 0.25;
        ico.rotation.y = t * 0.35;
        ico.position.y = base.ico.y + Math.sin(t * 0.8) * 0.3;

        knot.rotation.x = -t * 0.3;
        knot.rotation.y = t * 0.2;
        knot.position.y = base.knot.y + Math.cos(t * 0.7) * 0.3;

        ring.rotation.x = t * 0.4;
        ring.rotation.z = t * 0.2;
        ring.position.y = base.ring.y + Math.sin(t * 0.6 + 1) * 0.25;

        // Smooth camera movement following the mouse and the scroll
        var targetX = mouseX * 0.6;
        var targetY = -mouseY * 0.4 - scrollShift;
        camera.position.x += (targetX - camera.position.x) * 0.04;
        camera.position.y += (targetY - camera.position.y) * 0.04;
        camera.lookAt(0, camera.position.y * 0.6, 0);

        renderer.render(scene, camera);
    }

    function animate() {
        requestAnimationFrame(animate);
        render();
    }

    if (reduceMotion) {
        render();
    } else {
        animate();
    }
})();