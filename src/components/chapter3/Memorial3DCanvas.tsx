import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MEMORIAL_PLAQUES } from '../../content/chapter3Memorial';
import type { MemorialPlaque } from '../../types/content';
import { FpsWatchdog } from '../../engine/webglCapabilities';
import { ParticleTransitionBridge } from './ParticleTransitionBridge';

interface Memorial3DCanvasProps {
  extraCandles: number;
  holdProgress?: number;
  onSelectPlaque: (plaque: MemorialPlaque) => void;
  onFpsFallback: () => void;
}

export const Memorial3DCanvas: React.FC<Memorial3DCanvasProps> = ({
  extraCandles,
  holdProgress = 0,
  onSelectPlaque,
  onFpsFallback,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const targetYawRef = useRef(0);
  const addCandleFnRef = useRef<(() => void) | null>(null);
  const prevExtraCandlesRef = useRef(extraCandles);
  const holdProgressRef = useRef(holdProgress);

  useEffect(() => {
    holdProgressRef.current = holdProgress;
  }, [holdProgress]);

  useEffect(() => {
    if (extraCandles > prevExtraCandlesRef.current) {
      addCandleFnRef.current?.();
    }
    prevExtraCandlesRef.current = extraCandles;
  }, [extraCandles]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      onFpsFallback();
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x141413, 1);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x141413, 0.042);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 60);
    camera.position.set(0, 2.1, 9.5);

    // Ánh sáng tối giản trang nghiêm
    const ambientLight = new THREE.AmbientLight(0xeae6df, 0.35);
    scene.add(ambientLight);
    const warmPoint = new THREE.PointLight(0xc59b5f, 2.2, 24);
    warmPoint.position.set(0, 3.6, 2.5);
    scene.add(warmPoint);

    // Mặt nước tĩnh phản chiếu nhẹ phía dưới
    const waterGeo = new THREE.PlaneGeometry(40, 28, 1, 1);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0e0e0d,
      roughness: 0.18,
      metalness: 0.72,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.y = -1.2;
    scene.add(waterMesh);

    // Vòng sóng đồng tâm trung tâm khi người xem giữ 3 giây thắp nến
    const rippleGeo = new THREE.RingGeometry(0.18, 0.23, 48);
    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0xc59b5f,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const rippleMesh = new THREE.Mesh(rippleGeo, rippleMat);
    rippleMesh.rotation.x = -Math.PI / 2;
    rippleMesh.position.set(0, -1.16, 4.2);
    scene.add(rippleMesh);

    // Vòng cung 7 tấm bia kính mờ / đá tối viền đồng mảnh
    const plaqueMeshes: THREE.Mesh[] = [];
    const plaqueGeo = new THREE.BoxGeometry(1.55, 2.85, 0.08);
    const edgesGeo = new THREE.EdgesGeometry(plaqueGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0xc59b5f,
      transparent: true,
      opacity: 0.55,
    });

    const plaqueMaterials: THREE.MeshStandardMaterial[] = [];
    const arcRadius = 7.4;
    const total = MEMORIAL_PLAQUES.length;

    MEMORIAL_PLAQUES.forEach((plaque, i) => {
      const ratio = total > 1 ? i / (total - 1) - 0.5 : 0;
      const angle = ratio * 1.15;
      const mat = new THREE.MeshStandardMaterial({
        color: 0x1e1d1b,
        roughness: 0.38,
        metalness: 0.25,
        transparent: true,
        opacity: 0.92,
      });
      plaqueMaterials.push(mat);

      const mesh = new THREE.Mesh(plaqueGeo, mat);
      mesh.position.set(
        Math.sin(angle) * arcRadius,
        0.35,
        -Math.cos(angle) * arcRadius + 3.2
      );
      mesh.rotation.y = -angle;
      mesh.userData = { plaque };

      const wireframe = new THREE.LineSegments(edgesGeo, edgeMat);
      mesh.add(wireframe);
      scene.add(mesh);
      plaqueMeshes.push(mesh);
    });

    // Hệ thống ánh nến lung linh dịu bằng Points + Custom Shader
    const maxCandles = 120;
    const baseCandleCount = 48;
    let activeCandles = baseCandleCount;

    const candlePositions = new Float32Array(maxCandles * 3);
    const candlePhases = new Float32Array(maxCandles);

    for (let i = 0; i < maxCandles; i++) {
      const angle = ((i * 1.73) % 1.4) - 0.7;
      const dist = 2.2 + ((i * 0.618) % 1) * 4.4;
      candlePositions[i * 3] = Math.sin(angle) * dist;
      candlePositions[i * 3 + 1] = -1.06;
      candlePositions[i * 3 + 2] = 5.4 - dist * 0.9;
      candlePhases[i] = i * 0.9;
    }

    const candleGeo = new THREE.BufferGeometry();
    candleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(candlePositions, 3)
    );
    candleGeo.setAttribute('aPhase', new THREE.BufferAttribute(candlePhases, 1));
    candleGeo.setDrawRange(0, activeCandles);

    const candleMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        attribute float aPhase;
        varying float vPhase;
        void main() {
          vPhase = aPhase;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = 18.0 * (10.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying float vPhase;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float flicker = 0.84 + 0.16 * sin(uTime * 2.6 + vPhase);
          float glow = smoothstep(0.5, 0.0, dist);
          vec3 col = mix(vec3(0.77, 0.61, 0.37), vec3(1.0, 0.88, 0.65), glow);
          gl_FragColor = vec4(col, glow * flicker * 0.85);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const candlePoints = new THREE.Points(candleGeo, candleMat);
    scene.add(candlePoints);

    addCandleFnRef.current = () => {
      if (activeCandles < maxCandles) {
        // Đặt ngọn nến mới ngay trung tâm phía trước mặt nước
        const idx = activeCandles;
        candlePositions[idx * 3] = (Math.random() - 0.5) * 1.4;
        candlePositions[idx * 3 + 1] = -1.04;
        candlePositions[idx * 3 + 2] = 4.2 + (Math.random() - 0.5) * 0.6;
        (candleGeo.attributes.position as THREE.BufferAttribute).needsUpdate =
          true;
        activeCandles += 1;
        candleGeo.setDrawRange(0, activeCandles);
      }
    };

    // Tương tác chuột & Raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerXNorm = 0;
    let pointerYNorm = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragAccum = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer!.domElement.getBoundingClientRect();
      pointerXNorm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerYNorm = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        dragAccum += Math.abs(dx);
        targetYawRef.current = Math.max(
          -0.55,
          Math.min(0.55, targetYawRef.current - dx * 0.0022)
        );
        dragStartX = e.clientX;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragAccum = 0;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (dragAccum > 6) return;

      const rect = renderer!.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const hits = raycaster.intersectObjects(plaqueMeshes, false);
      if (hits.length > 0) {
        const hitPlaque = hits[0]!.object.userData.plaque as
          | MemorialPlaque
          | undefined;
        if (hitPlaque) {
          onSelectPlaque(hitPlaque);
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointermove', onPointerMove);
    domEl.addEventListener('pointerdown', onPointerDown);
    domEl.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const watchdog = new FpsWatchdog();
    watchdog.reset(performance.now());

    let isVisible = true;
    const visibilityObs = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    visibilityObs.observe(container);

    let currentYaw = 0;
    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      if (isVisible) {
        watchdog.tick(now, onFpsFallback);

        candleMat.uniforms.uTime!.value = (now - startTime) * 0.001;

        const hp = holdProgressRef.current;
        warmPoint.intensity = 2.2 + hp * 3.8;
        if (hp > 0.01) {
          const s = 1 + hp * 6.5;
          rippleMesh.scale.set(s, s, 1);
          rippleMat.opacity = (1 - hp * 0.65) * 0.7;
        } else {
          rippleMat.opacity = 0;
        }

        const desiredYaw = targetYawRef.current + pointerXNorm * 0.12;
        currentYaw += (desiredYaw - currentYaw) * 0.045;
        camera.position.x = Math.sin(currentYaw) * 1.4;
        camera.position.y +=
          (2.1 + pointerYNorm * 0.25 - camera.position.y) * 0.04;
        camera.lookAt(currentYaw * 3.5, 0.3, -1.8);

        renderer!.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      visibilityObs.disconnect();
      window.removeEventListener('resize', onResize);
      domEl.removeEventListener('pointermove', onPointerMove);
      domEl.removeEventListener('pointerdown', onPointerDown);
      domEl.removeEventListener('pointerup', onPointerUp);

      plaqueGeo.dispose();
      edgesGeo.dispose();
      edgeMat.dispose();
      plaqueMaterials.forEach((m) => m.dispose());
      waterGeo.dispose();
      waterMat.dispose();
      rippleGeo.dispose();
      rippleMat.dispose();
      candleGeo.dispose();
      candleMat.dispose();

      if (renderer) {
        renderer.dispose();
        if (domEl.parentNode === container) {
          container.removeChild(domEl);
        }
      }
    };
  }, [onSelectPlaque, onFpsFallback]);

  const panBy = (delta: number) => {
    targetYawRef.current = Math.max(
      -0.55,
      Math.min(0.55, targetYawRef.current + delta)
    );
  };

  return (
    <div className="relative w-full h-[78svh] min-h-[520px] bg-[#141413]">
      <ParticleTransitionBridge />
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Nút lia trái/phải trực quan */}
      <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => panBy(-0.22)}
          className="pointer-events-auto p-2.5 border border-[var(--rule-dark)] bg-[#141413]/80 text-[#EAE6DF] hover:border-[var(--accent-brass)] transition-colors cursor-pointer"
          aria-label="Lia góc nhìn sang trái"
        >
          <ChevronLeft size={18} strokeWidth={1.25} />
        </button>
        <button
          type="button"
          onClick={() => panBy(0.22)}
          className="pointer-events-auto p-2.5 border border-[var(--rule-dark)] bg-[#141413]/80 text-[#EAE6DF] hover:border-[var(--accent-brass)] transition-colors cursor-pointer"
          aria-label="Lia góc nhìn sang phải"
        >
          <ChevronRight size={18} strokeWidth={1.25} />
        </button>
      </div>

      <div className="pointer-events-none absolute top-4 left-4 px-3 py-1.5 bg-[#141413]/80 border border-[var(--rule-dark)] meta-label text-[10px] text-[#9E988E]">
        RÊ CHUỘT ĐỂ QUAN SÁT · BẤM VÀO TẤM BIA ĐỂ ĐỌC TRÍCH YẾU
      </div>
    </div>
  );
};
