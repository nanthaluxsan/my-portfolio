import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const AnimatedBackground = () => {
  const bgRef = useRef(null);

  useEffect(() => {
    // Scene and Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x22153c);
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 120;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    bgRef.current.appendChild(renderer.domElement);

    // Points
    const numPoints = 100;
    const positions = new Float32Array(numPoints * 3);
    const velocities = [];

    for (let i = 0; i < numPoints; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200;
      velocities.push({
        x: (Math.random() - 0.5) * 0.2,
        y: (Math.random() - 0.5) * 0.2,
        z: (Math.random() - 0.5) * 0.2,
      });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0x1b5e8b, size: 2 });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x1b5e8b,
      transparent: true,
      opacity: 0.2,
    });
    const lineGroup = new THREE.Group();
    scene.add(lineGroup);

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Update point positions
      const pos = geometry.attributes.position.array;
      for (let i = 0; i < numPoints; i++) {
        pos[i * 3] += velocities[i].x;
        pos[i * 3 + 1] += velocities[i].y;
        pos[i * 3 + 2] += velocities[i].z;

        // Bounce back
        for (let j = 0; j < 3; j++) {
          if (pos[i * 3 + j] > 100 || pos[i * 3 + j] < -100) velocities[i][["x", "y", "z"][j]] *= -1;
        }
      }
      geometry.attributes.position.needsUpdate = true;

      // Clear previous lines
      lineGroup.clear();

      // Connect points if close
      for (let i = 0; i < numPoints; i++) {
        for (let j = i + 1; j < numPoints; j++) {
          const dx = pos[i * 3] - pos[j * 3];
          const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
          const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 25) {
            const geometryLine = new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]),
              new THREE.Vector3(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]),
            ]);
            const line = new THREE.Line(geometryLine, lineMaterial);
            lineGroup.add(line);
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return <div ref={bgRef} className="absolute inset-0 -z-10" />;
};

export default AnimatedBackground;
