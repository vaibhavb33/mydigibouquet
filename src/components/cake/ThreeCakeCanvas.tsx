"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import {
  CANDLE_COLORS,
  VIRTUAL_CAKES,
  type CandleStyle,
  type CandleType,
} from "@/data/bouquet-data";

export interface ThreeCakeCanvasProps {
  cakeId: string;
  candleType?: CandleType;
  candleStyle?: CandleStyle;
  candleColor?: string;
  candleCount?: number;
  candleDigits?: string;
  lit?: boolean;
  interactive?: boolean;
  size?: "card" | "md" | "lg";
  className?: string;
}

function makeCandleTexture(
  style: CandleStyle,
  hex: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = hex;
    ctx.fillRect(0, 0, 128, 256);

    if (style === "spiral") {
      ctx.fillStyle = accentHex;
      for (let y = -128; y < 384; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(128, y + 72);
        ctx.lineTo(128, y + 90);
        ctx.lineTo(0, y + 18);
        ctx.closePath();
        ctx.fill();
      }
    } else if (style === "polka") {
      ctx.fillStyle = "#ffffff";
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 4; col++) {
          const offsetX = row % 2 === 0 ? 16 : 32;
          ctx.beginPath();
          ctx.arc(offsetX + col * 32, 16 + row * 32, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (style === "two-tone") {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 128, 128, 128);
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.fillRect(0, 124, 128, 8);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function makeDigitTexture(
  digit: string,
  hex: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Cream plaque with colored border + bold festive digit
    ctx.fillStyle = "#fffaf2";
    ctx.fillRect(0, 0, 256, 320);

    ctx.strokeStyle = hex;
    ctx.lineWidth = 22;
    ctx.strokeRect(14, 14, 228, 292);

    ctx.fillStyle = hex;
    ctx.font = "bold 210px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(digit, 132, 168);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.strokeText(digit, 128, 164);

    ctx.fillStyle = hex;
    ctx.fillText(digit, 128, 164);
  }
  return new THREE.CanvasTexture(canvas);
}

export function ThreeCakeCanvas({
  cakeId,
  candleType = "classic",
  candleStyle = "plain",
  candleColor = "pink",
  candleCount = 5,
  candleDigits = "",
  lit = false,
  interactive = true,
  size = "lg",
  className = "",
}: ThreeCakeCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const cake =
    VIRTUAL_CAKES.find((c) => c.id === cakeId) ?? VIRTUAL_CAKES[0];
  const colorMeta =
    CANDLE_COLORS.find((c) => c.id === candleColor) ?? CANDLE_COLORS[0];

  const sizeClass =
    size === "card"
      ? "aspect-square w-full max-w-[184px] overflow-hidden"
      : size === "md"
      ? "aspect-square w-full max-w-[350px] overflow-hidden"
      : "aspect-square w-full max-w-[420px] overflow-hidden";

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
      });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const width = Math.max(host.clientWidth, 140);
    const height = Math.max(host.clientHeight, 140);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    if (size === "card") {
      camera.position.set(0, 2.35, 5.95);
      camera.lookAt(0, 0.24, 0);
    } else {
      camera.position.set(0, 2.85, 6.25);
      camera.lookAt(0, 0.58, 0);
    }

    // Lighting
    const ambient = new THREE.AmbientLight(0xfff8ef, lit ? 0.65 : 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, lit ? 0.85 : 1.45);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd7e8ff, 0.55);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Ceramic pedestal stand
    const standMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xfbf7f0,
        roughness: 0.25,
        metalness: 0.05,
      })
    );
    const plate = new THREE.Mesh(
      track(new THREE.CylinderGeometry(1.75, 1.68, 0.14, 48)),
      standMat
    );
    plate.position.y = -0.05;
    root.add(plate);

    const stem = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.28, 0.45, 0.65, 32)),
      standMat
    );
    stem.position.y = -0.44;
    root.add(stem);

    const foot = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.82, 0.92, 0.12, 36)),
      standMat
    );
    foot.position.y = -0.78;
    root.add(foot);

    // Cake body (frosting)
    const frostingMat = track(
      new THREE.MeshStandardMaterial({
        color: cake.frostingHex,
        roughness: 0.65,
      })
    );
    const cakeBody = new THREE.Mesh(
      track(new THREE.CylinderGeometry(1.36, 1.4, 1.05, 48)),
      frostingMat
    );
    cakeBody.position.y = 0.55;
    root.add(cakeBody);

    // Subtle mid sponge band
    const spongeBand = new THREE.Mesh(
      track(new THREE.CylinderGeometry(1.375, 1.375, 0.14, 48)),
      track(
        new THREE.MeshStandardMaterial({
          color: cake.spongeHex,
          roughness: 0.8,
        })
      )
    );
    spongeBand.position.y = 0.55;
    root.add(spongeBand);

    // Top drip glaze cap + drips
    const dripMat = track(
      new THREE.MeshStandardMaterial({
        color: cake.dripHex,
        roughness: 0.32,
      })
    );
    const topGlaze = new THREE.Mesh(
      track(new THREE.CylinderGeometry(1.37, 1.38, 0.12, 48)),
      dripMat
    );
    topGlaze.position.y = 1.06;
    root.add(topGlaze);

    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const len = 0.22 + (i % 3) * 0.12;
      const drip = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.065, 0.05, len, 12)),
        dripMat
      );
      drip.position.set(
        Math.cos(angle) * 1.35,
        1.03 - len / 2,
        Math.sin(angle) * 1.35
      );
      root.add(drip);
    }

    // Whipped rosettes & flavor garnish ring
    const rosetteMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xfffaf4,
        roughness: 0.5,
      })
    );
    const garnishMat = track(
      new THREE.MeshStandardMaterial({
        color: cake.garnishHex,
        roughness: 0.35,
      })
    );

    const rosetteGeo = track(new THREE.SphereGeometry(0.14, 16, 14));
    const garnishGeo = track(new THREE.SphereGeometry(0.11, 16, 14));

    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const ros = new THREE.Mesh(rosetteGeo, rosetteMat);
      ros.scale.y = 0.8;
      ros.position.set(Math.cos(a) * 1.12, 1.16, Math.sin(a) * 1.12);
      root.add(ros);

      const gar = new THREE.Mesh(garnishGeo, garnishMat);
      gar.scale.y = 1.18;
      gar.position.set(Math.cos(a + 0.31) * 1.05, 1.2, Math.sin(a + 0.31) * 1.05);
      root.add(gar);
    }

    // Flames list for subtle flicker animation
    const flames: THREE.Group[] = [];

    const addFlame = (parent: THREE.Group, x: number, y: number, z: number) => {
      // Wick
      const wick = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.014, 0.014, 0.1, 8)),
        track(new THREE.MeshStandardMaterial({ color: 0x2b211b }))
      );
      wick.position.set(x, y + 0.04, z);
      parent.add(wick);

      if (!lit) return;

      const flameGroup = new THREE.Group();
      flameGroup.position.set(x, y + 0.16, z);

      const outer = new THREE.Mesh(
        track(new THREE.ConeGeometry(0.068, 0.19, 14)),
        track(new THREE.MeshBasicMaterial({ color: 0xffa726 }))
      );
      flameGroup.add(outer);

      const inner = new THREE.Mesh(
        track(new THREE.ConeGeometry(0.036, 0.12, 12)),
        track(new THREE.MeshBasicMaterial({ color: 0xfff8c2 }))
      );
      inner.position.y = -0.015;
      flameGroup.add(inner);

      parent.add(flameGroup);
      flames.push(flameGroup);
    };

    // Candles
    if (size !== "card") {
      if (candleType === "number") {
        const digits = (candleDigits || "25").slice(0, 2).split("");
        const spacing = 0.56;
        const startX = -((digits.length - 1) * spacing) / 2;

        digits.forEach((d, idx) => {
          const digitGroup = new THREE.Group();
          const px = startX + idx * spacing;
          digitGroup.position.set(px, 1.12, 0);

          // Stick
          const stick = new THREE.Mesh(
            track(new THREE.CylinderGeometry(0.028, 0.028, 0.3, 10)),
            track(new THREE.MeshStandardMaterial({ color: 0xf7efe4 }))
          );
          stick.position.y = 0.14;
          digitGroup.add(stick);

          // 3D beveled plaque displaying digit
          const tex = track(
            makeDigitTexture(d, colorMeta.hex, colorMeta.accentHex)
          );
          const sideMat = track(
            new THREE.MeshStandardMaterial({
              color: colorMeta.hex,
              roughness: 0.4,
            })
          );
          const faceMat = track(
            new THREE.MeshStandardMaterial({
              map: tex,
              roughness: 0.35,
            })
          );
          const box = new THREE.Mesh(
            track(new THREE.BoxGeometry(0.46, 0.62, 0.11)),
            [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]
          );
          box.position.y = 0.56;
          digitGroup.add(box);

          addFlame(digitGroup, 0, 0.87, 0);
          root.add(digitGroup);
        });
      } else {
        const count = Math.min(12, Math.max(1, candleCount));
        const candleTex = track(
          makeCandleTexture(candleStyle, colorMeta.hex, colorMeta.accentHex)
        );
        const candleMat = track(
          new THREE.MeshStandardMaterial({
            map: candleTex,
            roughness: 0.45,
          })
        );
        const candleGeo = track(new THREE.CylinderGeometry(0.052, 0.052, 0.64, 16));

        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2;
          const radius = count === 1 ? 0 : count <= 4 ? 0.44 : 0.68;
          const cx = Math.cos(angle) * radius;
          const cz = Math.sin(angle) * radius;

          const cGroup = new THREE.Group();
          const mesh = new THREE.Mesh(candleGeo, candleMat);
          mesh.position.set(cx, 1.43, cz);
          cGroup.add(mesh);

          addFlame(cGroup, cx, 1.75, cz);
          root.add(cGroup);
        }
      }

      if (lit) {
        const candleGlow = new THREE.PointLight(0xffb74d, 2.6, 8);
        candleGlow.position.set(0, 2.25, 0.4);
        root.add(candleGlow);
      }
    }

    // Drag to rotate state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.35;
    let targetRotX = 0.06;

    const canvasEl = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvasEl.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || !isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY += dx * 0.012;
      targetRotX = Math.max(-0.35, Math.min(0.45, targetRotX + dy * 0.008));
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      canvasEl.releasePointerCapture?.(e.pointerId);
    };

    if (interactive) {
      canvasEl.addEventListener("pointerdown", onPointerDown);
      canvasEl.addEventListener("pointermove", onPointerMove);
      canvasEl.addEventListener("pointerup", onPointerUp);
      canvasEl.addEventListener("pointercancel", onPointerUp);
    }

    let raf = 0;
    let t = 0;
    const animate = () => {
      raf = window.requestAnimationFrame(animate);
      t += 0.04;
      if (!isDragging) {
        targetRotY += size === "card" ? 0.006 : 0.0025;
      }
      root.rotation.y += (targetRotY - root.rotation.y) * 0.14;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.14;

      flames.forEach((f, idx) => {
        const pulse = 1 + Math.sin(t * 2.5 + idx) * 0.09;
        f.scale.set(pulse, 0.96 + Math.cos(t * 3 + idx) * 0.1, pulse);
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || width;
      const h = host.clientHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener("resize", onResize);
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => onResize())
        : null;
    ro?.observe(host);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
      if (interactive) {
        canvasEl.removeEventListener("pointerdown", onPointerDown);
        canvasEl.removeEventListener("pointermove", onPointerMove);
        canvasEl.removeEventListener("pointerup", onPointerUp);
        canvasEl.removeEventListener("pointercancel", onPointerUp);
      }
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [
    cake.dripHex,
    cake.frostingHex,
    cake.garnishHex,
    cake.spongeHex,
    candleCount,
    candleDigits,
    candleStyle,
    candleType,
    colorMeta.accentHex,
    colorMeta.hex,
    interactive,
    lit,
    size,
  ]);

  const candleLabel =
    candleType === "number"
      ? `${candleDigits || "25"} number`
      : `${candleCount}`;

  return (
    <div
      role="img"
      aria-label={`3D ${cake.name} cake with ${candleLabel} candles. Candles are ${
        lit ? "lit" : "unlit"
      }. Drag to rotate.`}
      className={`relative mx-auto flex items-center justify-center select-none ${sizeClass} ${
        interactive ? "cursor-grab active:cursor-grabbing" : ""
      } ${className}`}
    >
      {webglFailed ? (
        <Image
          src={cake.image}
          alt={cake.name}
          width={340}
          height={340}
          className="h-full w-full object-contain drop-shadow-lg"
        />
      ) : (
        <div
          ref={hostRef}
          className="h-full w-full touch-pan-y"
        />
      )}
    </div>
  );
}
