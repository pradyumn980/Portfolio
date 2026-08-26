import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // 1. Multi-layered 3D Particles / Starfield
    const particleCount = isMobile ? 300 : prefersReducedMotion ? 400 : 900;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    const palette = [
      new THREE.Color("#3B82F6"), // Blue
      new THREE.Color("#06B6D4"), // Cyan
      new THREE.Color("#8B5CF6"), // Purple
      new THREE.Color("#38BDF8"), // Sky Blue
      new THREE.Color("#64748B"), // Slate
    ];

    for (let i = 0; i < particleCount; i++) {
      // Spread in 3D volume
      positions[i * 3] = (Math.random() - 0.5) * 1400;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 1400;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1000 - 100;

      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      scales[i] = Math.random() * 2 + 1;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Custom circle particle texture for soft glow
    const getParticleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.3, "rgba(56, 189, 248, 0.8)");
      gradient.addColorStop(0.7, "rgba(6, 182, 212, 0.2)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const particleTexture = getParticleTexture();

    const particleMaterial = new THREE.PointsMaterial({
      size: 4,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      map: particleTexture || undefined,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 2. Floating 3D Wireframe Cyber Geometries
    const meshes: Array<{
      mesh: THREE.Mesh | THREE.LineSegments;
      baseX: number;
      baseY: number;
      baseZ: number;
      rotSpeedX: number;
      rotSpeedY: number;
      rotSpeedZ: number;
      floatSpeed: number;
      floatOffset: number;
    }> = [];

    const geomCount = isMobile ? 3 : 7;
    const geometries = [
      new THREE.IcosahedronGeometry(25, 0),
      new THREE.OctahedronGeometry(22, 0),
      new THREE.TorusGeometry(20, 4, 8, 20),
      new THREE.TetrahedronGeometry(26, 0),
    ];

    const wireframeColors = ["#06B6D4", "#3B82F6", "#8B5CF6", "#22D3EE"];

    for (let i = 0; i < geomCount; i++) {
      const geom = geometries[i % geometries.length];
      const wireframe = new THREE.WireframeGeometry(geom);
      const color = wireframeColors[i % wireframeColors.length];
      const lineMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
      });

      const line = new THREE.LineSegments(wireframe, lineMaterial);

      const baseX = (Math.random() - 0.5) * 900;
      const baseY = (Math.random() - 0.5) * 800;
      const baseZ = (Math.random() - 0.5) * 500 - 150;

      line.position.set(baseX, baseY, baseZ);
      scene.add(line);

      meshes.push({
        mesh: line,
        baseX,
        baseY,
        baseZ,
        rotSpeedX: (Math.random() - 0.5) * 0.006,
        rotSpeedY: (Math.random() - 0.5) * 0.008,
        rotSpeedZ: (Math.random() - 0.5) * 0.005,
        floatSpeed: 0.001 + Math.random() * 0.0015,
        floatOffset: Math.random() * Math.PI * 2,
      });
    }

    // Interactive mouse tracking with smooth damping
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scroll = { y: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scroll.targetY = window.scrollY;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth interpolation for mouse & scroll
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
      scroll.y += (scroll.targetY - scroll.y) * 0.08;

      // Scroll camera movement & mouse tilt parallax
      const scrollFactor = scroll.y * 0.15;
      camera.position.x = mouse.x * 35;
      camera.position.y = -scrollFactor * 0.4 + mouse.y * 30;
      camera.lookAt(0, -scrollFactor * 0.4, 0);

      // Rotate particle cloud gently
      particles.rotation.y = elapsedTime * 0.02 + mouse.x * 0.05;
      particles.rotation.x = mouse.y * 0.05;

      // Animate floating wireframes
      meshes.forEach((item) => {
        item.mesh.rotation.x += item.rotSpeedX;
        item.mesh.rotation.y += item.rotSpeedY;
        item.mesh.rotation.z += item.rotSpeedZ;

        item.mesh.position.y =
          item.baseY + Math.sin(elapsedTime * item.floatSpeed * 1000 + item.floatOffset) * 20;
        item.mesh.position.x =
          item.baseX + Math.cos(elapsedTime * item.floatSpeed * 600 + item.floatOffset) * 15;
      });

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      // Cleanup WebGL resources
      particleGeometry.dispose();
      particleMaterial.dispose();
      if (particleTexture) particleTexture.dispose();
      geometries.forEach((g) => g.dispose());
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
