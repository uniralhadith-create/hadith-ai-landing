/* ==========================================================================
   HADITH AI.BOT — REAL-TIME 3D ISLAMIC SANCTUARY SCROLL ENGINE (Three.js)
   - 8 Monumental Pointed Mihrab Archways receding along the Z-axis
   - Sculpted 3D Golden Rub el Hizb (8-Pointed Star) & Concentric Astrolabe Rings
   - 320 Floating Volumetric Golden Dust Motes & Lantern Embers
   - Scroll-Driven 3D Camera Flight + Dynamic Station Lighting + Pointer Parallax
   - Graceful 2D Canvas Fallback & Reduced-Motion Support
   ========================================================================== */
(function () {
  'use strict';

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initSanctuary3D() {
    const canvas = document.getElementById('sanctuary-3d-canvas');
    if (!canvas) return;

    const THREE = window.THREE;
    if (!THREE) {
      initFallback2D(canvas);
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch (_err) {
      initFallback2D(canvas);
      return;
    }

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030605, 0.0175);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 58 : 48,
      window.innerWidth / window.innerHeight,
      0.1,
      240
    );
    camera.position.set(0, 0.4, 14);

    // ------------------------------------------------------------------
    // LIGHTING (Mihrab Gold + Sacred Emerald + Moonlight Rim)
    // ------------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0x0c2e22, 1.35);
    scene.add(ambientLight);

    const keyGoldLight = new THREE.PointLight(0xf6cf78, 4.2, 95, 1.4);
    keyGoldLight.position.set(0, 6.5, 6);
    scene.add(keyGoldLight);

    const emeraldSanctuaryLight = new THREE.PointLight(0x10b981, 3.4, 110, 1.5);
    emeraldSanctuaryLight.position.set(-7, -2.5, -22);
    scene.add(emeraldSanctuaryLight);

    const rimAmberLight = new THREE.PointLight(0xd99536, 2.8, 120, 1.4);
    rimAmberLight.position.set(7, 4.5, -48);
    scene.add(rimAmberLight);

    const coreBeaconLight = new THREE.PointLight(0xfae3a7, 4.6, 65, 1.3);
    coreBeaconLight.position.set(0, 0.8, -86);
    scene.add(coreBeaconLight);

    // ------------------------------------------------------------------
    // MATERIALS
    // ------------------------------------------------------------------
    const goldMetalMat = new THREE.MeshStandardMaterial({
      color: 0xe8be62,
      metalness: 0.88,
      roughness: 0.24,
      emissive: 0x4a340f,
      emissiveIntensity: 0.42,
    });

    const brightGoldMat = new THREE.MeshStandardMaterial({
      color: 0xfae3a7,
      metalness: 0.92,
      roughness: 0.16,
      emissive: 0x8a651e,
      emissiveIntensity: 0.65,
    });

    const obsidianEmeraldMat = new THREE.MeshStandardMaterial({
      color: 0x05241b,
      metalness: 0.55,
      roughness: 0.36,
      emissive: 0x031a13,
      emissiveIntensity: 0.45,
    });

    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.35,
      roughness: 0.2,
      emissive: 0x10b981,
      emissiveIntensity: 1.1,
      transparent: true,
      opacity: 0.85,
    });

    // ------------------------------------------------------------------
    // 1. POINTED ISLAMIC MIHRAB ARCH CORRIDOR (8 Monumental Arches)
    // ------------------------------------------------------------------
    function createPointedArchCurve(width, height, archSpringY) {
      const hw = width / 2;
      const pts = [];
      // Left pillar
      pts.push(new THREE.Vector3(-hw, -height * 0.52, 0));
      pts.push(new THREE.Vector3(-hw, archSpringY, 0));
      // Left ogee pointed curve to apex
      const leftCurve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(-hw, archSpringY, 0),
        new THREE.Vector3(-hw, height * 0.34, 0),
        new THREE.Vector3(-hw * 0.34, height * 0.52, 0),
        new THREE.Vector3(0, height * 0.64, 0)
      );
      pts.push(...leftCurve.getPoints(20));
      // Right ogee pointed curve from apex
      const rightCurve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(0, height * 0.64, 0),
        new THREE.Vector3(hw * 0.34, height * 0.52, 0),
        new THREE.Vector3(hw, height * 0.34, 0),
        new THREE.Vector3(hw, archSpringY, 0)
      );
      pts.push(...rightCurve.getPoints(20));
      // Right pillar
      pts.push(new THREE.Vector3(hw, -height * 0.52, 0));
      return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.15);
    }

    const corridorGroup = new THREE.Group();
    scene.add(corridorGroup);

    const outerCurve = createPointedArchCurve(12.2, 13.4, 0.2);
    const innerCurve = createPointedArchCurve(10.8, 11.9, 0.0);
    const outerArchGeo = new THREE.TubeGeometry(outerCurve, 72, 0.095, 10, false);
    const innerArchGeo = new THREE.TubeGeometry(innerCurve, 64, 0.042, 8, false);
    const pillarGeo = new THREE.CylinderGeometry(0.24, 0.3, 11.5, 12);
    const lanternGeo = new THREE.OctahedronGeometry(0.26, 0);

    const ARCH_COUNT = isMobile ? 6 : 8;
    const ARCH_SPACING = 14.5;
    const arches = [];

    for (let i = 0; i < ARCH_COUNT; i++) {
      const archUnit = new THREE.Group();
      const zPos = -4 - i * ARCH_SPACING;
      archUnit.position.set(0, -0.35, zPos);

      const outerMesh = new THREE.Mesh(outerArchGeo, goldMetalMat);
      const innerMesh = new THREE.Mesh(innerArchGeo, brightGoldMat);
      archUnit.add(outerMesh, innerMesh);

      // Flanked emerald-obsidian architectural columns
      const leftPillar = new THREE.Mesh(pillarGeo, obsidianEmeraldMat);
      leftPillar.position.set(-6.45, -1.3, 0);
      const rightPillar = new THREE.Mesh(pillarGeo, obsidianEmeraldMat);
      rightPillar.position.set(6.45, -1.3, 0);
      archUnit.add(leftPillar, rightPillar);

      // Suspended glowing brass lantern crystal at apex of alternate arches
      if (i % 2 === 0) {
        const lantern = new THREE.Mesh(lanternGeo, brightGoldMat);
        lantern.position.set(0, 5.4, 0);
        lantern.scale.set(0.85, 1.5, 0.85);
        archUnit.add(lantern);
      }

      corridorGroup.add(archUnit);
      arches.push(archUnit);
    }

    // ------------------------------------------------------------------
    // 2. SACRED 3D RUB EL HIZB (8-POINTED ISLAMIC STAR) & ASTROLABE
    // ------------------------------------------------------------------
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(0, 0.45, -88);
    scene.add(astrolabeGroup);

    function createSquareFrame(size, thickness, mat) {
      const frame = new THREE.Group();
      const barGeo = new THREE.BoxGeometry(size, thickness, thickness);
      const sideGeo = new THREE.BoxGeometry(thickness, size, thickness);
      const half = size / 2;

      const top = new THREE.Mesh(barGeo, mat);
      top.position.y = half;
      const bottom = new THREE.Mesh(barGeo, mat);
      bottom.position.y = -half;
      const left = new THREE.Mesh(sideGeo, mat);
      left.position.x = -half;
      const right = new THREE.Mesh(sideGeo, mat);
      right.position.x = half;

      frame.add(top, bottom, left, right);
      return frame;
    }

    // Two interlocking 45-degree rotated golden squares = Rub el Hizb
    const rubStar = new THREE.Group();
    const sqA = createSquareFrame(6.8, 0.16, brightGoldMat);
    const sqB = createSquareFrame(6.8, 0.16, brightGoldMat);
    sqB.rotation.z = Math.PI / 4;
    const sqInnerA = createSquareFrame(5.6, 0.08, goldMetalMat);
    const sqInnerB = createSquareFrame(5.6, 0.08, goldMetalMat);
    sqInnerB.rotation.z = Math.PI / 4;
    rubStar.add(sqA, sqB, sqInnerA, sqInnerB);
    astrolabeGroup.add(rubStar);

    // Concentric 3D Astrolabe Gimbal Rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(4.9, 0.055, 14, 72),
      goldMetalMat
    );
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.85, 0.045, 12, 64),
      brightGoldMat
    );
    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.038, 12, 56),
      goldMetalMat
    );
    astrolabeGroup.add(ring1, ring2, ring3);

    // Glowing Emerald-Gold Sanctuary Core Crystal
    const coreCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.05, 0),
      emeraldGlowMat
    );
    astrolabeGroup.add(coreCrystal);

    // ------------------------------------------------------------------
    // 3. FLOATING VOLUMETRIC GOLDEN DUST MOTES (3D GPU PARTICLES)
    // ------------------------------------------------------------------
    const particleCount = isMobile ? 160 : 320;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color(0xfae3a7);
    const amberColor = new THREE.Color(0xe6ba5c);
    const emeraldColor = new THREE.Color(0x34d399);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = 10 - Math.random() * 125;

      const r = Math.random();
      const c = r < 0.55 ? goldColor : r < 0.82 ? amberColor : emeraldColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    // Soft circular glow texture drawn once onto an offscreen canvas
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const sCtx = spriteCanvas.getContext('2d');
    const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 250, 232, 1)');
    grad.addColorStop(0.32, 'rgba(250, 227, 167, 0.65)');
    grad.addColorStop(0.7, 'rgba(16, 185, 129, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 64, 64);

    const spriteTex = new THREE.CanvasTexture(spriteCanvas);
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.34 : 0.42,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const dustMotes = new THREE.Points(particleGeo, particleMat);
    scene.add(dustMotes);

    // ------------------------------------------------------------------
    // SCROLL + POINTER + GATE SURGE STATE
    // ------------------------------------------------------------------
    let targetScroll = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let gateSurge = 0;

    function updateScrollTarget() {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    }

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });

    if (!isMobile) {
      window.addEventListener(
        'pointermove',
        (e) => {
          pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
          pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );
    }

    // Allow Muneer's Gate to trigger a radiant 3D light surge in the sanctuary
    window.addEventListener('muneer:gate-open', () => {
      gateSurge = 1.0;
    });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight, false);
    });

    // ------------------------------------------------------------------
    // ANIMATION LOOP (60fps GPU-Accelerated, Pauses when Tab Hidden)
    // ------------------------------------------------------------------
    const clock = new THREE.Clock();
    let rafId = null;

    function renderFrame() {
      rafId = window.requestAnimationFrame(renderFrame);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Smooth damped interpolation
      smoothScroll += (targetScroll - smoothScroll) * Math.min(1, dt * 5.2);
      smoothPtrX += (pointerX - smoothPtrX) * Math.min(1, dt * 3.5);
      smoothPtrY += (pointerY - smoothPtrY) * Math.min(1, dt * 3.5);
      gateSurge *= Math.pow(0.24, dt);

      // 3D Camera Flight along the Mihrab Corridor (z: 14 -> -72)
      const camZ = 14 - smoothScroll * 86;
      const camY = 0.45 + Math.sin(smoothScroll * Math.PI * 2.2) * 0.55 - smoothPtrY * 0.45;
      const camX = Math.sin(smoothScroll * Math.PI * 1.5) * 0.75 + smoothPtrX * 0.75;

      camera.position.set(camX, camY, camZ);
      camera.lookAt(
        smoothPtrX * 0.35,
        0.35 - smoothPtrY * 0.25,
        camZ - 26
      );
      camera.rotation.z = -smoothPtrX * 0.018;

      // Dynamic light travelling with camera + Muneer Gate radiant surge
      keyGoldLight.position.set(camX * 0.4, 5.2, camZ - 8);
      keyGoldLight.intensity = 3.8 + gateSurge * 5.5 + Math.sin(elapsed * 0.9) * 0.4;
      emeraldSanctuaryLight.position.set(-6, -1.5, camZ - 22);
      emeraldSanctuaryLight.intensity = 3.2 + gateSurge * 4.0;
      coreBeaconLight.intensity = 4.2 + gateSurge * 6.0 + Math.sin(elapsed * 1.4) * 0.6;

      // Rotate the 3D Golden Rub el Hizb & Concentric Astrolabe Rings
      rubStar.rotation.z = elapsed * 0.14 + smoothScroll * Math.PI * 2.4;
      rubStar.rotation.y = Math.sin(elapsed * 0.35) * 0.25 + smoothPtrX * 0.3;
      ring1.rotation.x = elapsed * 0.22 + smoothScroll * 3.2;
      ring1.rotation.y = elapsed * 0.18;
      ring2.rotation.y = -elapsed * 0.28 + smoothScroll * 4.5;
      ring2.rotation.x = Math.PI / 3 + Math.sin(elapsed * 0.4) * 0.2;
      ring3.rotation.z = elapsed * 0.36;
      ring3.rotation.x = -elapsed * 0.2 + smoothScroll * 2.2;
      coreCrystal.rotation.y = elapsed * 0.65;
      coreCrystal.rotation.x = elapsed * 0.32;
      const crystalPulse = 1 + Math.sin(elapsed * 1.8) * 0.08 + gateSurge * 0.35;
      coreCrystal.scale.setScalar(crystalPulse);

      // Gentle upward drift on golden dust motes
      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + dt * (0.28 + (i % 5) * 0.06);
        if (y > 8) y = -8;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    }

    if (reducedMotion) {
      camera.position.set(0, 0.4, 10);
      camera.lookAt(0, 0.35, -30);
      renderer.render(scene, camera);
      return;
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        clock.getDelta();
        renderFrame();
      }
    });

    renderFrame();
  }

  /* Lightweight 2D Canvas Fallback if WebGL is disabled */
  function initFallback2D(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    function draw() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const grd = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.35,
        20,
        canvas.width * 0.5,
        canvas.height * 0.5,
        Math.max(canvas.width, canvas.height) * 0.7
      );
      grd.addColorStop(0, 'rgba(230, 186, 92, 0.14)');
      grd.addColorStop(0.5, 'rgba(6, 78, 59, 0.18)');
      grd.addColorStop(1, 'rgba(3, 6, 5, 0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    draw();
    window.addEventListener('resize', draw);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSanctuary3D);
  } else {
    initSanctuary3D();
  }
})();
