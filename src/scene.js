import * as THREE from 'three';

/**
 * Creates the Three.js 3D canyon, iridescent orb, glowing ring, water plane,
 * and scroll-driven camera sequence matching The Drop.
 */
export function createDropScene(canvas) {
  function getCanvasSize() {
    const w = canvas.parentElement?.clientWidth || window.innerWidth;
    const h = canvas.parentElement?.clientHeight || window.innerHeight;
    return { w: Math.max(1, w), h: Math.max(1, h) };
  }

  const initSize = getCanvasSize();
  const isTouchHardware =
    window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const isMobileInit = initSize.w / initSize.h < 0.85;
  const useLightGpu = isTouchHardware || isMobileInit;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !useLightGpu,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, useLightGpu ? 1.2 : 1.75));
  renderer.setSize(initSize.w, initSize.h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x030306);
  scene.fog = new THREE.FogExp2(0x040308, 0.042);

  const camera = new THREE.PerspectiveCamera(
    isMobileInit ? 52 : 45,
    initSize.w / initSize.h,
    0.1,
    120
  );
  camera.position.set(0, 1.5, 11);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x1a1c28, 1.4);
  scene.add(ambientLight);

  const rimLight = new THREE.DirectionalLight(0x8ea8ff, 2.2);
  rimLight.position.set(-6, 10, -8);
  scene.add(rimLight);

  const coolFill = new THREE.DirectionalLight(0x5268b8, 1.1);
  coolFill.position.set(7, 4, 6);
  scene.add(coolFill);

  const orbGlowLight = new THREE.PointLight(0xd946ef, 0, 22, 1.6);
  orbGlowLight.position.set(0, -4.5, 0);
  scene.add(orbGlowLight);

  // 1. Central Orb (dark obsidian -> iridescent glowing sphere)
  const orbUniforms = {
    uTime: { value: 0 },
    uGlow: { value: 0 },
  };

  const orbMaterial = new THREE.ShaderMaterial({
    uniforms: orbUniforms,
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uGlow;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.0);

        // Base dark obsidian with cool silver-blue rim
        vec3 baseDark = vec3(0.03, 0.03, 0.05) + vec3(0.32, 0.40, 0.65) * fresnel * 0.85;

        // Iridescent magenta / violet / cyan swirl
        float wave1 = sin(vUv.x * 10.0 + uTime * 1.4 + sin(vUv.y * 8.0 - uTime));
        float wave2 = cos(vUv.y * 12.0 - uTime * 1.1 + cos(vUv.x * 6.0 + uTime * 0.7));
        float mixFactor = 0.5 + 0.5 * sin((wave1 + wave2) * 1.5);

        vec3 magenta = vec3(0.92, 0.22, 0.78);
        vec3 cyan = vec3(0.18, 0.82, 0.96);
        vec3 violet = vec3(0.55, 0.24, 0.95);

        vec3 iri = mix(violet, magenta, mixFactor);
        iri = mix(iri, cyan, fresnel * 0.8 + 0.2 * sin(uTime + vUv.y * 6.0));
        iri += fresnel * vec3(0.95, 0.75, 1.0) * 0.9;

        vec3 finalColor = mix(baseDark, iri, uGlow);
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `,
  });

  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(1.85, useLightGpu ? 36 : 64, useLightGpu ? 36 : 64),
    orbMaterial
  );
  orb.position.set(0, 1.2, 0);
  scene.add(orb);

  // 2. Floating "Design®" plane behind the upper rim of the sphere
  const designCanvas = document.createElement('canvas');
  designCanvas.width = 512;
  designCanvas.height = 160;
  const dCtx = designCanvas.getContext('2d');
  dCtx.clearRect(0, 0, 512, 160);
  dCtx.fillStyle = 'rgba(255, 255, 255, 0.52)';
  dCtx.font = 'italic 300 92px "Cormorant Garamond", Georgia, serif';
  dCtx.textAlign = 'center';
  dCtx.textBaseline = 'middle';
  dCtx.fillText('Data®', 256, 84);

  const designTex = new THREE.CanvasTexture(designCanvas);
  const designPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.45),
    new THREE.MeshBasicMaterial({
      map: designTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    })
  );
  designPlane.position.set(0, 2.55, -2.4);
  scene.add(designPlane);

  // 3. Procedural Rocky Canyon Walls
  const rockMat = new THREE.MeshStandardMaterial({
    color: 0x16181f,
    roughness: 0.88,
    metalness: 0.12,
    flatShading: true,
  });

  function createRockWall(side) {
    const geo = new THREE.BoxGeometry(
      8,
      28,
      14,
      useLightGpu ? 6 : 10,
      useLightGpu ? 14 : 24,
      useLightGpu ? 6 : 10
    );
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const n =
        Math.sin(y * 0.65 + z * 0.4) * 0.9 +
        Math.cos(y * 1.4 - x * 0.7) * 0.45 +
        Math.sin(z * 1.1 + y * 0.3) * 0.5;
      pos.setXYZ(i, x + n * 0.65 * -side, y, z + n * 0.4);
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, rockMat);
    mesh.position.set(side * 6.8, -5, -1.5);
    return mesh;
  }

  const rockLeft = createRockWall(-1);
  const rockRight = createRockWall(1);
  if (isMobileInit) {
    rockLeft.position.x = -6.4;
    rockRight.position.x = 6.4;
  }
  scene.add(rockLeft);
  scene.add(rockRight);

  // Foreground / water-level rock islets
  const isletGeo = new THREE.DodecahedronGeometry(1.6, 1);
  const isletLeft = new THREE.Mesh(isletGeo, rockMat);
  isletLeft.position.set(-4.2, -11.2, 2.5);
  isletLeft.scale.set(1.6, 0.7, 1.2);
  scene.add(isletLeft);

  const isletRight = new THREE.Mesh(isletGeo, rockMat);
  isletRight.position.set(4.5, -11.4, 2.0);
  isletRight.scale.set(1.8, 0.65, 1.3);
  scene.add(isletRight);

  // 4. Glowing Energy Ring (ring2)
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xe9d5ff,
    transparent: true,
    opacity: 0.85,
  });
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.035, useLightGpu ? 10 : 16, useLightGpu ? 64 : 120),
    ringMat
  );
  ring.position.set(0, -5.5, 2.2);
  ring.rotation.set(Math.PI * 0.38, -0.35, 0.25);
  scene.add(ring);

  // 5. Reflective Black Water Plane
  const waterGeo = new THREE.PlaneGeometry(
    60,
    60,
    useLightGpu ? 10 : 32,
    useLightGpu ? 10 : 32
  );
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x050508,
    roughness: 0.14,
    metalness: 0.88,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -11.6, 0);
  scene.add(water);

  // 6. Sculpted Dark Hand Silhouette emerging from water on the left
  const handGroup = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.3), rockMat);
  handGroup.add(palm);
  for (let f = 0; f < 4; f++) {
    const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.75, 8), rockMat);
    finger.position.set(-0.24 + f * 0.16, 0.72, 0);
    finger.rotation.z = (f - 1.5) * -0.08;
    handGroup.add(finger);
  }
  handGroup.position.set(-2.6, -11.5, 3.8);
  handGroup.rotation.set(0.25, 0.4, -0.15);
  scene.add(handGroup);

  let scrollProgress = 0;
  let targetScroll = 0;
  let heroCenterRatio = 0.5;

  function setScrollProgress(p) {
    targetScroll = Math.max(0, Math.min(1, p));
  }

  function setHeroCenterY(docCenterY) {
    const h = getCanvasSize().h;
    if (h > 0 && Number.isFinite(docCenterY)) {
      heroCenterRatio = Math.max(0.15, Math.min(0.75, docCenterY / h));
    }
  }

  let lastResizeW = initSize.w;
  let lastResizeH = initSize.h;
  let resizePending = false;

  function applyResize() {
    resizePending = false;
    const { w, h } = getCanvasSize();
    if (w === lastResizeW && h === lastResizeH) return;
    lastResizeW = w;
    lastResizeH = h;
    const aspect = w / h;
    const isPortraitMobile = aspect < 0.85;
    const light = isTouchHardware || isPortraitMobile;
    camera.fov = isPortraitMobile ? 52 : 45;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, light ? 1.2 : 1.75));
    renderer.setSize(w, h, false);
    rockLeft.position.x = isPortraitMobile ? -6.4 : -6.8;
    rockRight.position.x = isPortraitMobile ? 6.4 : 6.8;
  }

  function handleResize() {
    if (resizePending) return;
    resizePending = true;
    requestAnimationFrame(applyResize);
  }

  window.addEventListener('resize', handleResize);
  window.visualViewport?.addEventListener('resize', handleResize);

  const clock = new THREE.Clock();
  let rafId = 0;
  let lastTime = 0;

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;
    const elapsed = clock.getElapsedTime();
    const dt = Math.min(elapsed - lastTime, 0.05);
    lastTime = elapsed;

    // Frame-rate-independent smooth scroll damping
    const damp = 1 - Math.exp(-12 * Math.max(dt, 0.001));
    scrollProgress += (targetScroll - scrollProgress) * damp;

    // Responsive framing + align 3D sphere directly behind Hero name at scroll = 0
    const isPortrait = camera.aspect < 0.85;
    const mobileZOffset = isPortrait ? (0.85 - camera.aspect) * 6.5 : 0;
    const startZ = 11.0 + mobileZOffset;
    const halfWorldHeight = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * startZ;
    const heroNdcY = 1 - 2 * heroCenterRatio;
    const orbStartY = THREE.MathUtils.clamp(1.2 + heroNdcY * halfWorldHeight, 0.5, 4.8);

    // Camera descends through canyon
    camera.position.y = THREE.MathUtils.lerp(1.5, -8.8, scrollProgress);
    camera.position.z = THREE.MathUtils.lerp(11.0, 9.2, scrollProgress) + mobileZOffset;
    camera.lookAt(0, THREE.MathUtils.lerp(1.2, -9.2, scrollProgress), 0);

    // Orb starts directly behind Hero name and smoothly descends along scroll
    orb.position.y = THREE.MathUtils.lerp(orbStartY, -8.4, scrollProgress);
    const glowFactor = THREE.MathUtils.smoothstep(scrollProgress, 0.2, 0.62);
    orbUniforms.uGlow.value = glowFactor;
    orbUniforms.uTime.value = elapsed;
    orbGlowLight.position.copy(orb.position);
    orbGlowLight.intensity = glowFactor * 14.0;

    // Design® plane fades as we descend
    designPlane.position.y = orbStartY + 1.35;
    designPlane.material.opacity = Math.max(0, 0.7 * (1 - scrollProgress * 3.5));

    // Ring sweeps diagonally up
    ring.position.y = THREE.MathUtils.lerp(-6.5, 2.5, scrollProgress);
    ring.rotation.z = 0.25 + elapsed * 0.08;

    renderer.render(scene, camera);
  }

  animate();

  return {
    setScrollProgress,
    setHeroCenterY,
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.visualViewport?.removeEventListener('resize', handleResize);
      renderer.dispose();
    },
  };
}
