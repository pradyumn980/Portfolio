import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3DOrb() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const isMobile = window.innerWidth < 768;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 220;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all orb elements
    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // 1. Central Geodesic Wireframe Sphere
    const sphereRadius = isMobile ? 55 : 75;
    const sphereGeom = new THREE.IcosahedronGeometry(sphereRadius, 3);
    const wireframeGeom = new THREE.WireframeGeometry(sphereGeom);

    const wireframeMaterial = new THREE.LineBasicMaterial({
      color: new THREE.Color("#06B6D4"),
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    const sphereWireframe = new THREE.LineSegments(wireframeGeom, wireframeMaterial);
    orbGroup.add(sphereWireframe);

    // 2. Vertex Glowing Points on the sphere
    const pointsMaterial = new THREE.PointsMaterial({
      color: new THREE.Color("#38BDF8"),
      size: isMobile ? 2.5 : 3.5,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const spherePoints = new THREE.Points(sphereGeom, pointsMaterial);
    orbGroup.add(spherePoints);

    // 3. Inner Pulsing Core Sphere
    const coreGeom = new THREE.IcosahedronGeometry(sphereRadius * 0.45, 2);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#8B5CF6"),
      wireframe: true,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });
    const coreSphere = new THREE.Mesh(coreGeom, coreMaterial);
    orbGroup.add(coreSphere);

    // 4. Orbital Cyber Rings
    const ring1Geom = new THREE.TorusGeometry(sphereRadius * 1.35, 0.8, 16, 100);
    const ring1Material = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#3B82F6"),
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Material);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    orbGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(sphereRadius * 1.5, 0.6, 16, 100);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#8B5CF6"),
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Material);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 3;
    orbGroup.add(ring2);

    // 5. Floating satellite particles orbiting the sphere
    const satelliteCount = isMobile ? 30 : 60;
    const satPositions = new Float32Array(satelliteCount * 3);
    const satAngles = new Float32Array(satelliteCount);
    const satRadii = new Float32Array(satelliteCount);
    const satSpeeds = new Float32Array(satelliteCount);
    const satYOffsets = new Float32Array(satelliteCount);

    for (let i = 0; i < satelliteCount; i++) {
      satAngles[i] = Math.random() * Math.PI * 2;
      satRadii[i] = sphereRadius * (1.1 + Math.random() * 0.7);
      satSpeeds[i] = (Math.random() * 0.01 + 0.005) * (Math.random() > 0.5 ? 1 : -1);
      satYOffsets[i] = (Math.random() - 0.5) * 50;

      satPositions[i * 3] = Math.cos(satAngles[i]) * satRadii[i];
      satPositions[i * 3 + 1] = satYOffsets[i];
      satPositions[i * 3 + 2] = Math.sin(satAngles[i]) * satRadii[i];
    }

    const satGeom = new THREE.BufferGeometry();
    satGeom.setAttribute("position", new THREE.BufferAttribute(satPositions, 3));
    const satMat = new THREE.PointsMaterial({
      color: new THREE.Color("#22D3EE"),
      size: 3,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const satellites = new THREE.Points(satGeom, satMat);
    orbGroup.add(satellites);

    // Mouse Tracking for gyro/interactive rotation
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      mouse.targetX = (clientX / width) * 2 - 1;
      mouse.targetY = -(clientY / height) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    // Render loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse tilt
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Rotate whole group
      orbGroup.rotation.y = elapsedTime * 0.15 + mouse.x * 0.5;
      orbGroup.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1 + mouse.y * 0.3;

      // Pulse and counter-rotate inner core
      const pulseScale = 1 + Math.sin(elapsedTime * 2) * 0.08;
      coreSphere.scale.set(pulseScale, pulseScale, pulseScale);
      coreSphere.rotation.y = -elapsedTime * 0.3;
      coreSphere.rotation.z = elapsedTime * 0.2;

      // Rotate rings on unique axes
      ring1.rotation.z = elapsedTime * 0.25;
      ring2.rotation.z = -elapsedTime * 0.2;

      // Update orbital satellites
      const positionsAttr = satGeom.attributes.position as THREE.BufferAttribute;
      const array = positionsAttr.array as Float32Array;
      for (let i = 0; i < satelliteCount; i++) {
        satAngles[i] += satSpeeds[i];
        array[i * 3] = Math.cos(satAngles[i]) * satRadii[i];
        array[i * 3 + 1] = satYOffsets[i] + Math.sin(elapsedTime + i) * 6;
        array[i * 3 + 2] = Math.sin(satAngles[i]) * satRadii[i];
      }
      positionsAttr.needsUpdate = true;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      sphereGeom.dispose();
      wireframeGeom.dispose();
      wireframeMaterial.dispose();
      pointsMaterial.dispose();
      coreGeom.dispose();
      coreMaterial.dispose();
      ring1Geom.dispose();
      ring1Material.dispose();
      ring2Geom.dispose();
      ring2Material.dispose();
      satGeom.dispose();
      satMat.dispose();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center z-0 opacity-80"
      aria-hidden="true"
    />
  );
}
