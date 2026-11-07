import { useEffect, useRef } from "react";

const GOLD = "217, 169, 91";

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function mix(start, end, amount) {
  return start + (end - start) * amount;
}

function drawLeaf(context, x, y, direction, size, alpha) {
  const endX = x + direction * size;
  const endY = y - size * 0.48;

  context.beginPath();
  context.moveTo(x, y);
  context.bezierCurveTo(x + direction * size * 0.25, y - size * 0.9, endX + direction * size * 0.2, endY + size * 0.2, endX, endY);
  context.bezierCurveTo(endX - direction * size * 0.35, endY + size * 0.5, x + direction * size * 0.24, y + size * 0.18, x, y);
  context.fillStyle = `rgba(${GOLD}, ${alpha * 0.12})`;
  context.strokeStyle = `rgba(${GOLD}, ${alpha * 0.62})`;
  context.lineWidth = 1;
  context.fill();
  context.stroke();

  context.beginPath();
  context.moveTo(x, y);
  context.quadraticCurveTo(x + direction * size * 0.38, y - size * 0.3, endX, endY);
  context.strokeStyle = `rgba(${GOLD}, ${alpha * 0.7})`;
  context.stroke();

  [0.42, 0.7].forEach((point) => {
    const nodeX = mix(x, endX, point);
    const nodeY = mix(y, endY, point) - size * 0.1;
    context.beginPath();
    context.moveTo(nodeX, nodeY);
    context.lineTo(nodeX + direction * size * 0.12, nodeY - size * 0.12);
    context.stroke();
    context.beginPath();
    context.arc(nodeX + direction * size * 0.12, nodeY - size * 0.12, 1.4, 0, Math.PI * 2);
    context.fillStyle = `rgba(${GOLD}, ${alpha * 0.9})`;
    context.fill();
  });
}

function drawScene(context, width, height, progress, reducedMotion) {
  context.clearRect(0, 0, width, height);

  const smallScreen = width < 640;
  const scale = smallScreen ? 0.68 : 1;
  const opacity = smallScreen ? 0.4 : 0.66;
  const x = width * (smallScreen ? 0.9 : 0.84);
  const baseY = height * 0.88;

  for (let index = 0; index < 38; index += 1) {
    const seed = index * 127.1 + 19.3;
    const particleX = (Math.sin(seed) * 0.5 + 0.5) * width;
    const particleY = (Math.sin(seed * 2.17) * 0.5 + 0.5) * height;
    const radius = 0.6 + (Math.sin(seed * 0.73) * 0.5 + 0.5) * 1.2;
    context.beginPath();
    context.arc(particleX, particleY, radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(${GOLD}, ${opacity * 0.24})`;
    context.fill();
  }

  if (reducedMotion) {
    context.beginPath();
    context.ellipse(x, height * 0.57, 14 * scale, 25 * scale, -0.3, 0, Math.PI * 2);
    context.fillStyle = `rgba(${GOLD}, ${opacity * 0.12})`;
    context.strokeStyle = `rgba(${GOLD}, ${opacity * 0.48})`;
    context.lineWidth = 1;
    context.fill();
    context.stroke();
    return;
  }

  const growth = clamp((progress - 0.025) / 0.65);
  const stemHeight = (height * 0.08 + height * 0.58 * growth) * scale;
  const start = { x, y: baseY };
  const control = { x: x + width * 0.025 * scale, y: baseY - stemHeight * 0.56 };
  const end = { x: x - width * 0.018 * scale, y: baseY - stemHeight };

  const pointOnStem = (amount) => {
    const inverse = 1 - amount;
    return {
      x: inverse * inverse * start.x + 2 * inverse * amount * control.x + amount * amount * end.x,
      y: inverse * inverse * start.y + 2 * inverse * amount * control.y + amount * amount * end.y,
    };
  };

  context.beginPath();
  context.moveTo(start.x, start.y);
  context.quadraticCurveTo(control.x, control.y, end.x, end.y);
  context.strokeStyle = `rgba(${GOLD}, ${opacity * 0.78})`;
  context.lineWidth = smallScreen ? 1.2 : 1.7;
  context.stroke();

  const leaves = [
    { at: 0.3, direction: -1 },
    { at: 0.48, direction: 1 },
    { at: 0.67, direction: -1 },
    { at: 0.82, direction: 1 },
  ];
  leaves.forEach(({ at, direction }) => {
    if (growth < at) return;
    const point = pointOnStem(at);
    const leafProgress = clamp((growth - at) / 0.14);
    drawLeaf(context, point.x, point.y, direction, (height * 0.085 + 18) * scale * leafProgress, opacity);
  });

  const bloom = clamp((progress - 0.54) / 0.23);
  const center = pointOnStem(1);
  if (bloom > 0) {
    const radius = (8 + 18 * bloom) * scale;
    context.save();
    context.translate(center.x, center.y);
    context.rotate(-0.2);
    for (let petal = 0; petal < 12; petal += 1) {
      context.rotate((Math.PI * 2) / 12);
      context.beginPath();
      context.ellipse(0, -radius * 0.8, radius * 0.24, radius * 0.72, 0, 0, Math.PI * 2);
      context.fillStyle = `rgba(${GOLD}, ${opacity * 0.13 * bloom})`;
      context.strokeStyle = `rgba(${GOLD}, ${opacity * 0.72 * bloom})`;
      context.lineWidth = 1;
      context.fill();
      context.stroke();
    }
    context.beginPath();
    context.arc(0, 0, radius * 0.28, 0, Math.PI * 2);
    context.fillStyle = `rgba(${GOLD}, ${opacity * 0.82 * bloom})`;
    context.fill();
    context.restore();

    for (let node = 0; node < 8; node += 1) {
      const angle = (Math.PI * 2 * node) / 8;
      const nodeX = center.x + Math.cos(angle) * radius * 1.38;
      const nodeY = center.y + Math.sin(angle) * radius * 1.38;
      context.beginPath();
      context.moveTo(center.x + Math.cos(angle) * radius, center.y + Math.sin(angle) * radius);
      context.lineTo(nodeX, nodeY);
      context.strokeStyle = `rgba(${GOLD}, ${opacity * 0.42 * bloom})`;
      context.stroke();
      context.beginPath();
      context.arc(nodeX, nodeY, 1.4, 0, Math.PI * 2);
      context.fillStyle = `rgba(${GOLD}, ${opacity * 0.72 * bloom})`;
      context.fill();
    }
  } else {
    context.beginPath();
    context.arc(center.x, center.y, 3 + growth * 4, 0, Math.PI * 2);
    context.fillStyle = `rgba(${GOLD}, ${opacity * 0.72})`;
    context.fill();
  }

  const dispersal = clamp((progress - 0.84) / 0.16);
  for (let seed = 0; seed < 9; seed += 1) {
    const angle = seed * 2.399;
    const distance = (28 + (seed % 4) * 15) * scale * dispersal;
    const seedX = center.x + Math.cos(angle) * distance;
    const seedY = center.y + Math.sin(angle) * distance;
    context.save();
    context.translate(seedX, seedY);
    context.rotate(angle);
    context.beginPath();
    context.ellipse(0, 0, 2 * scale, 4 * scale, 0, 0, Math.PI * 2);
    context.fillStyle = `rgba(${GOLD}, ${opacity * 0.8 * dispersal})`;
    context.fill();
    context.restore();
  }
}

export default function GrowthCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;

    const render = () => {
      frame = 0;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      if (width !== nextWidth || height !== nextHeight) {
        width = nextWidth;
        height = nextHeight;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? clamp(window.scrollY / maxScroll) : 0;
      drawScene(context, width, height, progress, reduceMotion.matches);
    };

    const requestRender = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const handleMotionChange = () => requestRender();

    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", requestRender);
    reduceMotion.addEventListener("change", handleMotionChange);
    requestRender();

    return () => {
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", requestRender);
      reduceMotion.removeEventListener("change", handleMotionChange);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="growth-canvas pointer-events-none fixed inset-0 z-0" />;
}
