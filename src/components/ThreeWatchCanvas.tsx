import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeWatchCanvasProps {
  preset?: 'chronograph' | 'skeleton' | 'minimal' | 'smart' | 'luxury';
  dialColor?: string;
  bezelColor?: string;
  accentColor?: string;
  strapColor?: string;
  interactive?: boolean;
  className?: string;
}

export const ThreeWatchCanvas: React.FC<ThreeWatchCanvasProps> = ({
  preset = 'chronograph',
  dialColor = '#121316',
  bezelColor = '#2B2E33',
  accentColor = '#C0C0C0',
  strapColor = '#1E2023',
  interactive = true,
  className = 'w-full h-full min-h-[220px]',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const watchGroupRef = useRef<THREE.Group | null>(null);
  const hourHandRef = useRef<THREE.Mesh | null>(null);
  const minuteHandRef = useRef<THREE.Mesh | null>(null);
  const secondHandRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup - Positioned to ensure entire watch & straps fit 100% in view
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.8);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. Lights - Metallic Sharp Steamy Steel & Silver Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // Key Light: Sharp White Chrome
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    // Rim Light: Cool Steel Metallic Reflection
    const rimLight = new THREE.DirectionalLight(0x94a3b8, 2.0);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    // Sharp Silver Specular Highlight
    const silverAccentLight = new THREE.DirectionalLight(0xe2e8f0, 1.8);
    silverAccentLight.position.set(2, -4, 2);
    scene.add(silverAccentLight);

    // Soft top fill
    const topLight = new THREE.PointLight(0xffffff, 1.2, 10);
    topLight.position.set(0, 4, 3);
    scene.add(topLight);

    // 5. Watch Group Construction
    const watchGroup = new THREE.Group();
    watchGroupRef.current = watchGroup;

    // Materials
    const bezelMat = new THREE.MeshStandardMaterial({
      color: bezelColor,
      metalness: 0.9,
      roughness: 0.25,
    });

    const dialMat = new THREE.MeshStandardMaterial({
      color: dialColor,
      metalness: 0.4,
      roughness: 0.6,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      metalness: 0.95,
      roughness: 0.1,
    });

    const strapMat = new THREE.MeshStandardMaterial({
      color: strapColor,
      metalness: preset === 'smart' ? 0.2 : 0.8,
      roughness: preset === 'smart' ? 0.7 : 0.3,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      ior: 1.5,
      reflectivity: 0.8,
    });

    // --- A. Watch Case Outer Ring ---
    const caseGeo = new THREE.CylinderGeometry(1.85, 1.85, 0.35, 64);
    const caseMesh = new THREE.Mesh(caseGeo, bezelMat);
    caseMesh.rotation.x = Math.PI / 2;
    watchGroup.add(caseMesh);

    // Bezel Rim
    const bezelGeo = new THREE.TorusGeometry(1.86, 0.08, 16, 64);
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.18;
    watchGroup.add(bezelMesh);

    // --- B. Dial ---
    const dialGeo = new THREE.CylinderGeometry(1.7, 1.7, 0.05, 64);
    const dialMesh = new THREE.Mesh(dialGeo, dialMat);
    dialMesh.rotation.x = Math.PI / 2;
    dialMesh.position.z = 0.14;
    watchGroup.add(dialMesh);

    // Dial Hour Markers (12 ticks)
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const isQuarter = i % 3 === 0;
      const markerGeo = new THREE.BoxGeometry(
        isQuarter ? 0.08 : 0.04,
        isQuarter ? 0.24 : 0.15,
        0.04
      );
      const markerMesh = new THREE.Mesh(markerGeo, accentMat);
      const radius = 1.45;
      markerMesh.position.x = Math.sin(angle) * radius;
      markerMesh.position.y = Math.cos(angle) * radius;
      markerMesh.position.z = 0.18;
      markerMesh.rotation.z = -angle;
      watchGroup.add(markerMesh);
    }

    // --- C. Hands ---
    // Center Cap
    const capGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16);
    const capMesh = new THREE.Mesh(capGeo, accentMat);
    capMesh.rotation.x = Math.PI / 2;
    capMesh.position.z = 0.25;
    watchGroup.add(capMesh);

    // Hour Hand
    const hourHandGeo = new THREE.BoxGeometry(0.08, 0.9, 0.02);
    hourHandGeo.translate(0, 0.45, 0);
    const hourHandMesh = new THREE.Mesh(hourHandGeo, accentMat);
    hourHandMesh.position.z = 0.22;
    watchGroup.add(hourHandMesh);
    hourHandRef.current = hourHandMesh;

    // Minute Hand
    const minuteHandGeo = new THREE.BoxGeometry(0.06, 1.3, 0.02);
    minuteHandGeo.translate(0, 0.65, 0);
    const minuteHandMesh = new THREE.Mesh(minuteHandGeo, accentMat);
    minuteHandMesh.position.z = 0.24;
    watchGroup.add(minuteHandMesh);
    minuteHandRef.current = minuteHandMesh;

    // Second Hand
    const secondHandGeo = new THREE.BoxGeometry(0.025, 1.45, 0.015);
    secondHandGeo.translate(0, 0.7, 0);
    const secMat = new THREE.MeshBasicMaterial({ color: preset === 'smart' ? 0x00f0ff : 0xe2e8f0 });
    const secondHandMesh = new THREE.Mesh(secondHandGeo, secMat);
    secondHandMesh.position.z = 0.26;
    watchGroup.add(secondHandMesh);
    secondHandRef.current = secondHandMesh;

    // --- D. Preset specific details ---
    if (preset === 'chronograph') {
      // 2 Sub-dials
      const subDialGeo = new THREE.CircleGeometry(0.4, 32);
      const subMat = new THREE.MeshStandardMaterial({ color: '#1a1c20', roughness: 0.5 });

      const sub1 = new THREE.Mesh(subDialGeo, subMat);
      sub1.position.set(-0.6, 0, 0.17);
      watchGroup.add(sub1);

      const sub2 = new THREE.Mesh(subDialGeo, subMat);
      sub2.position.set(0.6, 0, 0.17);
      watchGroup.add(sub2);

      // Pusher buttons on side
      const buttonGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.3, 16);
      const btn1 = new THREE.Mesh(buttonGeo, bezelMat);
      btn1.position.set(1.95, 0.6, 0);
      btn1.rotation.z = Math.PI / 2;
      watchGroup.add(btn1);

      const btn2 = new THREE.Mesh(buttonGeo, bezelMat);
      btn2.position.set(1.95, -0.6, 0);
      btn2.rotation.z = Math.PI / 2;
      watchGroup.add(btn2);
    } else if (preset === 'skeleton') {
      // Inner gear rings visible
      const gearGeo = new THREE.TorusGeometry(0.8, 0.08, 12, 24);
      const gearMat = new THREE.MeshStandardMaterial({ color: '#8a929a', metalness: 0.95 });
      const gear1 = new THREE.Mesh(gearGeo, gearMat);
      gear1.position.set(-0.2, 0.2, 0.16);
      watchGroup.add(gear1);
    } else if (preset === 'smart') {
      // Glowing ring around screen
      const ringGeo = new THREE.TorusGeometry(1.6, 0.03, 16, 64);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.z = 0.19;
      watchGroup.add(ring);
    }

    // --- E. Crown (Side Knob) ---
    const crownGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.35, 16);
    const crownMesh = new THREE.Mesh(crownGeo, bezelMat);
    crownMesh.position.set(1.98, 0, 0);
    crownMesh.rotation.z = Math.PI / 2;
    watchGroup.add(crownMesh);

    // --- F. Sapphire Glass Cover ---
    const glassGeo = new THREE.CylinderGeometry(1.82, 1.82, 0.04, 64);
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.rotation.x = Math.PI / 2;
    glassMesh.position.z = 0.28;
    watchGroup.add(glassMesh);

    // --- G. Steel Bracelet Links (Top & Bottom) ---
    const linkCount = 5;
    for (let i = 0; i < linkCount; i++) {
      const linkGeo = new THREE.BoxGeometry(1.6 - i * 0.08, 0.3, 0.16);
      const topLink = new THREE.Mesh(linkGeo, strapMat);
      topLink.position.set(0, 2.0 + i * 0.32, -i * 0.1);
      watchGroup.add(topLink);

      const botLink = new THREE.Mesh(linkGeo, strapMat);
      botLink.position.set(0, -2.0 - i * 0.32, -i * 0.1);
      watchGroup.add(botLink);
    }

    scene.add(watchGroup);

    // Scale group to guarantee 100% full watch and strap visibility
    watchGroup.scale.set(0.85, 0.85, 0.85);

    // Default slight angle tilt for 3D realism
    watchGroup.rotation.x = -0.3;
    watchGroup.rotation.y = 0.25;

    // 6. Interaction handling (Mouse drag / tilt hover)
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotY = 0.25;
    let targetRotX = -0.3;

    const handleMouseDown = (e: MouseEvent) => {
      if (!interactive) return;
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      if (isDragging) {
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        targetRotY += deltaX * 0.008;
        targetRotX += deltaY * 0.008;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
      } else {
        // Subtle tilt on hover
        const rect = container.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = relX * 0.8;
        targetRotX = -0.3 + relY * 0.5;
      }
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domEl = container;
    domEl.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Touch events for mobile touch screen rotation
    const handleTouchStart = (e: TouchEvent) => {
      if (!interactive || !e.touches[0]) return;
      isDragging = true;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!interactive || !isDragging || !e.touches[0]) return;
      const deltaX = e.touches[0].clientX - prevMouseX;
      const deltaY = e.touches[0].clientY - prevMouseY;
      targetRotY += deltaX * 0.008;
      targetRotX += deltaY * 0.008;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    domEl.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // 7. Animation loop
    let reqId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation to target rotations
      if (watchGroupRef.current) {
        if (!isDragging) {
          targetRotY += 0.003; // Gentle floating continuous spin
        }
        watchGroupRef.current.rotation.y += (targetRotY - watchGroupRef.current.rotation.y) * 0.08;
        watchGroupRef.current.rotation.x += (targetRotX - watchGroupRef.current.rotation.x) * 0.08;
      }

      // Live hands movement
      const date = new Date();
      const secs = date.getSeconds() + date.getMilliseconds() / 1000;
      const mins = date.getMinutes() + secs / 60;
      const hrs = (date.getHours() % 12) + mins / 60;

      if (secondHandRef.current) {
        secondHandRef.current.rotation.z = - (secs / 60) * Math.PI * 2;
      }
      if (minuteHandRef.current) {
        minuteHandRef.current.rotation.z = - (mins / 60) * Math.PI * 2;
      }
      if (hourHandRef.current) {
        hourHandRef.current.rotation.z = - (hrs / 12) * Math.PI * 2;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 300;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      domEl.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [preset, dialColor, bezelColor, accentColor, strapColor, interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative cursor-grab active:cursor-grabbing select-none ${className}`}
    />
  );
};
